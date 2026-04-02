'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useSurveys } from '@/hooks/useSurveys'
import {
  Container,
  VStack,
  Heading,
  Button,
  Box,
  HStack,
  SimpleGrid,
  Card,
  CardBody,
  Text,
  useDisclosure,
  useToast,
  Spinner,
  Flex,
} from '@chakra-ui/react'
import { NavBar } from '@/components/NavBar'
import { CreateSurveyModal } from '@/components/CreateSurveyModal'
import { SurveyCard } from '@/components/SurveyCard'

export default function AdminDashboard() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const { surveys, isLoading: surveysLoading, refetch } = useSurveys()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const toast = useToast()

  if (authLoading) {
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

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  return (
    <Box minH="100vh" bg="background">
      <NavBar />

      <Container maxW="container.xl" py={8} px={4}>
        <VStack spacing={8} align="stretch">
          {/* Header */}
          <Flex
            justify="space-between"
            align={{ base: 'stretch', md: 'center' }}
            flexDirection={{ base: 'column', md: 'row' }}
            gap={4}
          >
            <VStack align="flex-start" spacing={2}>
              <Heading size={{ base: 'lg', md: 'xl' }} color="primary.500">
                My Surveys
              </Heading>
              <Text color="gray.600">
                Create and manage your AI-powered surveys
              </Text>
            </VStack>
            <Button
              bg="primary.500"
              color="white"
              size={{ base: 'md', md: 'lg' }}
              h="44px"
              _hover={{ bg: 'primary.600' }}
              onClick={onOpen}
              w={{ base: '100%', md: 'auto' }}
            >
              Create Survey
            </Button>
          </Flex>

          {/* Surveys List */}
          {surveysLoading ? (
            <Flex justify="center" py={12}>
              <Spinner size="lg" color="primary.500" />
            </Flex>
          ) : surveys && surveys.length > 0 ? (
            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 3 }}
              spacing={6}
            >
              {surveys.map((survey: any) => (
                <SurveyCard
                  key={survey.id}
                  survey={survey}
                  onUpdate={refetch}
                />
              ))}
            </SimpleGrid>
          ) : (
            <Card>
              <CardBody textAlign="center" py={12}>
                <VStack spacing={4}>
                  <Heading as="h3" size="md" color="gray.600">
                    No surveys yet
                  </Heading>
                  <Text color="gray.500">
                    Create your first survey to get started
                  </Text>
                  <Button
                    bg="primary.500"
                    color="white"
                    _hover={{ bg: 'primary.600' }}
                    onClick={onOpen}
                  >
                    Create Your First Survey
                  </Button>
                </VStack>
              </CardBody>
            </Card>
          )}
        </VStack>
      </Container>

      {/* Create Survey Modal */}
      <CreateSurveyModal
        isOpen={isOpen}
        onClose={onClose}
        onSuccess={() => {
          refetch()
          onClose()
          toast({
            title: 'Survey created',
            description: 'Your survey has been created successfully',
            status: 'success',
            duration: 3000,
            isClosable: true,
          })
        }}
      />
    </Box>
  )
}
