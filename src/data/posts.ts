export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
  category: string
  featured?: boolean
}

export const categories = ['全部', '前端', '后端', 'AI', '架构', '随笔'] as const

export const posts: BlogPost[] = [
  {
    id: 'future-of-web-dev',
    title: 'Web 开发的下一个十年：从 SPA 到 AI-Native',
    excerpt:
      '探索前端架构的演进路径，以及 AI 如何重塑开发者的工作流与用户体验设计范式。',
    date: '2026-05-28',
    readTime: '8 min',
    tags: ['React', 'AI', '架构'],
    category: '前端',
    featured: true,
    content: `## 引言

Web 开发正在经历一场静默但深刻的变革。从 jQuery 到 React，从 REST 到 GraphQL，每一次技术跃迁都重新定义了"构建 Web 应用"的含义。

## AI-Native 开发范式

传统开发流程：**需求 → 设计 → 编码 → 测试 → 部署**

AI-Native 流程：**意图 → 协作生成 → 验证 → 迭代**

\`\`\`typescript
// AI 辅助的组件生成示例
const generateComponent = async (prompt: string) => {
  const spec = await ai.analyze(prompt)
  const code = await ai.generate(spec)
  const tests = await ai.test(code)
  return { code, tests, spec }
}
\`\`\`

## 关键趋势

1. **边缘计算普及** — Cloudflare Workers、Vercel Edge 让延迟降至毫秒级
2. **Server Components** — 服务端与客户端的边界正在模糊
3. **AI Copilot 集成** — 从代码补全到架构建议的全链路辅助

## 结语

未来属于那些能够**与 AI 协作**而非**被 AI 替代**的开发者。保持学习，保持好奇。`,
  },
  {
    id: 'react-server-components-deep-dive',
    title: 'React Server Components 深度解析',
    excerpt:
      '深入理解 RSC 的工作原理、数据获取模式，以及如何在生产环境中落地。',
    date: '2026-05-22',
    readTime: '12 min',
    tags: ['React', 'Next.js', '性能'],
    category: '前端',
    featured: true,
    content: `## 什么是 Server Components？

React Server Components (RSC) 允许组件在服务器上渲染，并将序列化的 UI 树发送到客户端。

## 核心优势

| 特性 | Client Component | Server Component |
|------|-----------------|------------------|
| 数据获取 | useEffect + fetch | 直接 async/await |
| Bundle 大小 | 包含在 JS 中 | 零客户端 JS |
| 敏感数据 | 需 API 层隔离 | 天然隔离 |

## 最佳实践

> Server Components 是默认选择，只在需要交互性时才使用 Client Components。

\`\`\`tsx
// app/posts/page.tsx — Server Component
async function PostsPage() {
  const posts = await db.posts.findMany()
  return <PostList posts={posts} />
}
\`\`\`

## 常见陷阱

- 不要在 Server Component 中使用 useState/useEffect
- 注意 Client/Server 边界的 props 序列化限制
- 合理使用 Suspense 边界`,
  },
  {
    id: 'building-rag-system',
    title: '从零构建 RAG 系统：检索增强生成的工程实践',
    excerpt:
      '向量数据库选型、Embedding 策略、Chunk 分割技巧，以及生产环境的性能优化。',
    date: '2026-05-15',
    readTime: '15 min',
    tags: ['AI', 'Python', 'LLM'],
    category: 'AI',
    content: `## RAG 架构概览

RAG (Retrieval-Augmented Generation) 通过检索外部知识来增强 LLM 的生成能力。

\`\`\`
用户查询 → Embedding → 向量检索 → 上下文组装 → LLM 生成 → 回答
\`\`\`

## 关键技术决策

### 1. Chunk 策略

- **固定长度**：简单但可能切断语义
- **语义分割**：基于段落/标题，效果更好
- **推荐大小**：512-1024 tokens

### 2. 向量数据库

| 数据库 | 优势 | 适用场景 |
|--------|------|----------|
| Pinecone | 托管、易用 | 快速原型 |
| Milvus | 开源、高性能 | 大规模生产 |
| pgvector | PostgreSQL 扩展 | 已有 PG 基础设施 |

## 评估指标

- **召回率 (Recall)**：检索到的相关文档比例
- **精确率 (Precision)**：检索结果的相关性
- **端到端质量**：人工评估 + LLM-as-Judge`,
  },
  {
    id: 'microservices-vs-monolith',
    title: '微服务 vs 单体：2026 年的务实选择',
    excerpt:
      '脱离教条主义，从团队规模、业务复杂度、运维能力三个维度做出架构决策。',
    date: '2026-05-08',
    readTime: '10 min',
    tags: ['架构', '微服务', 'DevOps'],
    category: '架构',
    content: `## 不要过早微服务

Martin Fowler 的名言至今适用：**"You must be this tall to ride"**。

## 决策矩阵

当你的团队满足以下条件时，考虑微服务：

1. 团队规模 > 20 人
2. 有专职 DevOps/SRE
3. 业务域边界清晰
4. 需要独立部署/扩展

## 模块化单体

\`\`\`
monolith/
├── modules/
│   ├── user/
│   ├── order/
│   └── payment/
└── shared/
    └── kernel/
\`\`\`

模块化单体提供了微服务的**边界隔离**，同时避免了**分布式复杂性**。

## 结论

> 先用模块化单体验证业务，再在必要时拆分为微服务。`,
  },
  {
    id: 'typescript-advanced-patterns',
    title: 'TypeScript 高级类型体操实战',
    excerpt:
      'Conditional Types、Template Literal Types、Infer 关键字——用类型系统构建更安全的 API。',
    date: '2026-04-30',
    readTime: '11 min',
    tags: ['TypeScript', '类型系统'],
    category: '前端',
    content: `## 条件类型

\`\`\`typescript
type IsString<T> = T extends string ? true : false
type A = IsString<'hello'> // true
type B = IsString<42>     // false
\`\`\`

## 模板字面量类型

\`\`\`typescript
type EventName = 'click' | 'focus' | 'blur'
type HandlerName = \`on\${Capitalize<EventName>}\`
// 'onClick' | 'onFocus' | 'onBlur'
\`\`\`

## 实用工具类型

\`\`\`typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

type ApiResponse<T> = 
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }
\`\`\`

类型体操不是为了炫技，而是为了**在编译期捕获错误**。`,
  },
  {
    id: 'night-coding-thoughts',
    title: '深夜编程的思考：关于专注与创造力',
    excerpt:
      '当城市安静下来，代码变得清晰。一些关于深度工作、心流状态的个人感悟。',
    date: '2026-04-22',
    readTime: '5 min',
    tags: ['随笔', '效率'],
    category: '随笔',
    content: `## 深夜的代码

凌晨两点的显示器，是程序员最诚实的镜子。

## 关于心流

Mihaly Csikszentmihalyi 的心流理论在编程中体现得淋漓尽致：

- **明确的目标** — 解决一个具体的问题
- **即时的反馈** — 编译器是你的裁判
- **挑战与技能的平衡** — 不太简单，不太困难

## 我的深夜 ritual

1. 一杯咖啡（或茶）
2. 关闭所有通知
3. 打开 Lo-fi 音乐
4. 写下一个清晰的目标
5. 开始

## 最后

> 代码是思想的结晶，而深夜是思想最纯粹的时刻。

但请记住——**可持续比高效更重要**。`,
  },
]

export function getPostById(id: string): BlogPost | undefined {
  return posts.find((p) => p.id === id)
}

export function getFeaturedPosts(): BlogPost[] {
  return posts.filter((p) => p.featured)
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === '全部') return posts
  return posts.filter((p) => p.category === category)
}

export function searchPosts(query: string): BlogPost[] {
  const q = query.toLowerCase()
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  )
}
