import { NextRequest, NextResponse } from 'next/server'
import { requireAuth, unauthorizedResponse, errorResponse } from '@/lib/auth-helpers'
import { prisma } from '@/lib/prisma'

// GET /api/surveys - List all surveys for authenticated user
export async function GET(request: NextRequest) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) return unauthorizedResponse()

    const surveys = await prisma.survey.findMany({
      where: { userId: authResult.userId },
      select: {
        id: true,
        title: true,
        description: true,
        published: true,
        createdAt: true,
        _count: { select: { responses: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(surveys)
  } catch (error) {
    console.error('GET /api/surveys error:', error)
    return errorResponse('Failed to fetch surveys')
  }
}

// POST /api/surveys - Create a new survey
export async function POST(request: NextRequest) {
  try {
    const authResult = await requireAuth()
    if (authResult.error) return unauthorizedResponse()

    const body = await request.json()
    const { title, description, surveyJson } = body

    if (!title || !surveyJson) {
      return NextResponse.json(
        { error: 'Title and surveyJson are required' },
        { status: 400 }
      )
    }

    const survey = await prisma.survey.create({
      data: {
        title,
        description: description || null,
        surveyJson,
        userId: authResult.userId,
      },
    })

    return NextResponse.json(survey, { status: 201 })
  } catch (error) {
    console.error('POST /api/surveys error:', error)
    return errorResponse('Failed to create survey')
  }
}
