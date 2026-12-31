// Refreshes src/data/contributions.json: every merged pull request in somebody else's
// public repository. Run it after a merge: node scripts/update-contributions.mjs
import { writeFileSync } from 'node:fs'

const USER = 'irvanmhndra'
const query = encodeURIComponent(`author:${USER} -user:${USER} is:pr is:public is:merged`)
const found = []
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/search/issues?q=${query}&per_page=100&page=${page}`)
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  const { items, total_count: total, incomplete_results: incomplete } = await res.json()
  if (incomplete) throw new Error('GitHub returned an incomplete list, try again')
  found.push(...items)
  if (found.length >= total || items.length === 0) break
}

const list = found
  .map((pr) => ({
    repo: pr.repository_url.split('/repos/')[1],
    number: pr.number,
    title: pr.title,
    mergedAt: pr.pull_request.merged_at,
  }))
  .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
writeFileSync(new URL('../src/data/contributions.json', import.meta.url), JSON.stringify(list, null, 2) + '\n')
console.log(`${list.length} merged pull requests in ${new Set(list.map((pr) => pr.repo)).size} projects`)
