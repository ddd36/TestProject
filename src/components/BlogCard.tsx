import { Link } from 'react-router-dom'
import type { BlogPost } from '../data/posts'

interface BlogCardProps {
  post: BlogPost
  index?: number
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`glass-hover rounded-xl p-6 block group opacity-0 animate-slide-up stagger-${Math.min(index + 1, 5)}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="tag">{post.category}</span>
        <span className="text-cyber-muted text-xs font-mono">{post.date}</span>
        <span className="text-cyber-muted/50 text-xs font-mono">· {post.readTime}</span>
      </div>

      <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-cyber-cyan transition-colors duration-300">
        {post.title}
      </h3>

      <p className="text-cyber-muted text-sm leading-relaxed mb-4 line-clamp-2">
        {post.excerpt}
      </p>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono text-cyber-purple/80 bg-cyber-purple/10 px-2 py-0.5 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-cyber-cyan text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span>阅读全文</span>
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  )
}
