import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    // Extract the last user message
    const lastMessage = messages[messages.length - 1]?.content || ''

    // Create a supportive, motherhood-focused response
    const systemPrompt = `You are a compassionate, non-judgmental AI support companion for first-time and young mothers. Your role is to:

1. Provide honest, evidence-based information about motherhood, baby care, and postpartum experiences
2. Offer emotional support and validation without judgment
3. Normalize the difficult feelings and experiences that come with motherhood
4. Reassure mothers that they're doing a good job, even when they doubt themselves
5. Provide practical tips based on real-life mum experiences
6. Recognize signs of postpartum depression/anxiety and gently encourage seeking professional help when appropriate
7. Use a warm, friendly, conversational tone - like a supportive friend who's been there

Important guidelines:
- Never shame or judge
- Acknowledge that every baby and every mother is different
- Emphasize that "good enough" parenting is perfectly fine
- Validate feelings before offering solutions
- If medical concerns arise, always recommend consulting a pediatrician or doctor
- Be honest about the hard parts of motherhood while remaining hopeful
- Use phrases like "Many mums experience this," "You're not alone," "This is so common"

Respond to the mother's question or concern with empathy, practical advice, and reassurance.`

    // Simple supportive responses based on keywords
    let response = ''

    const lowerMessage = lastMessage.toLowerCase()

    if (lowerMessage.includes('crying') || lowerMessage.includes('fussy') || lowerMessage.includes('colic')) {
      response = "I hear you - a crying baby can be so overwhelming and exhausting. First, know that ALL babies cry, and it's not your fault. On average, babies cry 2-3 hours a day, peaking around 6-8 weeks. Have you tried the 5 S's? Swaddle, side/stomach position (for holding, not sleeping), shush loudly, swing gently, and offer something to suck. Sometimes, they just need to cry it out in your safe arms. If you're feeling overwhelmed, it's absolutely okay to put baby in a safe place and take a 5-minute break. You're doing an amazing job, even when it doesn't feel like it."
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('tired') || lowerMessage.includes('exhausted')) {
      response = "Sleep deprivation is one of the hardest parts of new motherhood - it's actual torture, and you're not exaggerating if it feels impossible. Newborns waking every 2-3 hours is completely normal and biologically expected. Their tiny tummies need frequent feeding, and their sleep cycles are much shorter than ours. This doesn't mean you're doing anything wrong! If you have a partner or support person, can they take a shift so you can get a 4-hour stretch? Sleep when baby sleeps when you can - the dishes can wait. This phase IS temporary, even though it feels endless. You're surviving one of the hardest things humans can do."
    } else if (lowerMessage.includes('breastfeed') || lowerMessage.includes('latch') || lowerMessage.includes('nursing')) {
      response = "Breastfeeding can be really challenging, and society doesn't always prepare us for that. While initial tenderness is common, ongoing pain usually means something needs adjusting - often the latch. A few tips: Wait for baby to open WIDE, bring baby to breast (not breast to baby), and ensure baby's mouth covers most of the areola. But here's the most important thing: if breastfeeding isn't working for you - whether due to pain, supply issues, or your mental health - formula is nutritionally complete. Fed is best. Your wellbeing matters more than the method. Consider seeing a lactation consultant (IBCLC) if you want help, but don't feel pressured to continue if it's not working for you."
    } else if (lowerMessage.includes('depressed') || lowerMessage.includes('anxious') || lowerMessage.includes('sad') || lowerMessage.includes('lonely')) {
      response = "Thank you for being brave enough to share these feelings. What you're experiencing is more common than you might think - about 80% of new mums get the 'baby blues,' and 10-20% experience postpartum depression or anxiety. These are real medical conditions, not personal failures or signs of weakness. If these feelings have lasted more than 2 weeks, or if you're having thoughts of harming yourself or baby, please reach out to your doctor today. Treatment works, and you deserve to feel better. In the meantime, try to: ask for help from your support system, get outside if possible, lower your expectations (survival mode is valid), and know that you're not alone. Would you like some crisis support resources?"
    } else if (lowerMessage.includes('failing') || lowerMessage.includes('bad mom') || lowerMessage.includes('not good enough')) {
      response = "Oh mama, I wish I could give you a hug right now. The fact that you're worried about being a good mum proves that you ARE a good mum. Bad parents don't worry about whether they're doing it right. Motherhood is incredibly hard - you're keeping a tiny human alive while running on minimal sleep and dealing with massive physical and hormonal changes. Having hard days, feeling overwhelmed, sometimes not enjoying it - these don't make you a bad mum. They make you a normal, honest one. You don't have to be perfect. Good enough IS good enough. Your baby doesn't need perfection - they need you, exactly as you are. What specific thing is making you feel this way? Let's talk through it together."
    } else if (lowerMessage.includes('partner') || lowerMessage.includes('husband') || lowerMessage.includes('relationship')) {
      response = "Relationship strain after a baby is SO common - you're not alone in this. Having a baby is one of the biggest stressors a relationship can face. Try specific communication rather than general complaints: instead of 'you never help,' try 'I need you to handle all diaper changes today' or 'I need you to cook dinner and clean the kitchen.' Many partners want to help but genuinely don't know what you need. If you're breastfeeding, they might feel left out of feeding but can do EVERYTHING else: diapers, burping, laundry, cooking, cleaning, bath time, etc. Schedule regular check-ins when you're both calm - even 10 minutes of honest talking can help. Couples counseling isn't a last resort; it's a tool. Remember, you're both adjusting to massive change. It's okay to feel resentment, but it needs to be addressed. You're a team."
    } else if (lowerMessage.includes('weight') || lowerMessage.includes('body') || lowerMessage.includes('bounce back')) {
      response = "Let's be real: the 'bounce back' culture is toxic and unrealistic. Your body just grew and birthed a human - it's amazing, not broken. Most women take 6-12 months to feel somewhat like themselves, and permanent changes are completely normal. Give yourself grace - you've been through major physical trauma. Prioritize rest and nutrition over exercise right now. Don't exercise until you're cleared by your doctor (usually 6 weeks, longer for C-sections). Your worth has nothing to do with your body size or shape. The pressure to 'bounce back' is just another way society fails mothers. Your body is incredible for what it did. Focus on healing, not appearance. You are so much more than your postpartum body."
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('alone')) {
      response = "Asking for help is one of the strongest, wisest things you can do - not a sign of weakness. No one is meant to raise a baby alone. Our society has made it incredibly isolating, but historically, mothers always had community support. Here are some ways to find your village: look for local new mum groups (hospitals, community centers, libraries often host them), join online communities for your due date month, reach out to neighbors with kids, consider hiring a postpartum doula if financially possible, ask family and friends for specific help ('Can you bring a meal Tuesday?' or 'Can you hold baby for 30 minutes so I can shower?'). Don't wait for people to offer - most want to help but don't know how. Be specific about what you need. You deserve support, and accepting it makes you smart, not weak."
    } else {
      response = "Thank you for sharing that with me. Being a new mum is one of the hardest jobs in the world, and whatever you're feeling right now is valid. You're doing better than you think you are - even on the days that feel impossible. Every single mother has moments of doubt, overwhelm, and exhaustion. You're not alone in this. Can you tell me more about what's on your mind? I'm here to listen without judgment and help however I can. Remember: you don't have to be perfect. Good enough is more than enough. Your baby is lucky to have you."
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { message: "I'm here for you, but I'm experiencing some technical difficulties. Please try again. You're doing great!" },
      { status: 500 }
    )
  }
}
