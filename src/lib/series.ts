// Every series a post can belong to. A post names one in its frontmatter
// (`series: system-design`); its place in the series follows publishedAt.
export const SERIES = {
  'system-design': {
    title: 'System Design',
    description:
      'Systems I built to learn how they work, each written up end to end: requirements, numbers, data model, the hard parts, what breaks, and the bugs I found.',
  },
} as const

export type SeriesKey = keyof typeof SERIES
export const seriesKeys = Object.keys(SERIES) as [SeriesKey, ...SeriesKey[]]
