import { NextRequest, NextResponse } from 'next/server'
import { 
  requireAuth, 
  requireSurveyOwnership, 
  unauthorizedResponse, 
  forbiddenResponse,
  errorResponse 
} from '@/lib/auth-helpers'
import { prisma } from '@/lib/prisma'

// GET /api/surveys/[id] - Get a specific survey
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const survey = await prisma.survey.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        _count: { select: { responses: true } },
      },
    })

    if (!survey) {
      return NextResponse.json(
        { error: 'Survey not found' },
        { status: 404 }
      )
    }

    // If survey is not published, only owner can view
    if (!survey.published) {
      const authResult = await requireAuth()
      if (authResult.error || authResult.userId !== survey.userId) {
        return forbiddenResponse()
      }
    }

    return NextResponse.json(survey)
  } catch (error) {
    console.error('GET /api/surveys/[id] error:', error)
    return errorResponse('Failed to fetch survey')
  }
}

// PUT /api/surveys/[id] - Update a survey
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ownershipResult = await requireSurveyOwnership(id)
    
    if (ownershipResult.error) {
      return forbiddenResponse(ownershipResult.message)
    }

    const body = await request.json()
    const { title, description, surveyJson, published } = body

    const survey = await prisma.survey.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(surveyJson && { surveyJson }),
        ...(published !== undefined && { published }),
      },
    })

    return NextResponse.json(survey)
  } catch (error) {
    console.error('PUT /api/surveys/[id] error:', error)
    return errorResponse('Failed to update survey')
  }
}

// DELETE /api/surveys/[id] - Delete a survey
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ownershipResult = await requireSurveyOwnership(id)
    
    if (ownershipResult.error) {
      return forbiddenResponse(ownershipResult.message)
    }

    await prisma.survey.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Survey deleted' })
  } catch (error) {
    console.error('DELETE /api/surveys/[id] error:', error)
    return errorResponse('Failed to delete survey')
  }
}
