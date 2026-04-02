'use client'

import { useAuth } from '@/hooks/useAuth'
import {
  Box,
  Flex,
  Container,
  Heading,
  Button,
  HStack,
  VStack,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton,
} from '@chakra-ui/react'
import { useState } from 'react'

export function NavBar() {
  const { isAuthenticated, session, signOut } = useAuth()
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <Box bg="primary.500" color="white" py={4} shadow="md">
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          {/* Logo */}
          <Heading
            as="h1"
            size={{ base: 'md', md: 'lg' }}
            fontWeight={700}
          >
            Curiokitty
          </Heading>

          {/* Desktop Navigation */}
          <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
            {isAuthenticated && (
              <>
                <Button
                  as="a"
                  href="/admin"
                  variant="ghost"
                  size="sm"
                  _hover={{ bg: 'primary.600' }}
                >
                  Dashboard
                </Button>
                <Button
                  variant="solid"
                  bg="accent.500"
                  color="white"
                  size="sm"
                  _hover={{ bg: 'accent.600' }}
                  onClick={signOut}
                >
                  Sign Out
                </Button>
              </>
            )}
            {!isAuthenticated && (
              <Button
                as="a"
                href="/login"
                variant="solid"
                bg="accent.500"
                size="sm"
                _hover={{ bg: 'accent.600' }}
              >
                Sign In
              </Button>
            )}
          </HStack>

          {/* Mobile Menu Button */}
          <IconButton
            aria-label="Open menu"
            icon={<Box>☰</Box>}
            display={{ base: 'block', md: 'none' }}
            bg="transparent"
            color="white"
            onClick={onOpen}
            _hover={{ bg: 'primary.600' }}
          />
        </Flex>
      </Container>

      {/* Mobile Navigation Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="primary.500">
          <DrawerCloseButton color="white" />
          <DrawerHeader color="white">Menu</DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="stretch">
              {isAuthenticated && (
                <>
                  <Button
                    as="a"
                    href="/admin"
                    w="100%"
                    variant="ghost"
                    color="white"
                    justifyContent="flex-start"
                    _hover={{ bg: 'primary.600' }}
                    onClick={onClose}
                  >
                    Dashboard
                  </Button>
                  <Button
                    w="100%"
                    bg="accent.500"
                    color="white"
                    _hover={{ bg: 'accent.600' }}
                    onClick={() => {
                      signOut()
                      onClose()
                    }}
                  >
                    Sign Out
                  </Button>
                </>
              )}
              {!isAuthenticated && (
                <Button
                  as="a"
                  href="/login"
                  w="100%"
                  bg="accent.500"
                  color="white"
                  _hover={{ bg: 'accent.600' }}
                  onClick={onClose}
                >
                  Sign In
                </Button>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  )
}
