'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import {
  Container,
  Flex,
  Box,
  VStack,
  Heading,
  Text,
  Button,
  useColorMode,
} from '@chakra-ui/react'
import { signIn } from 'next-auth/react'

export default function LoginPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const { colorMode } = useColorMode()

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/admin')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <Container maxW="container.sm" h="100vh" centerContent>
        <Flex align="center" justify="center" h="100%">
          <Text>Loading...</Text>
        </Flex>
      </Container>
    )
  }

  return (
    <Container maxW="container.sm" h="100vh" centerContent py={8} px={4}>
      <VStack
        spacing={8}
        align="center"
        justify="center"
        h="100%"
        w="100%"
      >
        {/* Header */}
        <VStack spacing={2} textAlign="center">
          <Heading
            as="h1"
            size={{ base: 'lg', md: 'xl' }}
            color="primary.500"
          >
            Curiokitty
          </Heading>
          <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.600">
            AI-driven adaptive surveys that learn and improve
          </Text>
        </VStack>

        {/* Login Card */}
        <Box
          w="100%"
          maxW="400px"
          p={{ base: 6, md: 8 }}
          borderRadius="lg"
          bg="white"
          shadow="md"
        >
          <VStack spacing={6} align="stretch">
            <VStack spacing={2}>
              <Heading as="h2" size="md" textAlign="center">
                Sign In
              </Heading>
              <Text fontSize="sm" color="gray.600" textAlign="center">
                Create surveys powered by AI
              </Text>
            </VStack>

            {/* Google Sign In Button */}
            <Button
              w="100%"
              h="44px"
              bg="primary.500"
              color="white"
              fontSize={{ base: 'sm', md: 'md' }}
              _hover={{ bg: 'primary.600' }}
              _active={{ bg: 'primary.700' }}
              onClick={() => signIn('google')}
            >
              Sign in with Google
            </Button>

            <Text fontSize="xs" color="gray.500" textAlign="center">
              You agree to our Terms of Service and Privacy Policy
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Container>
  )
}
