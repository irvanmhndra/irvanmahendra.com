import rss from '@astrojs/rss'
import { sortedPosts } from '../lib/content'
import type { APIContext } from 'astro'

export async function GET(context: APIContext) {
  const sorted = await sortedPosts()

  return rss({
    title: "Irvan Mahendra's Blog",
    description: 'Personal thoughts on self-development and reflection, sometimes about tech.',
    site: context.site!,
    items: sorted.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt,
      pubDate: post.data.publishedAt,
      link: `/blog/${post.slug}/`,
    })),
    customData: '<language>en-us</language>',
  })
}
