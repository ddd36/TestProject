const skills = [
  { name: 'TypeScript', level: 95 },
  { name: 'React / Next.js', level: 90 },
  { name: 'Node.js', level: 85 },
  { name: 'Python / AI', level: 80 },
  { name: 'System Design', level: 75 },
]

const timeline = [
  { year: '2026', event: '开始 AI-Native 开发探索，构建 RAG 系统' },
  { year: '2025', event: '主导前端架构升级，引入 React Server Components' },
  { year: '2024', event: '全栈工程师，参与多个开源项目' },
  { year: '2022', event: '进入软件开发领域，专注 Web 技术' },
]

export default function About() {
  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          关于<span className="neon-text">我</span>
        </h1>
        <p className="text-cyber-muted max-w-xl">
          一名热爱技术与创造的开发者，相信代码可以改变世界。
        </p>
      </div>

      {/* Profile Card */}
      <div className="glass rounded-2xl p-8 md:p-10 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-cyber-cyan/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/4" />

        <div className="relative flex flex-col md:flex-row gap-8 items-start">
          <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-cyber-cyan via-cyber-purple to-cyber-pink p-[2px] shrink-0 animate-pulse-glow">
            <div className="w-full h-full rounded-2xl bg-cyber-bg flex items-center justify-center">
              <span className="font-display text-4xl font-bold neon-text">NC</span>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="font-display text-2xl font-bold mb-2">NeonCode</h2>
            <p className="text-cyber-cyan font-mono text-sm mb-4">Full-Stack Developer · AI Enthusiast</p>
            <p className="text-cyber-muted leading-relaxed mb-6">
              你好！我是一名全栈开发者，专注于现代 Web 技术栈与 AI 应用开发。
              在这个博客里，我分享关于前端架构、系统设计、AI/LLM 应用以及编程思考的内容。
              我相信<strong className="text-cyber-text">持续学习</strong>和<strong className="text-cyber-text">开源精神</strong>是开发者最宝贵的品质。
            </p>
            <div className="flex flex-wrap gap-3">
              {['GitHub', 'Twitter', 'Email'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="px-4 py-2 rounded-lg text-xs font-mono border border-cyber-border/50 text-cyber-muted hover:border-cyber-cyan/40 hover:text-cyber-cyan transition-all"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <section className="mb-12">
        <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-3">
          <span className="text-cyber-cyan font-mono text-sm">{'>'}</span>
          技能栈
        </h3>
        <div className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.name} className="glass rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="font-mono text-sm">{skill.name}</span>
                <span className="font-mono text-xs text-cyber-cyan">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-cyber-surface rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section>
        <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-3">
          <span className="text-cyber-cyan font-mono text-sm">{'>'}</span>
          时间线
        </h3>
        <div className="relative pl-8 border-l border-cyber-border/50 space-y-8">
          {timeline.map((item) => (
            <div key={item.year} className="relative">
              <div className="absolute -left-[calc(2rem+5px)] w-2.5 h-2.5 rounded-full bg-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
              <span className="font-mono text-sm text-cyber-cyan">{item.year}</span>
              <p className="text-cyber-muted text-sm mt-1">{item.event}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
