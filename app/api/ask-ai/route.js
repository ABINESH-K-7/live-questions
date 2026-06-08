import { NextResponse } from 'next/server'
import Groq from 'groq-sdk'

export async function POST(request) {
  try {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { answer: 'Error: GROQ_API_KEY is not configured.' },
        { status: 500 }
      )
    }

    const groq = new Groq({ apiKey })
    const { question } = await request.json()

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: `Answer in 1-2 sentences only: ${question}`
        }
      ],
      model: 'llama-3.1-8b-instant',
      max_tokens: 100,
    })

    const answer = completion.choices[0]?.message?.content || 'No answer found.'
    return NextResponse.json({ answer })

  } catch (error) {
    console.error('Groq Error:', error?.message ?? error)
    return NextResponse.json({ answer: `Error: ${error?.message ?? 'Unknown error'}` }, { status: 500 })
  }
}