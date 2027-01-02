// Every series a post can belong to. A post names one in its frontmatter
// (`series: system-design`); its place in the series follows publishedAt.
// `repo` is the public code for the series, or null when there is none.
export const SERIES = {
  'system-design': {
    title: 'System Design',
    description:
      'Systems I built to learn how they work, each written up end to end: requirements, numbers, data model, the hard parts, what breaks, and the bugs I found.',
    repo: 'https://github.com/irvanmhndra/system-design',
  },
  databases: {
    title: 'Databases',
    description:
      'How databases work inside, built small and measured: storage engines, the write-ahead log, MVCC, the query planner, replication, and then Postgres, MongoDB, Redis, Elasticsearch, Cassandra and ClickHouse one by one. Then how to use them well: schema design, migrations without downtime, and sharding.',
    repo: 'https://github.com/irvanmhndra/databases',
  },
  dsa: {
    title: 'Data Structures & Algorithms',
    description:
      'The classic patterns for beginners, one family per part: each solved in four languages, every step traced from a real run, and the fast version measured against the obvious one.',
    repo: 'https://github.com/irvanmhndra/data-structures-algorithms',
  },
  english: {
    title: 'English, Level by Level',
    description:
      'A complete course for Indonesian speakers, from the first hello to humour and debate: a map and thirty lessons from A1 to C2, with answers to every exercise. A1 and A2 are explained in Indonesian, the rest in English.',
    repo: null,
  },
  'english-skills': {
    title: 'English Skills',
    description:
      'Four guides to use next to the lessons, at any level: vocabulary, pronunciation, listening and reading, and speaking. In Indonesian.',
    repo: null,
  },
  'english-scholarship': {
    title: 'English for Scholarships',
    description:
      'For when your English is around B2 and you want to study abroad: IELTS or TOEFL, the scholarship essay and the interview.',
    repo: null,
  },
  infra: {
    title: 'Infrastructure, From the Ground Up',
    description:
      'From how a computer runs a program to Kubernetes in production: networking, Linux, containers, the cloud and operations, one layer at a time. Lots of diagrams, and an experiment you can run in every part.',
    repo: 'https://github.com/irvanmhndra/infrastructure-engineering',
  },
  backend: {
    title: 'Backend Fundamentals',
    description:
      'The everyday work between the browser and the database: designing an API, logging people in, keeping tenants apart, surviving concurrency, caching, background jobs, testing and performance. Every part has a small program that breaks first and then works.',
    repo: 'https://github.com/irvanmhndra/backend-fundamentals',
  },
  ai: {
    title: 'AI Engineering',
    description:
      'Building software on top of a language model: what it really does, prompts that a program can read, answering from your own documents, tools and agents, measuring quality, prompt injection, and speed and cost. Every number comes from a real model running on a laptop.',
    repo: 'https://github.com/irvanmhndra/ai-engineering',
  },
  architecture: {
    title: 'Software Architecture',
    description:
      'How to arrange the code inside one application so it stays easy to change: coupling, layers, dependency injection, ports and adapters, design patterns, domain-driven design, monoliths and services, and refactoring. One coffee-shop order, written badly and then better, measured every time.',
    repo: 'https://github.com/irvanmhndra/software-architecture',
  },
  internals: {
    title: 'Language Internals',
    description:
      'What your language does under the code you write: memory, garbage collection, concurrency, strings, numbers, hash maps, errors and how code is run. The same question asked in Go, Rust, TypeScript and Ruby, and measured.',
    repo: 'https://github.com/irvanmhndra/language-internals',
  },
  interviews: {
    title: 'Technical Interviews',
    description:
      'One kind of interview question per part: coding, complexity, changing requirements, debugging, SQL, system design, "what happens if" and "tell me about a time". How to work through each out loud, with small programs that show why the obvious answer is often wrong.',
    repo: 'https://github.com/irvanmhndra/technical-interviews',
  },
} as const

export type SeriesKey = keyof typeof SERIES
export const seriesKeys = Object.keys(SERIES) as [SeriesKey, ...SeriesKey[]]
