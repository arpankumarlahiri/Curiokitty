'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Card,
  CardBody,
  CardFooter,
  Heading,
  Text,
  Button,
  HStack,
  VStack,
  Badge,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
} from '@chakra-ui/react'
import { useRef } from 'react'

interface SurveyCardProps {
  survey: {
    id: string
    title: string
    description?: string
    published: boolean
    createdAt: string
    _count: { responses: number }
  }
  onUpdate: () => void
}

export function SurveyCard({ survey, onUpdate }: SurveyCardProps) {
  const router = useRouter()
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const cancelRef = useRef(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleEdit = () => {
    router.push(`/survey/${survey.id}/edit`)
  }

  const handleView = () => {
    router.push(`/survey/${survey.id}`)
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`/api/surveys/${survey.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: 'Survey deleted',
          description: 'Your survey has been deleted',
          status: 'success',
          duration: 3000,
          isClosable: true,
        })
        onUpdate()
      } else {
        throw new Error('Failed to delete')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete survey',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    } finally {
      setIsDeleting(false)
      onClose()
    }
  }

  return (
    <>
      <Card h="100%" shadow="sm" borderRadius="lg" _hover={{ shadow: 'md' }}>
        <CardBody>
          <VStack align="flex-start" spacing={3}>
            <Heading
              as="h3"
              size="md"
              noOfLines={2}
              color="primary.500"
            >
              {survey.title}
            </Heading>

            {survey.description && (
              <Text
                fontSize="sm"
                color="gray.600"
                noOfLines={2}
              >
                {survey.description}
              </Text>
            )}

            <HStack spacing={2}>
              {survey.published && (
                <Badge colorScheme="green" variant="solid">
                  Published
                </Badge>
              )}
              {!survey.published && (
                <Badge colorScheme="gray" variant="solid">
                  Draft
                </Badge>
              )}
            </HStack>

            <VStack w="100%" align="flex-start" spacing={1}>
              <Text fontSize="xs" color="gray.500">
                Responses: {survey._count.responses}
              </Text>
              <Text fontSize="xs" color="gray.500">
                Created: {new Date(survey.createdAt).toLocaleDateString()}
              </Text>
            </VStack>
          </VStack>
        </CardBody>

        <CardFooter>
          <HStack spacing={2} w="100%">
            <Button
              flex={1}
              size="sm"
              bg="primary.500"
              color="white"
              h="40px"
              _hover={{ bg: 'primary.600' }}
              onClick={handleEdit}
            >
              Edit
            </Button>
            <Button
              flex={1}
              size="sm"
              variant="outline"
              borderColor="secondary.500"
              color="secondary.500"
              h="40px"
              _hover={{ bg: 'gray.50' }}
              onClick={handleView}
            >
              Preview
            </Button>
            <Button
              size="sm"
              variant="ghost"
              color="red.500"
              h="40px"
              onClick={onOpen}
              _hover={{ bg: 'red.50' }}
            >
              Delete
            </Button>
          </HStack>
        </CardFooter>
      </Card>

      {/* Delete Confirmation */}
      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Survey
            </AlertDialogHeader>
            <AlertDialogBody>
              Are you sure you want to delete this survey? This action cannot be undone.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDelete}
                ml={3}
                isLoading={isDeleting}
              >
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  )
}
