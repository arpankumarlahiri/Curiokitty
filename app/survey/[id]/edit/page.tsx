'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import {
  Container,
  VStack,
  HStack,
  Heading,
  Button,
  Box,
  Input,
  Textarea,
  FormControl,
  FormLabel,
  Switch,
  useToast,
  Spinner,
  Flex,
  Text,
  Card,
  CardBody,
} from '@chakra-ui/react'
import { NavBar } from '@/components/NavBar'

interface SurveyData {
  id: string
  title: string
  description?: string
  published: boolean
  surveyJson: any
  userId: string
  _count: { responses: number }
}

export default function SurveyEditorPage() {
  const router = useRouter()
  const params = useParams()
  const { isAuthenticated, isLoading: authLoading, userId } = useAuth()
  const toast = useToast()
  
  const [survey, setSurvey] = useState<SurveyData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [published, setPublished] = useState(false)

  const surveyId = params.id as string

  useEffect(() => {
    if (authLoading) return

    const fetchSurvey = async () => {
      try {
        const response = await fetch(`/api/surveys/${surveyId}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch survey')
        }

        const data = await response.json()
        
        // Check ownership
        if (data.userId !== userId) {
          router.push('/admin')
          toast({
            title: 'Unauthorized',
            description: 'You do not have permission to edit this survey',
            status: 'error',
            duration: 3000,
            isClosable: true,
          })
          return
        }

        setSurvey(data)
        setTitle(data.title)
        setDescription(data.description || '')
        setPublished(data.published)
      } catch (err) {
        toast({
          title: 'Error',
          description: 'Failed to load survey',
          status: 'error',
          duration: 3000,
          isClosable: true,
        })
        router.push('/admin')
      } finally {
        setIsLoading(false)
      }
    }

    fetchSurvey()
  }, [surveyId, authLoading, userId, router, toast])

  const handleSave = async () => {
    if (!survey) return

    setIsSaving(true)
    try {
      const response = await fetch(`/api/surveys/${surveyId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description: description || null,
          published,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save survey')
      }

      toast({
        title: 'Saved',
        description: 'Survey settings updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save survey',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    } finally {
      setIsSaving(false)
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
          <HStack justify="space-between" align="center">
            <Heading size={{ base: 'lg', md: 'xl' }} color="primary.500">
              Edit Survey
            </Heading>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => router.push('/admin')}
            >
              Back
            </Button>
          </HStack>

          <Card>
            <CardBody>
              <VStack spacing={6} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Survey Title</FormLabel>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    minH="44px"
                    placeholder="Enter survey title"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Description</FormLabel>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    minH="100px"
                    placeholder="Enter survey description"
                  />
                </FormControl>

                <FormControl display="flex" alignItems="center">
                  <FormLabel mb={0}>Publish Survey</FormLabel>
                  <Switch
                    isChecked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    ml={4}
                  />
                </FormControl>

                <Box bg="gray.50" p={4} borderRadius="md">
                  <Text fontSize="sm" color="gray.600" mb={2}>
                    Total Responses: {survey._count.responses}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {published
                      ? 'This survey is published and can receive responses.'
                      : 'This survey is in draft mode. Publish it to allow responses.'}
                  </Text>
                </Box>

                <HStack spacing={4} justify="flex-end">
                  <Button
                    variant="ghost"
                    onClick={() => router.push('/admin')}
                  >
                    Cancel
                  </Button>
                  <Button
                    bg="primary.500"
                    color="white"
                    _hover={{ bg: 'primary.600' }}
                    onClick={handleSave}
                    isLoading={isSaving}
                    minH="44px"
                  >
                    Save Changes
                  </Button>
                </HStack>
              </VStack>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <VStack align="flex-start" spacing={3}>
                <Heading as="h3" size="sm">
                  Survey Preview
                </Heading>
                <Box
                  w="100%"
                  p={4}
                  bg="gray.50"
                  borderRadius="md"
                  maxH="400px"
                  overflowY="auto"
                >
                  <pre style={{ fontSize: '12px', whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(survey.surveyJson, null, 2)}
                  </pre>
                </Box>
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  )
}
