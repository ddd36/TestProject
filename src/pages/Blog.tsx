import { useState, useMemo } from 'react'
import { posts, categories, searchPosts, getPostsByCategory } from '../data/posts'
import BlogCard from '../components/BlogCard'

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('全部')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = useMemo(() => {
    let result = getPostsByCategory(activeCategory)
    if (searchQuery.trim()) {
      const searched = searchPosts(searchQuery)
      result = result.filter((p) => searched.some((s) => s.id === p.id))
    }
    return result
  }, [activeCategory, searchQuery])

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          技术<span className="neon-text">博客</span>
        </h1>
        <p className="text-cyber-muted max-w-xl">
          共 {posts.length} 篇文章，涵盖前端、后端、AI、架构等领域的技术思考与实践记录。
        </p>
      </div>

      {/* Search & Filter */}
      <div className="glass rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="搜索文章、标签..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-cyber-surface/50 border border-cyber-border/50 rounded-lg
              text-sm font-mono text-cyber-text placeholder:text-cyber-muted/50
              focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)]
              transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30'
                  : 'text-cyber-muted border border-cyber-border/50 hover:border-cyber-cyan/30 hover:text-cyber-cyan'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-cyber-muted font-mono">未找到匹配的文章</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('全部') }}
            className="mt-4 text-cyber-cyan text-sm font-mono hover:underline"
          >
            清除筛选
          </button>
        </div>
      )}
    </div>
  )
}
