'use client'

import { useState } from 'react'
import { Play, X } from 'lucide-react'

interface Guide {
  title: string
  description: string
  category: string
  steps: string[]
  tips: string[]
}

export default function VisualGuides() {
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null)

  const guides: Guide[] = [
    {
      title: 'How to Swaddle Your Baby',
      description: 'Step-by-step guide to safely swaddle your newborn for better sleep',
      category: 'Sleep & Comfort',
      steps: [
        'Lay a blanket flat in a diamond shape on a safe surface',
        'Fold down the top corner about 6 inches',
        'Place baby on their back with shoulders just below the fold',
        'Take the left corner and wrap it across baby\'s body, tucking it under their back on the right side',
        'Fold the bottom corner up over baby\'s feet toward their chin',
        'Take the right corner and wrap it across baby, tucking it under their back on the left side',
        'Make sure hips can move freely and the swaddle isn\'t too tight around the chest'
      ],
      tips: [
        'Stop swaddling once baby shows signs of rolling over (usually 2-4 months)',
        'Always place swaddled baby on their back to sleep',
        'Ensure the swaddle isn\'t too tight - you should be able to fit 2-3 fingers between the swaddle and baby\'s chest',
        'Don\'t swaddle for feeding time'
      ]
    },
    {
      title: 'Proper Latching for Breastfeeding',
      description: 'Achieve a comfortable, effective latch to make breastfeeding easier',
      category: 'Feeding',
      steps: [
        'Get comfortable - use pillows to support your back and arms',
        'Hold baby with their body facing you, tummy to tummy',
        'Support baby\'s neck and shoulders with your hand (not the back of their head)',
        'Line up baby\'s nose with your nipple',
        'Wait for baby to open their mouth WIDE (like a yawn)',
        'Quickly bring baby to your breast (not breast to baby)',
        'Baby\'s mouth should cover most of the areola, not just the nipple',
        'You should see more areola visible above baby\'s top lip than below the bottom lip'
      ],
      tips: [
        'If it hurts, break the latch (insert clean finger in corner of mouth) and try again',
        'You should hear swallowing, not clicking sounds',
        'Baby\'s cheeks should be rounded, not dimpled',
        'See a lactation consultant if pain persists - help is available!',
        'Different positions work for different people - try cradle, cross-cradle, football, or side-lying'
      ]
    },
    {
      title: 'Changing a Diaper Like a Pro',
      description: 'Master the art of quick, clean diaper changes',
      category: 'Daily Care',
      steps: [
        'Gather all supplies BEFORE starting: clean diaper, wipes, diaper cream, change of clothes nearby',
        'Lay baby on safe, flat surface - never leave unattended',
        'Unfasten dirty diaper but don\'t remove it yet',
        'Use the front of the dirty diaper to wipe away bulk of mess',
        'Lift baby\'s legs gently by the ankles and wipe front to back',
        'For girls: always wipe front to back. For boys: point penis down to avoid spray!',
        'Slide dirty diaper out and clean one under in one motion',
        'Apply diaper cream if needed (for rashes or prevention)',
        'Fasten new diaper snugly but not too tight - two fingers should fit at the waist',
        'Wash your hands!'
      ],
      tips: [
        'Keep a hand on baby at all times on changing tables',
        'For boys: place a wipe or cloth over penis during changes to avoid surprises',
        'Diaper should be below umbilical cord stump for newborns',
        'If diaper leaves red marks, it\'s too tight',
        'Consider using a small toy to distract wiggly babies'
      ]
    },
    {
      title: 'Safe Baby Bath Time',
      description: 'Bathe your baby safely and make it an enjoyable experience',
      category: 'Daily Care',
      steps: [
        'Gather everything first: towel, washcloth, gentle soap, clean diaper, clothes',
        'Fill baby bath with 2-3 inches of warm water - test with your elbow, not hand',
        'Never leave baby alone in water - not even for a second',
        'Undress baby in warm room',
        'Gently lower baby into water, supporting head and neck',
        'Use one hand to always support baby\'s head above water',
        'Use washcloth to clean face first (just water, no soap)',
        'Wash body with small amount of gentle soap',
        'Wash diaper area last',
        'Lift baby out and immediately wrap in hooded towel',
        'Pat dry gently, paying attention to skin folds'
      ],
      tips: [
        'Newborns only need baths 2-3 times per week',
        'Until umbilical cord falls off, stick to sponge baths',
        'Bath time can be moved to evening as part of bedtime routine',
        'If baby hates baths, try bathing together or singing songs',
        'Room should be warm (75-80°F) to prevent chilling'
      ]
    },
    {
      title: 'Soothing a Crying Baby: The 5 S\'s',
      description: 'Dr. Harvey Karp\'s proven technique to calm fussy babies',
      category: 'Soothing Techniques',
      steps: [
        '1. SWADDLE: Wrap baby snugly in a blanket with arms down',
        '2. SIDE/STOMACH POSITION: Hold baby on their side or stomach (but always place on back to sleep)',
        '3. SHUSH: Make a loud "shhhh" sound near baby\'s ear, as loud as their crying',
        '4. SWING: Gently jiggle or rock baby with small movements while supporting their head',
        '5. SUCK: Offer a pacifier, breast, or clean finger to suck on',
        'Try these in combination - often multiple S\'s work together',
        'Be patient - it can take a few minutes to work'
      ],
      tips: [
        'The 5 S\'s work best for babies under 3-4 months',
        'Don\'t shake baby - movements should be gentle and controlled',
        'If nothing works after 15-20 minutes and you\'re overwhelmed, put baby safely in crib and take a break',
        'Sometimes babies cry for no reason - it\'s not your fault',
        'Peak crying is usually around 6-8 weeks and improves after'
      ]
    },
    {
      title: 'Burping Your Baby',
      description: 'Help baby release trapped gas and prevent discomfort',
      category: 'Feeding',
      steps: [
        'Try burping after every 2-3 ounces during bottle feeding or when switching breasts',
        'METHOD 1 - Over the shoulder: Hold baby upright against your chest with chin on your shoulder, pat or rub back',
        'METHOD 2 - Sitting up: Sit baby on your lap, support chest and head with one hand, pat back with other',
        'METHOD 3 - Face down: Lay baby face-down across your lap, support head, pat or rub back',
        'Pat or rub gently but firmly',
        'Wait 5-10 minutes - not all babies burp every time',
        'Keep a burp cloth handy for spit-up'
      ],
      tips: [
        'Breastfed babies typically swallow less air and may burp less',
        'Some babies don\'t need to burp much - every baby is different',
        'If baby seems uncomfortable, try different positions',
        'Gentle movement while burping can help',
        'Don\'t stress if no burp comes - if baby seems comfortable, they\'re fine'
      ]
    },
    {
      title: 'Reading Baby\'s Sleep Cues',
      description: 'Learn to recognize when your baby is tired before they become overtired',
      category: 'Sleep & Comfort',
      steps: [
        'EARLY CUES (act on these!): Yawning, red eyebrows, staring into space, slower movements',
        'INTERMEDIATE CUES: Fussiness, rubbing eyes or ears, clenched fists, arching back',
        'LATE CUES (baby is overtired): Crying, very fussy, difficult to console, fighting sleep',
        'Newborns can only stay awake 45-60 minutes before needing sleep',
        '2-3 months: awake 1-1.5 hours',
        '4-6 months: awake 1.5-2.5 hours',
        'Watch your baby, not the clock - they\'ll tell you when they\'re tired'
      ],
      tips: [
        'Overtired babies are HARDER to put to sleep, not easier',
        'Create a mini wind-down routine even for naps',
        'Darkness, white noise, and swaddling help signal sleep time',
        'Every baby\'s wake windows vary - these are just averages',
        'If you miss the window, stay calm - rock, feed, soothe until next opportunity'
      ]
    },
    {
      title: 'Tummy Time Made Easy',
      description: 'Build baby\'s strength with this important daily activity',
      category: 'Development',
      steps: [
        'Start from day one - even 1-2 minutes counts!',
        'Choose a time when baby is alert and happy, not right after feeding',
        'Lay baby on stomach on firm, flat surface with a blanket or mat',
        'Get down on their level - make eye contact and talk or sing',
        'Use toys, mirrors, or your face to encourage them to lift their head',
        'Start with 3-5 minutes, 2-3 times per day',
        'Gradually increase time as baby gets stronger',
        'Aim for 15-30 minutes total by 3 months'
      ],
      tips: [
        'If baby hates it, try shorter sessions more frequently',
        'Do tummy time on your chest while lying down',
        'Use a rolled towel under baby\'s armpits for support',
        'Make it fun with songs, silly faces, and encouragement',
        'Stop if baby gets very upset - try again later',
        'Tummy time prevents flat head and builds core strength'
      ]
    }
  ]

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
          Visual Step-by-Step Guides
        </h2>
        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
          Learn essential baby care skills with clear, detailed instructions from experienced mums.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1rem',
      }}>
        {guides.map((guide, index) => (
          <div
            key={index}
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={() => setSelectedGuide(guide)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.12)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.07)'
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
              <Play size={24} color="white" fill="white" />
            </div>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: '600',
              color: '#ec4899',
              marginBottom: '0.5rem',
              display: 'block',
            }}>
              {guide.category}
            </span>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '0.5rem',
            }}>
              {guide.title}
            </h3>
            <p style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              lineHeight: '1.5',
            }}>
              {guide.description}
            </p>
          </div>
        ))}
      </div>

      {selectedGuide && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={() => setSelectedGuide(null)}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: '2rem',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedGuide(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: '#f3f4f6',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#e5e7eb'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#f3f4f6'}
            >
              <X size={20} />
            </button>

            <span style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#ec4899',
              marginBottom: '0.5rem',
              display: 'block',
            }}>
              {selectedGuide.category}
            </span>
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '0.75rem',
            }}>
              {selectedGuide.title}
            </h2>
            <p style={{
              color: '#6b7280',
              fontSize: '1rem',
              marginBottom: '2rem',
              lineHeight: '1.6',
            }}>
              {selectedGuide.description}
            </p>

            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '1rem',
            }}>
              Step-by-Step Instructions
            </h3>
            <ol style={{
              listStylePosition: 'outside',
              paddingLeft: '1.5rem',
              marginBottom: '2rem',
            }}>
              {selectedGuide.steps.map((step, i) => (
                <li
                  key={i}
                  style={{
                    color: '#4b5563',
                    fontSize: '0.95rem',
                    lineHeight: '1.7',
                    marginBottom: '0.75rem',
                  }}
                >
                  {step}
                </li>
              ))}
            </ol>

            <div style={{
              background: '#fef3f8',
              borderLeft: '4px solid #ec4899',
              padding: '1.25rem',
              borderRadius: '8px',
            }}>
              <h4 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#ec4899',
                marginBottom: '0.75rem',
              }}>
                Helpful Tips from Experienced Mums
              </h4>
              <ul style={{
                listStylePosition: 'outside',
                paddingLeft: '1.5rem',
              }}>
                {selectedGuide.tips.map((tip, i) => (
                  <li
                    key={i}
                    style={{
                      color: '#4b5563',
                      fontSize: '0.9rem',
                      lineHeight: '1.6',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
