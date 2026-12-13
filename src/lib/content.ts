import { getCollection } from 'astro:content'

export async function sortedPosts() {
  const posts = await getCollection('blog')
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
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
