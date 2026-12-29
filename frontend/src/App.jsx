import { useState } from 'react'
import './App.css'

const menu = [
  { icon: '✦', name: 'AI Assistant' },
  { icon: '▤', name: 'Reporting Center' },
  { icon: '⌕', name: 'Research Center' },
  { icon: '▧', name: 'Presentation' },
  { icon: '▣', name: 'Document Analysis' },
  { icon: '◫', name: 'Knowledge Base' },
  { icon: '◉', name: 'WhatsApp' },
]

function App() {
  const [active, setActive] = useState('AI Assistant')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  function sendMessage() {
    if (!message.trim()) return
    setMessages([...messages, message.trim()])
    setMessage('')
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>DMATE AI</h2>
            <span>ENGINEERING INTELLIGENCE</span>
          </div>
        </div>

        <div className="workspace">PERSONAL WORKSPACE</div>

        <nav>
          {menu.map(item => (
            <button
              key={item.name}
              className={active === item.name ? 'nav-item selected' : 'nav-item'}
              onClick={() => setActive(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="online-dot"></div>
          <div>
            <strong>Personal Assistant</strong>
            <small>Workspace aktif</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">DMATE / Workspace /</span>
            <strong>{active}</strong>
          </div>
          <div className="profile">
            <span className="status">● Online</span>
            <div className="avatar">I</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <span className="eyebrow">YOUR DIGITAL ENGINEERING PARTNER</span>
            <h1>Good evening. <span>How can I help?</span></h1>
            <p>Your personal AI assistant for engineering, reporting and research.</p>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>AI WORKSPACE</span>
              <strong>Ready</strong>
              <small>Assistant interface active</small>
            </div>
            <div className="stat-card">
              <span>REPORTING</span>
              <strong>01</strong>
              <small>Module prepared</small>
            </div>
            <div className="stat-card">
              <span>KNOWLEDGE BASE</span>
              <strong>Ready</strong>
              <small>Awaiting your documents</small>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <h2>{active}</h2>
              <p>What would you like DMATE to work on?</p>
            </div>
            <span className="ai-badge">✦ AI POWERED</span>
          </div>

          <div className="chat-panel">
            <div className="chat-header">
              <div className="ai-avatar">✦</div>
              <div>
                <strong>DMATE Intelligence</strong>
                <small>Engineering & Management Assistant</small>
              </div>
              <span className="online-dot"></span>
            </div>

            <div className="chat-body">
              {messages.length === 0 ? (
                <div className="welcome-message">
                  <div className="big-star">✦</div>
                  <h3>Welcome to DMATE AI</h3>
                  <p>
                    I am ready to help you create reports, analyze
                    drilling performance, research technical references
                    and prepare management presentations.
                  </p>
                  <div className="suggestions">
                    <button onClick={() => setMessage('Buatkan monthly drilling performance report')}>Monthly performance report ↗</button>
                    <button onClick={() => setMessage('Analisis breakdown unit drilling')}>Analyze breakdown ↗</button>
                    <button onClick={() => setMessage('Buatkan summary presentasi management')}>Management presentation ↗</button>
                  </div>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div className="user-message" key={index}>{msg}</div>
                ))
              )}
            </div>

            <div className="chat-input">
              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask DMATE anything..."
              />
              <button onClick={sendMessage}>↑</button>
            </div>
            <small className="disclaimer">
              DMATE AI interface preview · AI engine connection pending
            </small>
          </div>

          <footer>DMATE AI · Digital Maintenance & Technical Engineering</footer>
        </section>
      </main>
    </div>
  )
}

export default App