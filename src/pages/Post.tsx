import { useParams, Link, Navigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPostById } from '../data/posts'

export default function Post() {
  const { id } = useParams<{ id: string }>()
  const post = id ? getPostById(id) : undefined

  if (!post) return <Navigate to="/blog" replace />

  return (
    <article className="max-w-3xl mx-auto pb-20">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-cyber-muted text-sm font-mono hover:text-cyber-cyan transition-colors mb-8"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回博客
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="tag">{post.category}</span>
          <span className="text-cyber-muted text-xs font-mono">{post.date}</span>
          <span className="text-cyber-muted/50 text-xs font-mono">· {post.readTime} 阅读</span>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight">
          {post.title}
        </h1>

        <p className="text-cyber-muted text-lg leading-relaxed mb-6">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono text-cyber-purple/80 bg-cyber-purple/10 px-2.5 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="h-px bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent mb-10" />

      <div className="prose-cyber">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>

      <div className="mt-16 pt-8 border-t border-cyber-border/30">
        <div className="glass rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-sm text-cyber-bg">NC</span>
          </div>
          <div>
            <p className="font-display font-semibold">NeonCode</p>
            <p className="text-cyber-muted text-sm">全栈开发者 · AI 爱好者 · 开源贡献者</p>
          </div>
        </div>
      </div>
    </article>
  )
}
