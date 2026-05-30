import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-cyber-border/30 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-cyber-cyan to-cyber-purple flex items-center justify-center">
                <span className="font-display font-bold text-[10px] text-cyber-bg">NC</span>
              </div>
              <span className="font-display font-semibold tracking-wider">NeonCode</span>
            </div>
            <p className="text-cyber-muted text-sm leading-relaxed">
              探索代码与未来的边界。<br />
              记录技术思考与创造历程。
            </p>
          </div>

          <div>
            <h4 className="font-mono text-sm text-cyber-cyan mb-4">导航</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-cyber-muted text-sm hover:text-cyber-cyan transition-colors">首页</Link>
              <Link to="/blog" className="text-cyber-muted text-sm hover:text-cyber-cyan transition-colors">博客</Link>
              <Link to="/about" className="text-cyber-muted text-sm hover:text-cyber-cyan transition-colors">关于</Link>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-sm text-cyber-cyan mb-4">连接</h4>
            <div className="flex gap-4">
              {['GitHub', 'Twitter', 'RSS'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-cyber-muted text-sm hover:text-cyber-cyan transition-colors font-mono"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cyber-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cyber-muted text-xs font-mono">
            © {year} NeonCode. Built with React + Vite.
          </p>
          <p className="text-cyber-muted/50 text-xs font-mono">
            system.status: <span className="text-cyber-green">online</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
