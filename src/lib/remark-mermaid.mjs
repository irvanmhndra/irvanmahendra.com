// Turns ```mermaid code blocks into inline SVG at build time, so a post with
// diagrams ships no JavaScript for them. Each diagram is drawn twice, once per
// theme; global.css shows the one that matches `data-theme`.
import mermaid from 'mermaid'
import logos from './logos.json' with { type: 'json' }
import awsIcons from './aws-icons.json' with { type: 'json' }

const THEMES = { light: 'default', dark: 'dark' }

// A post is 704 px wide and a wider diagram shrinks, text included. Mermaid's own
// spacing makes six actors 1700 px wide, which leaves letters of 6 px.
const COMPACT = {
  sequence: { wrap: true, width: 120, actorMargin: 24, diagramMarginX: 8, diagramMarginY: 8, noteMargin: 8 },
  er: { nodeSpacing: 40, rankSpacing: 50, diagramPadding: 8 },
}

let count = 0

// Mermaid accepts `A@{ icon: "si:docker", form: "square", label: "Docker" }` but its
// headless renderer leaves the square empty. Draw the logo (from simple-icons, CC0;
// only the ones in logos.json) into that square ourselves, on a white tile so
// brand colours stay readable in both themes. `aws:ec2` draws an icon from the official
// AWS Architecture Icons (aws-icons.json), which AWS provides for diagrams like these.
const ICON_NODE = /([\w-]+)@\{\s*icon:\s*"(si|aws):([a-z0-9]+)"/g

export function addLogos(svg, source) {
  for (const [, id, pack, slug] of source.matchAll(ICON_NODE)) {
    const logo = (pack === 'aws' ? awsIcons : logos)[slug]
    if (!logo) throw new Error(`No logo "${pack}:${slug}" in src/lib`)
    const viewBox = logo.viewBox ?? '0 0 24 24'
    const body = logo.body ?? `<path fill="#${logo.hex}" d="${logo.path}"/>`
    const node = new RegExp(`(<g class="node[^"]*" data-id="${id}"[^>]*>)<rect x="([-\\d.]+)" y="([-\\d.]+)" width="([\\d.]+)" height="([\\d.]+)" fill="[^"]*"`)
    const m = svg.match(node)
    if (!m) throw new Error(`Logo node "${id}" needs form: "square"`)
    const [x, y, w, h] = m.slice(2).map(Number)
    const pad = w * (pack === 'aws' ? 0.06 : 0.18)
    const icon = `<svg x="${x + pad}" y="${y + pad}" width="${w - 2 * pad}" height="${h - 2 * pad}" viewBox="${viewBox}" role="img" aria-label="${logo.title}">${body}</svg>`
    svg = svg.replace(node, (all) => all.replace(/fill="[^"]*"$/, 'fill="#ffffff"')).replace(new RegExp(`(<g class="node[^"]*" data-id="${id}"[^>]*><rect [^>]*/>)`), `$1${icon}`)
  }
  return svg
}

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
        const rendered = await mermaid.render(`${id}-${name}`, node.value)
        const svg = addLogos(rendered.svg, node.value)
        // How wide it would like to be; on a phone global.css scrolls instead of shrinking.
        const width = Math.round(svg.match(/viewBox="\S+ \S+ ([\d.]+)/)?.[1] ?? 0)
        drawn.push(`<div class="diagram-${name}" style="--width: ${width}px">${svg}</div>`)
      }
      const html = `<figure class="diagram">${drawn.join('')}</figure>`
      parent.children.splice(parent.children.indexOf(node), 1, { type: 'html', value: html })
    }
  }
}
