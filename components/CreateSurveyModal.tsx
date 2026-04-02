'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react'
import { useForm } from 'react-hook-form'

interface CreateSurveyModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

interface FormData {
  topic: string
  description: string
  numberOfQuestions: string
  surveyType: string
}

export function CreateSurveyModal({
  isOpen,
  onClose,
  onSuccess,
}: CreateSurveyModalProps) {
  const router = useRouter()
  const toast = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      numberOfQuestions: '5',
      surveyType: 'general',
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/surveys/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: data.topic,
          numberOfQuestions: parseInt(data.numberOfQuestions),
          surveyType: data.surveyType,
          title: `Survey: ${data.topic}`,
          description: data.description || null,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create survey')
      }

      const survey = await response.json()
      reset()
      onSuccess()
      router.push(`/survey/${survey.id}/edit`)
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create survey',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={{ base: 'full', md: 'lg' }}>
      <ModalOverlay />
      <ModalContent mx={4}>
        <ModalHeader color="primary.500">Create New Survey</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} as="form">
            <FormControl isRequired>
              <FormLabel fontSize="sm">Survey Topic</FormLabel>
              <Input
                {...register('topic', { required: true })}
                placeholder="e.g., Customer Satisfaction, Product Feedback"
                size="md"
                minH="44px"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Description</FormLabel>
              <Textarea
                {...register('description')}
                placeholder="Optional description for your survey"
                rows={3}
                minH="80px"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontSize="sm">Number of Questions</FormLabel>
              <Input
                {...register('numberOfQuestions', { required: true })}
                type="number"
                min="1"
                max="20"
                size="md"
                minH="44px"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontSize="sm">Survey Type</FormLabel>
              <select
                {...register('surveyType', { required: true })}
                style={{
                  width: '100%',
                  padding: '10px',
                  minHeight: '44px',
                  borderRadius: '0.375rem',
                  borderColor: '#cbd5e0',
                  borderWidth: '1px',
                }}
              >
                <option value="general">General</option>
                <option value="customer-satisfaction">Customer Satisfaction</option>
                <option value="product-feedback">Product Feedback</option>
                <option value="market-research">Market Research</option>
                <option value="employee-engagement">Employee Engagement</option>
              </select>
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            bg="primary.500"
            color="white"
            _hover={{ bg: 'primary.600' }}
            onClick={handleSubmit(onSubmit)}
            isLoading={isLoading}
            minH="44px"
          >
            Create Survey
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
