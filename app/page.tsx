'use client'

import { useState } from 'react'
import { MessageCircle, BookOpen, Heart, Image, Menu, X } from 'lucide-react'
import ChatSupport from './components/ChatSupport'
import QASection from './components/QASection'
import VisualGuides from './components/VisualGuides'
import EmotionalSupport from './components/EmotionalSupport'

export default function Home() {
  const [activeTab, setActiveTab] = useState('chat')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const tabs = [
    { id: 'chat', label: 'AI Chat', icon: MessageCircle },
    { id: 'qa', label: 'Q&A', icon: BookOpen },
    { id: 'visual', label: 'Visual Guides', icon: Image },
    { id: 'support', label: 'Support', icon: Heart },
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
        color: 'white',
        padding: '1rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Heart size={32} fill="white" />
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>MumSupport</h1>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, margin: 0 }}>You're doing amazing</p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
            }}
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: '73px',
        zIndex: 90,
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            padding: '0.5rem',
            overflowX: 'auto',
          }} className={mobileMenuOpen ? 'mobile-menu-open' : ''}>
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setMobileMenuOpen(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    border: 'none',
                    borderRadius: '9999px',
                    background: activeTab === tab.id ? '#ec4899' : '#f9fafb',
                    color: activeTab === tab.id ? 'white' : '#4b5563',
                    fontWeight: activeTab === tab.id ? '600' : '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                    fontSize: '0.95rem',
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.background = '#fee2e2'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.background = '#f9fafb'
                    }
                  }}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '1.5rem 1rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {activeTab === 'chat' && <ChatSupport />}
        {activeTab === 'qa' && <QASection />}
        {activeTab === 'visual' && <VisualGuides />}
        {activeTab === 'support' && <EmotionalSupport />}
      </main>

      {/* Footer */}
      <footer style={{
        background: 'white',
        padding: '2rem 1rem',
        marginTop: '3rem',
        borderTop: '1px solid #f3f4f6',
        textAlign: 'center',
      }}>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          Remember: You're not alone. Every mum's journey is unique and valid.
        </p>
        <p style={{ color: '#9ca3af', fontSize: '0.75rem', marginTop: '0.5rem' }}>
          © 2024 MumSupport. Made with love for all mums.
        </p>
      </footer>

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </div>
  )
}
