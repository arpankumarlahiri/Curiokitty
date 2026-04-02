'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import {
  Container,
  VStack,
  Heading,
  Button,
  Box,
  useToast,
  Spinner,
  Flex,
  Text,
  Alert,
  AlertIcon,
  AlertTitle,
} from '@chakra-ui/react'
import { NavBar } from '@/components/NavBar'
import { Survey } from 'survey-core'
import { SurveyComponent } from '@/components/SurveyComponent'

interface SurveyData {
  id: string
  title: string
  description?: string
  published: boolean
  surveyJson: any
  user: { name: string; email: string }
  _count: { responses: number }
}

export default function SurveyPage() {
  const router = useRouter()
  const params = useParams()
  const { isAuthenticated, isLoading: authLoading, userId } = useAuth()
  const toast = useToast()
  
  const [survey, setSurvey] = useState<SurveyData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasResponded, setHasResponded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const surveyId = params.id as string

  useEffect(() => {
    if (authLoading) return

    const fetchSurvey = async () => {
      try {
        const response = await fetch(`/api/surveys/${surveyId}`)
        
        if (response.status === 404) {
          setError('Survey not found')
          return
        }

        if (!response.ok) {
          throw new Error('Failed to fetch survey')
        }

        const data = await response.json()
        
        // Check if survey is published or user is owner
        if (!data.published && isAuthenticated && data.userId !== userId) {
          setError('You do not have permission to view this survey')
          return
        }

        setSurvey(data)
      } catch (err) {
        setError('Failed to load survey')
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSurvey()
  }, [surveyId, authLoading, isAuthenticated, userId])

  const handleSurveyComplete = async (result: any) => {
    if (!isAuthenticated || !userId) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to submit a response',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
      router.push('/login')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/surveys/${surveyId}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: result.data,
        }),
      })

      if (response.status === 409) {
        setHasResponded(true)
        toast({
          title: 'Already Responded',
          description: 'You have already submitted a response to this survey',
          status: 'info',
          duration: 3000,
          isClosable: true,
        })
        return
      }

      if (!response.ok) {
        throw new Error('Failed to submit response')
      }

      toast({
        title: 'Success',
        description: 'Your response has been recorded',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })
      
      setHasResponded(true)
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit response',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <Box minH="100vh" bg="background">
        <NavBar />
        <Container maxW="container.xl" py={12}>
          <Flex justify="center" align="center" minH="400px">
            <Spinner size="lg" color="primary.500" />
          </Flex>
        </Container>
      </Box>
    )
  }

  if (error) {
    return (
      <Box minH="100vh" bg="background">
        <NavBar />
        <Container maxW="container.md" py={12} px={4}>
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            <VStack align="flex-start" spacing={2}>
              <AlertTitle>{error}</AlertTitle>
              <Button
                size="sm"
                onClick={() => router.push('/')}
              >
                Return to Home
              </Button>
            </VStack>
          </Alert>
        </Container>
      </Box>
    )
  }

  if (!survey) {
    return (
      <Box minH="100vh" bg="background">
        <NavBar />
        <Container maxW="container.xl" py={12}>
          <Text>Survey not found</Text>
        </Container>
      </Box>
    )
  }

  return (
    <Box minH="100vh" bg="background">
      <NavBar />

      <Container maxW="container.md" py={8} px={4}>
        <VStack spacing={8} align="stretch">
          <VStack align="flex-start" spacing={2}>
            <Heading size={{ base: 'lg', md: 'xl' }} color="primary.500">
              {survey.title}
            </Heading>
            {survey.description && (
              <Text color="gray.600">{survey.description}</Text>
            )}
            <Text fontSize="sm" color="gray.500">
              By {survey.user.name} • {survey._count.responses} responses
            </Text>
          </VStack>

          {hasResponded && (
            <Alert status="success" borderRadius="lg">
              <AlertIcon />
              <VStack align="flex-start" spacing={2}>
                <AlertTitle>Thank you for your response!</AlertTitle>
                <Text fontSize="sm">
                  Your feedback has been recorded successfully.
                </Text>
              </VStack>
            </Alert>
          )}

          {!hasResponded && (
            <Box bg="white" p={{ base: 4, md: 8 }} borderRadius="lg" shadow="sm">
              <SurveyComponent
                surveyJson={survey.surveyJson}
                onComplete={handleSurveyComplete}
                isLoading={isSubmitting}
              />
            </Box>
          )}

          <Button
            w="100%"
            size="md"
            variant="outline"
            onClick={() => router.push('/')}
          >
            Return Home
          </Button>
        </VStack>
      </Container>
    </Box>
  )
}
