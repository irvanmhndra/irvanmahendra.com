// Turns ```mermaid code blocks into inline SVG at build time, so a post with
// diagrams ships no JavaScript for them. Each diagram is drawn twice, once per
// theme; global.css shows the one that matches `data-theme`.
import mermaid from 'mermaid'

const THEMES = { light: 'default', dark: 'dark' }

// A post is 704 px wide and a wider diagram shrinks, text included. Mermaid's own
// spacing makes six actors 1700 px wide, which leaves letters of 6 px.
const COMPACT = {
  sequence: { wrap: true, width: 120, actorMargin: 24, diagramMarginX: 8, diagramMarginY: 8, noteMargin: 8 },
  er: { nodeSpacing: 40, rankSpacing: 50, diagramPadding: 8 },
}

let count = 0

export default function remarkMermaid() {
  return async (tree) => {
    const blocks = []
    const visit = (node, parent) => {
      if (node.type === 'code' && node.lang === 'mermaid') blocks.push({ node, parent })
      for (const child of node.children ?? []) visit(child, node)
    }
    visit(tree, null)

    for (const { node, parent } of blocks) {
      const id = `diagram-${++count}`
      const drawn = []
      for (const [name, theme] of Object.entries(THEMES)) {
        mermaid.initialize({ theme, ...COMPACT })
        // A broken diagram should fail the build, not ship as an error picture.
        const { svg } = await mermaid.render(`${id}-${name}`, node.value)
        // How wide it would like to be; on a phone global.css scrolls instead of shrinking.
        const width = Math.round(svg.match(/viewBox="\S+ \S+ ([\d.]+)/)?.[1] ?? 0)
        drawn.push(`<div class="diagram-${name}" style="--width: ${width}px">${svg}</div>`)
      }
      const html = `<figure class="diagram">${drawn.join('')}</figure>`
      parent.children.splice(parent.children.indexOf(node), 1, { type: 'html', value: html })
    }
  }
}
