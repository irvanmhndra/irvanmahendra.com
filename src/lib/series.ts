// Every series a post can belong to. A post names one in its frontmatter
// (`series: system-design`); its place in the series follows publishedAt.
export const SERIES = {
  'system-design': {
    title: 'System Design',
    description:
      'Systems I built to learn how they work, each written up end to end: requirements, numbers, data model, the hard parts, what breaks, and the bugs I found.',
  },
  databases: {
    title: 'Databases',
    description:
      'How databases work inside, built small and measured: storage engines, the write-ahead log, MVCC, the query planner, replication, and then Postgres, MongoDB, Redis, Elasticsearch, Cassandra and ClickHouse one by one.',
  },
  dsa: {
    title: 'Data Structures & Algorithms',
    description:
      'The classic patterns for beginners, one family per part: each solved in four languages, every step traced from a real run, and the fast version measured against the obvious one.',
  },
  english: {
    title: 'English: From Beginner to Scholarship',
    description:
      'A complete path for Indonesian speakers, from the first sentence to IELTS, scholarship essays and the interview. Written in simple English, with Indonesian where it helps, and exercises with answers in every part.',
  },
} as const

export type SeriesKey = keyof typeof SERIES
export const seriesKeys = Object.keys(SERIES) as [SeriesKey, ...SeriesKey[]]
