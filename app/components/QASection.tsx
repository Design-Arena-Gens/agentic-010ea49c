'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Search } from 'lucide-react'

interface QAItem {
  category: string
  question: string
  answer: string
  tags: string[]
}

export default function QASection() {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const qaData: QAItem[] = [
    {
      category: 'Newborn Care',
      question: 'How often should my newborn eat?',
      answer: "Newborns typically eat every 2-3 hours, which means 8-12 times in 24 hours. Don't worry about the clock too much - feed on demand when your baby shows hunger cues like rooting, sucking on hands, or fussiness. Every baby is different, and you'll learn your little one's patterns. Trust your instincts, and remember that cluster feeding (frequent feeding sessions) is completely normal, especially in the evenings.",
      tags: ['feeding', 'newborn', 'schedule']
    },
    {
      category: 'Sleep',
      question: 'Is it normal that my baby wakes up every 2 hours?',
      answer: "Yes, absolutely! Newborns have tiny tummies and need to eat frequently. Their sleep cycles are also shorter than adults - about 45-60 minutes. Night waking is biologically normal and doesn't mean you're doing anything wrong. It's exhausting, but it's temporary. Many babies don't sleep through the night until 6-12 months or even later. You're not failing - you're meeting your baby's needs perfectly.",
      tags: ['sleep', 'newborn', 'night waking']
    },
    {
      category: 'Mental Health',
      question: 'Why do I feel so overwhelmed and like I\'m not enjoying this?',
      answer: "First, you're not alone - many mums feel this way. The early days are HARD. Sleep deprivation, hormonal changes, loss of identity, and constant demands create the perfect storm. It's okay not to feel instant joy. If you're feeling persistently sad, anxious, or disconnected for more than 2 weeks, please talk to your doctor about postpartum depression or anxiety. These are medical conditions, not personal failures. Asking for help is a sign of strength, not weakness.",
      tags: ['mental health', 'PPD', 'emotions']
    },
    {
      category: 'Crying & Fussiness',
      question: 'My baby cries so much. Am I doing something wrong?',
      answer: "You're not doing anything wrong! Crying is your baby's only way to communicate. Some babies cry more than others - it's temperament, not your fault. On average, babies cry 2-3 hours daily, peaking around 6-8 weeks. Check the basics: hungry? dirty diaper? too hot/cold? overtired? Sometimes they cry for no clear reason. Try the 5 S's: swaddle, side position, shush, swing, and suck. But sometimes, they just need to cry it out in your safe, loving arms.",
      tags: ['crying', 'newborn', 'colic']
    },
    {
      category: 'Breastfeeding',
      question: 'Breastfeeding hurts. Should it hurt this much?',
      answer: "While initial tenderness is common, persistent pain is NOT normal and often means something needs adjusting. Common causes: poor latch, tongue tie, thrush, or positioning issues. See a lactation consultant (IBCLC) if possible - they're game-changers. Don't suffer in silence. And remember: fed is best. If breastfeeding isn't working, formula is nutritionally complete. Your mental health matters more than feeding method.",
      tags: ['breastfeeding', 'latch', 'pain']
    },
    {
      category: 'Self-Care',
      question: 'How do I find time for myself?',
      answer: "Self-care with a newborn looks different than before. It's not spa days - it's a shower, a hot meal, 10 minutes alone. Accept help when offered. If partner is available, take turns - even 30 minutes matters. Lower your standards for housework. Order takeout. Watch TV while feeding. Survival mode is real and valid. As baby gets older, schedule 'me time' like appointments. Remember: you can't pour from an empty cup. Taking care of yourself helps you take care of baby.",
      tags: ['self-care', 'mental health', 'support']
    },
    {
      category: 'Development',
      question: 'When will my baby smile/roll/crawl?',
      answer: "Developmental milestones have wide ranges. Social smiles typically appear 6-8 weeks, but can be later. Rolling: 3-6 months. Crawling: 6-10 months (some skip it entirely!). Walking: 9-18 months. Try not to compare - social media shows highlights, not reality. If your pediatrician isn't concerned, try to relax. Every baby develops at their own pace. Early doesn't mean smarter. Your baby is exactly where they need to be.",
      tags: ['development', 'milestones', 'baby']
    },
    {
      category: 'Postpartum Body',
      question: 'When will my body go back to normal?',
      answer: "Here's the truth: it might not go 'back', and that's okay. Your body grew and birthed a human - it's amazing, not broken. Most women take 6-12 months to feel somewhat 'normal', but changes can be permanent. Be gentle with yourself. You're healing from major physical trauma. Prioritize sleep and nutrition over exercise initially. Get cleared by doctor before exercising (usually 6 weeks). Your worth isn't tied to your body shape or how fast you 'bounce back'.",
      tags: ['postpartum', 'body image', 'recovery']
    },
    {
      category: 'Relationship',
      question: 'My partner doesn\'t understand what I\'m going through',
      answer: "This is incredibly common and frustrating. Try specific communication: instead of 'You don't help enough', try 'I need you to do X, Y, Z today'. Partners often want to help but don't know how. If you're breastfeeding, they can't feed, but can do everything else: diapers, burping, laundry, cooking. Schedule regular check-ins. Consider couples counseling if needed. Remember, you're both adjusting to a massive life change. Resentment is normal but needs addressing. You're a team.",
      tags: ['relationship', 'partner', 'communication']
    },
    {
      category: 'Safety',
      question: 'What are the essential safety things I need to know?',
      answer: "Key safety basics: Always place baby on back to sleep on firm, flat surface with no blankets, pillows, or toys (reduces SIDS risk). Never shake a baby - if frustrated, put baby in safe place and walk away. Car seat must be rear-facing and properly installed. Check temperature with back of your hand (not palm). Bath water should be warm, not hot (test with elbow). Never leave baby unattended on elevated surface. Trust your instincts - if something feels wrong, call doctor. Better safe than sorry!",
      tags: ['safety', 'SIDS', 'sleep']
    },
  ]

  const categories = ['all', ...Array.from(new Set(qaData.map(item => item.category)))]

  const filteredQA = qaData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
        marginBottom: '1.5rem',
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ec4899', marginBottom: '0.5rem' }}>
          Questions & Answers
        </h2>
        <p style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
          Real questions from real mums, answered honestly and without judgment.
        </p>

        <div style={{ position: 'relative', marginBottom: '1rem' }}>
          <Search
            size={20}
            style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}
          />
          <input
            type="text"
            placeholder="Search questions, topics, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.875rem 1rem 0.875rem 3rem',
              borderRadius: '12px',
              border: '2px solid #f3f4f6',
              fontSize: '0.95rem',
              outline: 'none',
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#ec4899'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#f3f4f6'}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                border: 'none',
                background: selectedCategory === cat ? '#ec4899' : '#f3f4f6',
                color: selectedCategory === cat ? 'white' : '#4b5563',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredQA.length === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
          }}>
            <p style={{ color: '#6b7280' }}>No questions found. Try a different search term!</p>
          </div>
        ) : (
          filteredQA.map((item, index) => (
            <div
              key={index}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 12px rgba(0,0,0,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.07)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#ec4899',
                    background: '#fef3f8',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    marginBottom: '0.75rem',
                  }}>
                    {item.category}
                  </span>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '0.5rem',
                  }}>
                    {item.question}
                  </h3>
                  {expandedIndex === index && (
                    <>
                      <p style={{
                        color: '#4b5563',
                        lineHeight: '1.7',
                        marginTop: '1rem',
                        fontSize: '0.95rem',
                      }}>
                        {item.answer}
                      </p>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                        {item.tags.map((tag, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.75rem',
                              color: '#6b7280',
                              background: '#f9fafb',
                              padding: '0.25rem 0.625rem',
                              borderRadius: '6px',
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <div>
                  {expandedIndex === index ? (
                    <ChevronUp size={24} color="#ec4899" />
                  ) : (
                    <ChevronDown size={24} color="#9ca3af" />
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
