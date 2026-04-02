import { NextRequest, NextResponse } from 'next/server'
import { 
  requireAuth, 
  requireSurveyOwnership,
  unauthorizedResponse,
  forbiddenResponse,
  errorResponse 
} from '@/lib/auth-helpers'
import { prisma } from '@/lib/prisma'

// GET /api/surveys/[id]/responses - Get all responses for a survey
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ownershipResult = await requireSurveyOwnership(id)
    
    if (ownershipResult.error) {
      return forbiddenResponse(ownershipResult.message)
    }

    const responses = await prisma.response.findMany({
      where: { surveyId: id },
      include: {
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(responses)
  } catch (error) {
    console.error('GET /api/surveys/[id]/responses error:', error)
    return errorResponse('Failed to fetch responses')
  }
}

// POST /api/surveys/[id]/responses - Submit a response
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const authResult = await requireAuth()
    
    if (authResult.error) return unauthorizedResponse()

    // Verify survey exists
    const survey = await prisma.survey.findUnique({
      where: { id },
    })

    if (!survey) {
      return NextResponse.json(
        { error: 'Survey not found' },
        { status: 404 }
      )
    }

    // Check if user already has a response for this survey
    const existingResponse = await prisma.response.findUnique({
      where: {
        userId_surveyId: {
          userId: authResult.userId,
          surveyId: id,
        },
      },
    })

    if (existingResponse) {
      return NextResponse.json(
        { error: 'You have already submitted a response to this survey' },
        { status: 409 }
      )
    }

    const body = await request.json()
    const { data } = body

    if (!data) {
      return NextResponse.json(
        { error: 'Response data is required' },
        { status: 400 }
      )
    }

    const response = await prisma.response.create({
      data: {
        data,
        userId: authResult.userId,
        surveyId: id,
      },
    })

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error('POST /api/surveys/[id]/responses error:', error)
    return errorResponse('Failed to submit response')
  }
}
