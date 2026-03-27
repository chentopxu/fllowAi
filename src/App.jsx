import { useState } from 'react'
import './App.css'
import { dailyData, weeklyData, monthlyData } from './data/trending'
import { trendAnalysis } from './data/analysis'

function ProjectCard({ project }) {
  const openLink = () => {
    window.location.href = `https://github.com/${project.owner}/${project.name}`
  }
  
  return (
    <div className="project-card" onClick={openLink}>
      <div className="rank">#{project.rank}</div>
      <div className="info">
        <h3>{project.name}</h3>
        <p className="desc">{project.desc}</p>
        <div className="meta">
          <span className="tech">{project.tech}</span>
          <span className="stars">+{project.stars} ⭐</span>
          <span className="total">总 {project.total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

function TabPanel({ title, data, isActive }) {
  return (
    <div style={{ display: isActive ? 'block' : 'none', width: '100%' }}>
      <h2>{title}</h2>
      <div className="project-list">
        {data.map(p => <ProjectCard key={p.rank} project={p} />)}
      </div>
    </div>
  )
}

function AnalysisPanel({ isActive }) {
  if (!isActive) return null
  
  return (
    <div style={{ width: '100%' }}>
      <h2>📊 {trendAnalysis.title}</h2>
      <p className="summary">{trendAnalysis.summary}</p>
      
      {trendAnalysis.hotspots.map((hotspot, idx) => (
        <div key={idx} className="hotspot-card">
          <h3>{hotspot.category}</h3>
          <ul className="core-points">
            {hotspot.corePoints.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
          <p className="why-hot">💡 {hotspot.whyHot}</p>
        </div>
      ))}
      
      <div className="prediction-section">
        <h3>🔮 未来预测</h3>
        <ul>
          {trendAnalysis.prediction.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
      
      <p className="update-time">最后更新: {trendAnalysis.lastUpdated}</p>
    </div>
  )
}

function TimelineNode({ year, title, events, color }) {
  return (
    <div className="timeline-node" style={{ borderColor: color }}>
      <div className="node-year" style={{ background: color, boxShadow: `0 0 20px ${color}` }}>
        {year}
      </div>
      <div className="node-title" style={{ color: color }}>{title}</div>
      <ul className="node-events">
        {events.map((e, i) => <li key={i}>{e}</li>)}
      </ul>
    </div>
  )
}

function HistoryPanel({ isActive }) {
  if (!isActive) return null
  
  const hc = trendAnalysis.historyComparison
  
  return (
    <div style={{ width: '100%' }}>
      <h2>📚 {hc.currentPhase}</h2>
      
      <div className="insight">
        💡 {hc.keyInsight}
      </div>
      
      <p className="summary">与 {hc.analogy} 进行类比</p>
      
      {/* 横向时间轴对比 - 修正版 */}
      <div className="horizontal-timeline">
        <div className="timeline-era era-web">
          <div className="era-label">🌐 Web 革命 (1995-1998)</div>
          <div className="timeline-track">
            <div className="track-line"></div>
            <div className="nodes">
              {[
                { year: "1995", title: "Web爆发", events: ["JS诞生", "Netscape IPO", "Yahoo!成立"], color: "#ff6b6b" },
                { year: "1996", title: "标准初现", events: ["CSS发布", "浏览器大战", "Apache崛起"], color: "#feca57" },
                { year: "1997", title: "巨头入场", events: ["Google成立", "Java Applet", "电商起步"], color: "#48dbfb" },
                { year: "1998", title: "黄金时代", events: ["PHP3发布", "开源运动", "50万+项目"], color: "#1dd1a1" }
              ].map((node, idx) => (
                <TimelineNode key={idx} {...node} />
              ))}
            </div>
          </div>
        </div>
        
        <div className="timeline-vs">VS</div>
        
        <div className="timeline-era era-ai">
          <div className="era-label">🤖 AI Agent 革命 (2024-2026)</div>
          <div className="timeline-track">
            <div className="track-line"></div>
            <div className="nodes">
              {[
                { year: "2024", title: "Cursor觉醒", events: ["Cursor发布", "Windsurf收购", "AI IDE元年"], color: "#5f27cd" },
                { year: "2025", title: "框架战国", events: ["100+框架", "Memory兴起", "多代理成熟"], color: "#ff9ff3" },
                { year: "2026", title: "Agent元年", events: ["Agent Store", "零代码编程", "200万+项目"], color: "#00d4ff" }
              ].map((node, idx) => (
                <TimelineNode key={idx} {...node} />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* 说明 */}
      <div className="history-section note">
        <h3>📝 说明</h3>
        <ul>
          <li><strong>Agent（代理）</strong>：能自主执行任务、使用工具的 AI 应用，如 Cursor、Windsurf、Claude Code</li>
          <li><strong>Model（模型）</strong>：底层大模型能力，如 GPT-4o、Claude 3.5，只是"大脑"不四肢</li>
          <li>2024年真正的 Agent 觉醒标志是 <strong>Cursor</strong> 的爆发，而非某个模型发布</li>
        </ul>
      </div>
      
      {/* 数据对比 */}
      <div className="stats-comparison">
        <div className="stat-card web">
          <div className="stat-icon">🌐</div>
          <div className="stat-value">~50万</div>
          <div className="stat-label">开源项目 (2000)</div>
        </div>
        <div className="stat-card vs">
          <div className="stat-icon">⚡</div>
          <div className="stat-value">4x</div>
          <div className="stat-label">增长</div>
        </div>
        <div className="stat-card ai">
          <div className="stat-icon">🤖</div>
          <div className="stat-value">~200万</div>
          <div className="stat-label">AI 项目 (2026)</div>
        </div>
      </div>
      
      {/* 详细对照表 */}
      <div className="history-section">
        <h3>🔄 历史对照表</h3>
        <table className="history-table">
          <thead>
            <tr><th>当年</th><th>现在</th><th>证据</th></tr>
          </thead>
          <tbody>
            {hc.details.map((item, i) => (
              <tr key={i}>
                <td>{item.then}</td>
                <td>{item.now}</td>
                <td>{item.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {hc.furtherAnalysis.map((section, idx) => (
        <div key={idx} className="history-section">
          <h3>💡 {section.title}</h3>
          <ul>
            {section.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      ))}
      
      <p className="update-time">最后更新: {trendAnalysis.lastUpdated}</p>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('daily')

  return (
    <div className="app">
      <header>
        <h1>🔥 FllowAi - GitHub 热门项目</h1>
        <p>每日更新 GitHub  trending 项目</p>
      </header>
      
      <nav className="tabs">
        <button 
          className={activeTab === 'daily' ? 'active' : ''} 
          onClick={() => setActiveTab('daily')}
        >
          📅 今日
        </button>
        <button 
          className={activeTab === 'weekly' ? 'active' : ''} 
          onClick={() => setActiveTab('weekly')}
        >
          📆 本周
        </button>
        <button 
          className={activeTab === 'monthly' ? 'active' : ''} 
          onClick={() => setActiveTab('monthly')}
        >
          🗓️ 本月
        </button>
        <button 
          className={activeTab === 'analysis' ? 'active' : ''} 
          onClick={() => setActiveTab('analysis')}
        >
          📈 分析
        </button>
        <button 
          className={activeTab === 'history' ? 'active' : ''} 
          onClick={() => setActiveTab('history')}
        >
          📚 历史
        </button>
      </nav>

      <TabPanel title="今日热门" data={dailyData} isActive={activeTab === 'daily'} />
      <TabPanel title="本周热门" data={weeklyData} isActive={activeTab === 'weekly'} />
      <TabPanel title="本月热门" data={monthlyData} isActive={activeTab === 'monthly'} />
      <AnalysisPanel isActive={activeTab === 'analysis'} />
      <HistoryPanel isActive={activeTab === 'history'} />
    </div>
  )
}

export default App
