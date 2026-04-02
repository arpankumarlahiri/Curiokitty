import { NextRequest, NextResponse } from 'next/server'
import { requireAuth, unauthorizedResponse, errorResponse } from '@/lib/auth-helpers'
import { generateSurveyQuestions } from '@/lib/ai-service'
import { prisma } from '@/lib/prisma'

// POST /api/surveys/generate - Generate survey with AI
export async function POST(request: NextRequest) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) return unauthorizedResponse()

    const body = await request.json()
    const { topic, numberOfQuestions = 5, surveyType = 'general', title, description } = body

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    // Generate survey with AI
    const surveyJson = await generateSurveyQuestions({
      topic,
      numberOfQuestions,
      surveyType,
    })

    // Create survey in database
    const survey = await prisma.survey.create({
      data: {
        title: title || `Survey: ${topic}`,
        description: description || null,
        surveyJson,
        userId: authResult.userId,
      },
    })

    return NextResponse.json(survey, { status: 201 })
  } catch (error) {
    console.error('POST /api/surveys/generate error:', error)
    return errorResponse('Failed to generate survey')
  }
}
