import list from '../data/contributions.json'

export const RAILS_PROFILE = 'https://contributors.rubyonrails.org/contributors/irvan-eksa-mahendra/commits'

// What each project is, in the order it is shown. A project that isn't here yet comes
// last, without a description.
const ABOUT: Record<string, { name: string; what: string }> = {
  'rails/rails': { name: 'Ruby on Rails', what: 'The web framework' },
  'home-assistant/core': { name: 'Home Assistant', what: 'Home automation that runs at home' },
  'alecthomas/chroma': { name: 'Chroma', what: 'Syntax highlighter for Go, used by Hugo' },
  'rhaiscript/rhai': { name: 'Rhai', what: 'Scripting language for Rust programs' },
  'juhaku/utoipa': { name: 'utoipa', what: 'OpenAPI documentation from Rust code' },
  'getkin/kin-openapi': { name: 'kin-openapi', what: 'OpenAPI 3 for Go' },
  'mmcdole/gofeed': { name: 'gofeed', what: 'RSS, Atom and JSON feed parser for Go' },
  'Keats/tera': { name: 'Tera', what: 'Template engine for Rust' },
  'fancy-regex/fancy-regex': { name: 'fancy-regex', what: 'Rust regular expressions with look-around and backreferences' },
  'saphyr-rs/saphyr': { name: 'saphyr', what: 'YAML library for Rust' },
  'rvben/rumdl': { name: 'rumdl', what: 'Markdown linter written in Rust' },
  'gomarkdown/markdown': { name: 'gomarkdown', what: 'Markdown parser for Go' },
  'NikolaLohinski/gonja': { name: 'gonja', what: 'Jinja templates for Go' },
  'ohler55/ojg': { name: 'OjG', what: 'JSON tools for Go' },
  'shenwei356/csvtk': { name: 'csvtk', what: 'CSV toolkit for the command line' },
}

const order = Object.keys(ABOUT)
const rank = (repo: string) => (order.includes(repo) ? order.indexOf(repo) : order.length)

export const projects = [...new Set(list.map((pr) => pr.repo))]
  .sort((a, b) => rank(a) - rank(b))
  .map((repo) => ({
    repo,
    name: ABOUT[repo]?.name ?? repo,
    what: ABOUT[repo]?.what,
    pulls: list
      .filter((pr) => pr.repo === repo)
      .map((pr) => ({ ...pr, url: `https://github.com/${repo}/pull/${pr.number}`, mergedAt: new Date(pr.mergedAt) })),
  }))

export const total = list.length

// For the homepage: changes that say something without knowing the project.
const PICKS = ['rails/rails#58074', 'home-assistant/core#200205', 'getkin/kin-openapi#1515', 'alecthomas/chroma#1901']

export const picks = PICKS.map((pick) => {
  const [repo, number] = pick.split('#')
  const project = projects.find((p) => p.repo === repo)
  const pull = project?.pulls.find((pr) => pr.number === Number(number))
  if (!project || !pull) throw new Error(`${pick} is not in contributions.json`)
  // "fix(lexers): keep track…" → "keep track…"
  return { ...pull, title: `${project.name}: ${pull.title.replace(/^[a-z0-9]+(\([^)]*\))?: /, '')}` }
})
