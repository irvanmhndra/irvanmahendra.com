// Turns ```mermaid code blocks into inline SVG at build time, so a post with
// diagrams ships no JavaScript for them. Each diagram is drawn twice, once per
// theme; global.css shows the one that matches `data-theme`.
import mermaid from 'mermaid'
import logos from './logos.json' with { type: 'json' }
import awsIcons from './aws-icons.json' with { type: 'json' }
import k8sIcons from './k8s-icons.json' with { type: 'json' }

const THEMES = { light: 'default', dark: 'dark' }

// A post is 704 px wide and a wider diagram shrinks, text included. Mermaid's own
// spacing makes six actors 1700 px wide, which leaves letters of 6 px.
const COMPACT = {
  sequence: { wrap: true, width: 120, actorMargin: 24, diagramMarginX: 8, diagramMarginY: 8, noteMargin: 8 },
  er: { nodeSpacing: 40, rankSpacing: 50, diagramPadding: 8 },
}

let count = 0

// `A@{ icon: "si:docker", form: "square", label: "Docker" }` is Mermaid's syntax for an
// icon, but it draws a small square with the label loose underneath, so arrows end at the
// text. Draw a card instead: an ordinary box whose first lines are blank, with the logo in
// that space. `si:` is simple-icons (CC0; only the ones in logos.json), on a white tile so
// brand colours stay readable in both themes. `aws:` is the official AWS Architecture Icons
// (aws-icons.json), which AWS provides for diagrams like these. `k8s:` is the Kubernetes
// Icons Set by the Kubernetes community (Apache-2.0), reduced to its shapes (k8s-icons.json).
const PACKS = { si: logos, aws: awsIcons, k8s: k8sIcons }
const ICON_NODE = /([\w-]+)@\{\s*icon:\s*"(si|aws|k8s):([a-z0-9-]+)",\s*form:\s*"square",\s*label:\s*"([^"]*)"\s*\}/g
const BLANK_LINES = '\u00a0<br/>'.repeat(3)
const ICON_SIZE = 40
const ICON_TOP = 12

export function iconsToCards(source) {
  const icons = []
  const cards = source.replace(ICON_NODE, (_, id, pack, slug, label) => {
    const logo = PACKS[pack][slug]
    if (!logo) throw new Error(`No logo "${pack}:${slug}" in src/lib`)
    icons.push({ id, pack, logo })
    return `${id}["${BLANK_LINES}${label}"]`
  })
  if (/@\{\s*icon:/.test(cards)) throw new Error('Icon nodes need icon, form: "square" and label, in that order')
  return { cards, icons }
}

export function addLogos(svg, icons) {
  for (const { id, pack, logo } of icons) {
    const card = new RegExp(`<g class="node[^"]*" data-id="${id}"[^>]*><rect x="[-\\d.]+" y="([-\\d.]+)"[^>]*/>`)
    const top = svg.match(card)?.[1]
    if (top === undefined) throw new Error(`No card for logo node "${id}"`)
    const [x, y] = [-ICON_SIZE / 2, Number(top) + ICON_TOP]
    const pad = pack === 'si' ? 5 : 0
    const scale = (ICON_SIZE - 2 * pad) / Number((logo.viewBox ?? '0 0 24 24').split(' ')[2])
    const body = logo.body ?? `<path fill="#${logo.hex}" d="${logo.path}"/>`
    const tile = pack !== 'si' ? '' : `<rect x="${x}" y="${y}" width="${ICON_SIZE}" height="${ICON_SIZE}" rx="8" fill="#ffffff"/>`
    // A <g>, not a nested <svg>: the page's rules for `svg` would resize that one too.
    const icon = `${tile}<g transform="translate(${x + pad} ${y + pad}) scale(${scale})" role="img" aria-label="${logo.title}">${body}</g>`
    svg = svg.replace(card, (all) => all + icon)
  }
  return svg
}

// Arrows into a group are drawn over its title. Move the titles above the arrows, with an
// outline in the group's own colour so a line stops short of the letters.
export function liftGroupTitles(svg) {
  const titles = []
  svg = svg.replace(/(<rect [^>]*fill="([^"]+)"[^>]*\/>)(<text class="cluster-label")([^>]*>.*?<\/text>)/g, (_, rect, fill, open, rest) => {
    titles.push(`${open} paint-order="stroke" stroke="${fill}" stroke-width="8" stroke-linejoin="round"${rest}`)
    return rect
  })
  if (!titles.length) return svg
  // A diagram whose arrows have no labels has no edgeLabels layer.
  const above = /<g class="(edgeLabels|nodes)"/
  if (!above.test(svg)) throw new Error('No layer to put the group titles under')
  return svg.replace(above, (layer) => `<g class="clusterTitles">${titles.join('')}</g>${layer}`)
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
        const { cards, icons } = iconsToCards(node.value)
        const rendered = await mermaid.render(`${id}-${name}`, cards)
        const svg = liftGroupTitles(addLogos(rendered.svg, icons))
        // How wide it would like to be; on a phone global.css scrolls instead of shrinking.
        const width = Math.round(svg.match(/viewBox="\S+ \S+ ([\d.]+)/)?.[1] ?? 0)
        drawn.push(`<div class="diagram-${name}" style="--width: ${width}px">${svg}</div>`)
      }
      const html = `<figure class="diagram">${drawn.join('')}</figure>`
      parent.children.splice(parent.children.indexOf(node), 1, { type: 'html', value: html })
    }
  }
}
