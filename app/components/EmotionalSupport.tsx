'use client'

import { Heart, Moon, Coffee, Users, Smile, Cloud } from 'lucide-react'

export default function EmotionalSupport() {
  const affirmations = [
    "You are doing an incredible job, even on the hardest days.",
    "It's okay to not love every moment. You're still a great mum.",
    "Asking for help doesn't make you weak - it makes you wise.",
    "Your baby is lucky to have you, exactly as you are.",
    "It's okay to miss your old life while loving your new one.",
    "Bad days don't make you a bad mum.",
    "You don't have to be perfect. Good enough is good enough.",
    "Taking care of yourself isn't selfish - it's necessary.",
  ]

  const supportResources = [
    {
      icon: Heart,
      title: "You're Not Alone",
      content: "Every single mum has felt overwhelmed, inadequate, or exhausted. These feelings don't mean you're failing - they mean you're human. Around 80% of new mums experience 'baby blues' and 10-20% experience postpartum depression or anxiety. You are not broken, and you deserve support."
    },
    {
      icon: Moon,
      title: "When You're Exhausted",
      content: "Sleep deprivation is literal torture. It's okay to feel like you can't cope. Ask your partner, family, or a friend to take a shift so you can sleep. If alone, sleep when baby sleeps - housework can wait. Consider a postpartum doula or night nurse if possible. This phase is temporary, even though it feels endless."
    },
    {
      icon: Coffee,
      title: "When You Feel Overwhelmed",
      content: "Take it one hour at a time, or even one minute. If baby is safe and crying, it's okay to put them down and take a 5-minute breather. Call a friend, go outside, splash water on your face. Lower your expectations - survival is success. You're doing more than you realize."
    },
    {
      icon: Users,
      title: "Building Your Village",
      content: "Find your people: local mum groups, online communities, neighbors with kids. Be honest about your struggles - vulnerability attracts real connection. Accept help when offered. Consider seeing a therapist who specializes in maternal mental health. You deserve professional support."
    },
    {
      icon: Smile,
      title: "When You Don't Feel the 'Instant Bond'",
      content: "Not everyone falls in love with their baby immediately. Sometimes it takes weeks or months. This doesn't make you a bad mum - many factors affect bonding: difficult birth, PPD/PPA, colic, etc. Keep caring for your baby even if you don't feel it yet. The feelings often come with time."
    },
    {
      icon: Cloud,
      title: "Signs You Might Need More Help",
      content: "If you're experiencing: persistent sadness lasting more than 2 weeks, inability to sleep even when baby sleeps, thoughts of harming yourself or baby, feeling disconnected from reality, severe anxiety, or inability to care for yourself - please reach out to your doctor TODAY. These are signs of PPD/PPA, which are treatable medical conditions."
    }
  ]

  const emergencyResources = [
    {
      name: "National Maternal Mental Health Hotline",
      number: "1-833-943-5746",
      available: "24/7, Free, Confidential"
    },
    {
      name: "Postpartum Support International",
      number: "1-800-944-4773",
      available: "Text 'HELP' to 800-944-4773"
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      available: "24/7 Support"
    },
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      available: "24/7 Crisis Support"
    }
  ]

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #ec4899, #f472b6)',
        borderRadius: '16px',
        padding: '2rem',
        color: 'white',
        marginBottom: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      }}>
        <Heart size={48} fill="white" style={{ marginBottom: '1rem' }} />
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>
          Emotional Support & Reassurance
        </h2>
        <p style={{ fontSize: '1.05rem', lineHeight: '1.6', opacity: 0.95 }}>
          Motherhood is beautiful, but it's also incredibly hard. This space is for acknowledging
          the difficult emotions without judgment. Your feelings are valid, and you deserve support.
        </p>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '2rem',
        marginBottom: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
      }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#ec4899', marginBottom: '1.5rem' }}>
          Daily Affirmations for Mums
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
        }}>
          {affirmations.map((affirmation, i) => (
            <div
              key={i}
              style={{
                background: 'linear-gradient(135deg, #fef3f8, #fce7f3)',
                padding: '1.25rem',
                borderRadius: '12px',
                borderLeft: '4px solid #ec4899',
                fontSize: '0.95rem',
                color: '#1f2937',
                lineHeight: '1.6',
                fontStyle: 'italic',
              }}
            >
              "{affirmation}"
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        {supportResources.map((resource, i) => {
          const Icon = resource.icon
          return (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.75rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #ec4899, #f472b6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}>
                <Icon size={24} color="white" />
              </div>
              <h4 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '0.75rem',
              }}>
                {resource.title}
              </h4>
              <p style={{
                color: '#4b5563',
                fontSize: '0.95rem',
                lineHeight: '1.7',
              }}>
                {resource.content}
              </p>
            </div>
          )
        })}
      </div>

      <div style={{
        background: '#fef2f2',
        border: '2px solid #fecaca',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#dc2626',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <Heart size={28} fill="#dc2626" />
          Crisis Support Resources
        </h3>
        <p style={{
          color: '#991b1b',
          marginBottom: '1.5rem',
          fontSize: '1rem',
          lineHeight: '1.6',
          fontWeight: '500',
        }}>
          If you're in crisis or having thoughts of harming yourself or your baby, please reach out
          immediately. These feelings are symptoms of a treatable condition. You deserve help, and help is available.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
        }}>
          {emergencyResources.map((resource, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                padding: '1.25rem',
                borderRadius: '12px',
                border: '2px solid #fecaca',
              }}
            >
              <h4 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '0.5rem',
              }}>
                {resource.name}
              </h4>
              <p style={{
                fontSize: '1.125rem',
                fontWeight: 'bold',
                color: '#dc2626',
                marginBottom: '0.25rem',
              }}>
                {resource.number}
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
              }}>
                {resource.available}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '2rem',
        marginTop: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
        textAlign: 'center',
      }}>
        <p style={{
          fontSize: '1.125rem',
          color: '#1f2937',
          lineHeight: '1.8',
          marginBottom: '1rem',
        }}>
          <strong style={{ color: '#ec4899' }}>Remember:</strong> Struggling doesn't mean you're weak or failing.
          It means you're carrying a heavy load. Asking for help is brave. Taking care of your mental health
          is taking care of your baby.
        </p>
        <p style={{
          fontSize: '1rem',
          color: '#6b7280',
          fontStyle: 'italic',
        }}>
          You are enough. You are doing enough. You are loved.
        </p>
      </div>
    </div>
  )
}
