import { auth } from '@/auth'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function requireAuth() {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: true, message: 'Unauthorized' }
  }
  return { error: false, userId: session.user.id, session }
}

export async function requireSurveyOwnership(surveyId: string) {
  const authResult = await requireAuth()
  if (authResult.error) return authResult

  const survey = await prisma.survey.findUnique({
    where: { id: surveyId },
    select: { userId: true },
  })

  if (!survey || survey.userId !== authResult.userId) {
    return { error: true, message: 'Forbidden', status: 403 }
  }

  return { error: false, userId: authResult.userId, survey }
}

export function unauthorizedResponse(message: string = 'Unauthorized') {
  return NextResponse.json({ error: message }, { status: 401 })
}

export function forbiddenResponse(message: string = 'Forbidden') {
  return NextResponse.json({ error: message }, { status: 403 })
}

export function errorResponse(message: string, status: number = 500) {
  return NextResponse.json({ error: message }, { status })
}
