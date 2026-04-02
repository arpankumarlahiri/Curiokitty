'use client'

import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import {
  Container,
  VStack,
  Heading,
  Text,
  Button,
  Box,
  HStack,
  Flex,
} from '@chakra-ui/react'
import { NavBar } from '@/components/NavBar'

export default function Home() {
  const router = useRouter()
  const { data: session } = useSession()

  return (
    <Box minH="100vh" bg="background">
      <NavBar />

      {/* Hero Section */}
      <Container maxW="container.lg" py={{ base: 12, md: 20 }} px={4}>
        <VStack spacing={8} align="center" textAlign="center">
          <VStack spacing={4}>
            <Heading
              as="h1"
              size={{ base: 'xl', md: '2xl' }}
              color="primary.500"
              fontWeight={800}
            >
              Adaptive Surveys Powered by AI
            </Heading>
            <Text
              fontSize={{ base: 'md', md: 'lg' }}
              color="gray.600"
              maxW="600px"
            >
              Create intelligent surveys that learn from responses and adapt in real-time. 
              Curiokitty uses AI to generate insightful questions tailored to your needs.
            </Text>
          </VStack>

          {/* CTA Buttons */}
          <HStack spacing={4} pt={4} flexDirection={{ base: 'column', sm: 'row' }}>
            {session ? (
              <>
                <Button
                  size={{ base: 'md', md: 'lg' }}
                  h="44px"
                  px={8}
                  bg="primary.500"
                  color="white"
                  _hover={{ bg: 'primary.600' }}
                  onClick={() => router.push('/admin')}
                  w={{ base: '100%', sm: 'auto' }}
                >
                  Go to Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button
                  size={{ base: 'md', md: 'lg' }}
                  h="44px"
                  px={8}
                  bg="primary.500"
                  color="white"
                  _hover={{ bg: 'primary.600' }}
                  onClick={() => router.push('/login')}
                  w={{ base: '100%', sm: 'auto' }}
                >
                  Get Started
                </Button>
                <Button
                  size={{ base: 'md', md: 'lg' }}
                  h="44px"
                  px={8}
                  variant="outline"
                  borderColor="primary.500"
                  color="primary.500"
                  _hover={{ bg: 'gray.50' }}
                  onClick={() => {
                    const element = document.getElementById('features')
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  w={{ base: '100%', sm: 'auto' }}
                >
                  Learn More
                </Button>
              </>
            )}
          </HStack>
        </VStack>
      </Container>

      {/* Features Section */}
      <Box bg="white" py={{ base: 12, md: 16 }} id="features">
        <Container maxW="container.lg" px={4}>
          <VStack spacing={12}>
            <VStack spacing={2} textAlign="center">
              <Heading as="h2" size={{ base: 'lg', md: 'xl' }} color="primary.500">
                Why Curiokitty?
              </Heading>
              <Text color="gray.600">
                Built for modern survey creation
              </Text>
            </VStack>

            {/* Features Grid */}
            <Flex
              gap={6}
              flexDirection={{ base: 'column', md: 'row' }}
              w="100%"
            >
              <Box
                flex={1}
                p={6}
                bg="gray.50"
                borderRadius="lg"
                borderLeft="4px"
                borderColor="primary.500"
              >
                <Heading as="h3" size="sm" mb={2} color="primary.500">
                  AI-Powered
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  Automatically generate thoughtful questions with AI
                </Text>
              </Box>

              <Box
                flex={1}
                p={6}
                bg="gray.50"
                borderRadius="lg"
                borderLeft="4px"
                borderColor="accent.500"
              >
                <Heading as="h3" size="sm" mb={2} color="accent.500">
                  Adaptive
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  Questions evolve based on user responses
                </Text>
              </Box>

              <Box
                flex={1}
                p={6}
                bg="gray.50"
                borderRadius="lg"
                borderLeft="4px"
                borderColor="secondary.500"
              >
                <Heading as="h3" size="sm" mb={2} color="secondary.500">
                  Mobile-First
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  Beautiful experience on all devices
                </Text>
              </Box>
            </Flex>
          </VStack>
        </Container>
      </Box>

      {/* Footer */}
      <Box bg="gray.900" color="white" py={8}>
        <Container maxW="container.lg" textAlign="center" px={4}>
          <Text fontSize="sm">
            © 2026 Curiokitty. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  )
}
