// Turns ```mermaid code blocks into inline SVG at build time, so a post with
// diagrams ships no JavaScript for them. Each diagram is drawn twice, once per
// theme; global.css shows the one that matches `data-theme`.
import mermaid from 'mermaid'

const THEMES = { light: 'default', dark: 'dark' }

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
        mermaid.initialize({ theme })
        // A broken diagram should fail the build, not ship as an error picture.
        const { svg } = await mermaid.render(`${id}-${name}`, node.value)
        drawn.push(`<div class="diagram-${name}">${svg}</div>`)
      }
      const html = `<figure class="diagram">${drawn.join('')}</figure>`
      parent.children.splice(parent.children.indexOf(node), 1, { type: 'html', value: html })
    }
  }
}
