import { getCollection, type CollectionEntry } from 'astro:content'

type Post = CollectionEntry<'blog'>

// Every post that is not a draft. Use this, never getCollection('blog'), so a
// draft can't leak into a page, a list, the feed or a tag count.
export function publishedPosts(filter: (post: Post) => boolean = () => true) {
  return getCollection('blog', (post) => !post.data.draft && filter(post))
}

export async function sortedPosts() {
  const posts = await publishedPosts()
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
}

// Every tag with how many posts use it, most used first.
export async function tagCounts() {
  const counts = new Map<string, number>()
  for (const post of await publishedPosts()) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

// The posts of a series in reading order: oldest first.
export async function seriesPosts(series: string) {
  const posts = await publishedPosts((p) => p.data.series === series)
  return posts.sort((a, b) => a.data.publishedAt.getTime() - b.data.publishedAt.getTime())
}

// Where a post stands in its series, with its neighbours.
export async function seriesPlace(post: Post) {
  if (!post.data.series) return null
  const posts = await seriesPosts(post.data.series)
  const i = posts.findIndex((p) => p.slug === post.slug)
  // Part 0 is the introduction of a series with levels.
  const intro = introCount(posts)
  return { part: Math.max(0, i + 1 - intro), total: posts.length - intro, prev: posts[i - 1], next: posts[i + 1] }
}

function introCount(posts: Post[]) {
  return Math.max(0, posts.findIndex((p) => p.data.level))
}

// A series page in sections, one per level, with the number each starts at.
// A series without levels is one section.
export function seriesSections(posts: Post[]) {
  const intro = introCount(posts)
  const sections: { level?: string; start: number; posts: Post[] }[] = []
  posts.forEach((post, i) => {
    const last = sections.at(-1)
    if (last && last.level === post.data.level) last.posts.push(post)
    else sections.push({ level: post.data.level, start: Math.max(0, i + 1 - intro), posts: [post] })
  })
  return sections
}

const statusRank: Record<string, number> = { live: 0, wip: 1, archived: 2 }

export async function sortedProjects() {
  const projects = await getCollection('projects')
  return projects.sort(
    (a, b) => statusRank[a.data.status] - statusRank[b.data.status] || a.data.order - b.data.order
  )
}

export const statusLabel: Record<string, string> = {
  live: 'Live',
  wip: 'In development',
  archived: 'Archived',
}

// "Dec 2025": compact, for lists.
export function shortDate(date: Date) {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })
}

// "4 December 2025": for an article header.
export function longDate(date: Date) {
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
