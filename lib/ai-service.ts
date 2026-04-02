import { generateObject } from 'ai'
import { z } from 'zod'

const SurveyQuestionSchema = z.object({
  type: z.enum(['text', 'choice', 'rating', 'matrix']),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  isRequired: z.boolean().default(true),
  choices: z.array(z.string()).optional(),
  ratingScale: z.number().optional(),
})

const SurveyJsonSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  pages: z.array(z.object({
    elements: z.array(SurveyQuestionSchema),
  })),
})

interface GenerateSurveyParams {
  topic: string
  numberOfQuestions: number
  surveyType: string
}

/**
 * Generate survey questions using Vercel AI SDK
 * Falls back to template if AI fails
 */
export async function generateSurveyQuestions(
  params: GenerateSurveyParams
): Promise<any> {
  const { topic, numberOfQuestions, surveyType } = params
  const model = 'openai/gpt-4-turbo'

  try {
    const prompt = `Generate a ${surveyType} survey about "${topic}" with exactly ${numberOfQuestions} questions.
    
Create engaging, clear questions suitable for the topic. Mix question types (text, choice, rating, matrix).
Return a valid SurveyJS JSON schema.`

    const result = await generateObject({
      model,
      schema: SurveyJsonSchema,
      prompt,
      temperature: 0.7,
    })

    if (result.object) {
      return result.object
    }

    // Fallback if generation succeeds but returns undefined
    return generateFallbackSurvey(topic, numberOfQuestions)
  } catch (error) {
    console.error('AI generation error:', error)
    // Return fallback survey on error
    return generateFallbackSurvey(topic, numberOfQuestions)
  }
}

/**
 * Fallback survey template for when AI generation fails
 */
function generateFallbackSurvey(topic: string, numberOfQuestions: number) {
  const questions = []
  
  for (let i = 1; i <= Math.min(numberOfQuestions, 5); i++) {
    questions.push({
      type: 'choice',
      name: `question_${i}`,
      title: `What is your opinion on aspect ${i} of ${topic}?`,
      isRequired: true,
      choices: ['Strongly Agree', 'Agree', 'Neutral', 'Disagree', 'Strongly Disagree'],
    })
  }

  if (numberOfQuestions > 5) {
    questions.push({
      type: 'text',
      name: 'additional_feedback',
      title: 'Please provide any additional feedback:',
      isRequired: false,
    })
  }

  return {
    title: `Survey about ${topic}`,
    description: `Help us learn more about ${topic}`,
    pages: [
      {
        elements: questions,
      },
    ],
  }
}

/**
 * Generate adaptive follow-up questions based on responses
 */
export async function generateFollowUpQuestions(
  previousResponses: Record<string, any>,
  topic: string
): Promise<any> {
  const model = 'openai/gpt-4-turbo'

  try {
    const responseSummary = Object.entries(previousResponses)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ')

    const prompt = `Based on these survey responses about "${topic}":
${responseSummary}

Generate 2-3 follow-up questions that dive deeper into their responses. Return SurveyJS format.`

    const result = await generateObject({
      model,
      schema: z.object({
        elements: z.array(SurveyQuestionSchema),
      }),
      prompt,
      temperature: 0.7,
    })

    if (result.object) {
      return {
        pages: [result.object],
      }
    }

    return generateFollowUpFallback()
  } catch (error) {
    console.error('Follow-up generation error:', error)
    return generateFollowUpFallback()
  }
}

function generateFollowUpFallback() {
  return {
    pages: [
      {
        elements: [
          {
            type: 'text',
            name: 'follow_up',
            title: 'Can you tell us more about your response?',
            isRequired: false,
          },
        ],
      },
    ],
  }
}
