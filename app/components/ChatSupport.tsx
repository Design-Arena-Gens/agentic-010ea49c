'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Loader } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatSupport() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi there! I'm here to support you on your motherhood journey. You can ask me anything - no question is too small or silly. How can I help you today?"
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, { role: 'user', content: userMessage }] })
      })

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.message }])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm here for you, but I'm having a moment of technical difficulty. Please try again in a moment. Remember, you're doing great!"
      }])
    } finally {
      setLoading(false)
    }
  }

  const quickQuestions = [
    "Is it normal for my baby to cry so much?",
    "How do I know if I'm doing this right?",
    "When will I feel like myself again?",
    "Tips for dealing with sleep deprivation?"
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 280px)', maxHeight: '700px' }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
        marginBottom: '1rem',
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ec4899', marginBottom: '0.5rem' }}>
          Chat with AI Support
        </h2>
        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
          Ask anything about motherhood. This is a judgment-free zone where all your feelings and questions are valid.
        </p>
      </div>

      {messages.length === 1 && (
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#4b5563', marginBottom: '0.75rem' }}>
            Quick questions to get started:
          </p>
          <div style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                style={{
                  padding: '0.75rem',
                  background: 'white',
                  border: '2px solid #fce7f3',
                  borderRadius: '12px',
                  fontSize: '0.875rem',
                  color: '#ec4899',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#ec4899'
                  e.currentTarget.style.background = '#fef3f8'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#fce7f3'
                  e.currentTarget.style.background = 'white'
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{
        flex: 1,
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        overflowY: 'auto',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
        marginBottom: '1rem',
      }}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                maxWidth: '80%',
                padding: '1rem',
                borderRadius: '16px',
                background: msg.role === 'user' ? '#ec4899' : '#f9fafb',
                color: msg.role === 'user' ? 'white' : '#1f2937',
                fontSize: '0.95rem',
                lineHeight: '1.6',
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1rem' }}>
            <div style={{
              padding: '1rem',
              borderRadius: '16px',
              background: '#f9fafb',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Loader size={18} className="spinner" />
              <span style={{ color: '#6b7280', fontSize: '0.95rem' }}>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your question or concern..."
          disabled={loading}
          style={{
            flex: 1,
            padding: '1rem',
            borderRadius: '12px',
            border: '2px solid #f3f4f6',
            fontSize: '0.95rem',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = '#ec4899'}
          onBlur={(e) => e.currentTarget.style.borderColor = '#f3f4f6'}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            padding: '1rem 1.5rem',
            background: loading || !input.trim() ? '#d1d5db' : '#ec4899',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: '600',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            if (!loading && input.trim()) {
              e.currentTarget.style.background = '#db2777'
            }
          }}
          onMouseLeave={(e) => {
            if (!loading && input.trim()) {
              e.currentTarget.style.background = '#ec4899'
            }
          }}
        >
          <Send size={18} />
          Send
        </button>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        :global(.spinner) {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  )
}
