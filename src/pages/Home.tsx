import { Link } from 'react-router-dom'
import { getFeaturedPosts, posts } from '../data/posts'
import BlogCard from '../components/BlogCard'

const stats = [
  { label: '文章', value: posts.length },
  { label: '分类', value: 5 },
  { label: '标签', value: new Set(posts.flatMap((p) => p.tags)).size },
]

export default function Home() {
  const featured = getFeaturedPosts()

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono text-cyber-cyan mb-8 opacity-0 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          SYSTEM ONLINE — 欢迎访问
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 opacity-0 animate-slide-up stagger-1">
          <span className="neon-text">探索代码</span>
          <br />
          <span className="text-cyber-text">与未来的边界</span>
        </h1>

        <p className="text-cyber-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-slide-up stagger-2">
          一个专注于前沿技术、架构思考与 AI 探索的个人博客。
          在这里，代码是语言，思想是引擎。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-slide-up stagger-3">
          <Link to="/blog" className="btn-primary">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            浏览博客
          </Link>
          <Link to="/about" className="btn-ghost">
            关于我
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-16 opacity-0 animate-slide-up stagger-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-4">
              <div className="font-display text-2xl md:text-3xl font-bold text-cyber-cyan">{stat.value}</div>
              <div className="text-cyber-muted text-xs font-mono mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Terminal decoration */}
      <section className="mb-16 opacity-0 animate-slide-up stagger-5">
        <div className="glass rounded-xl overflow-hidden max-w-2xl mx-auto">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-border/50 bg-cyber-surface/50">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-cyber-muted text-xs font-mono">terminal — neoncode</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-2">
            <p><span className="text-cyber-green">$</span> <span className="text-cyber-cyan">whoami</span></p>
            <p className="text-cyber-text">developer @ neoncode</p>
            <p><span className="text-cyber-green">$</span> <span className="text-cyber-cyan">cat interests.txt</span></p>
            <p className="text-cyber-muted">前端架构 · AI/LLM · 系统设计 · 开源</p>
            <p><span className="text-cyber-green">$</span> <span className="text-cyber-cyan animate-pulse">_</span></p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            精选<span className="text-cyber-cyan">文章</span>
          </h2>
          <Link to="/blog" className="text-cyber-cyan text-sm font-mono hover:underline">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
