import { extendTheme } from '@chakra-ui/react'

const colors = {
  // Japanese Watercolor palette
  primary: {
    50: '#f0f3f8',
    100: '#d9e2f0',
    200: '#b3c6e0',
    300: '#8da9d0',
    400: '#678dc0',
    500: '#5A6C8C', // Main primary color
    600: '#4a5673',
    700: '#3a405a',
    800: '#2a2a41',
    900: '#1a1a28',
  },
  accent: {
    50: '#fdf2f7',
    100: '#fce4ef',
    200: '#f8c9df',
    300: '#f4aecf',
    400: '#f0a5ca',
    500: '#E6A4B4', // Main accent color
    600: '#cc8a9e',
    700: '#b27088',
    800: '#985672',
    900: '#7e3c5c',
  },
  secondary: {
    50: '#f0f5f0',
    100: '#dce8dd',
    200: '#b8d2bb',
    300: '#94bc99',
    400: '#7fa68b',
    500: '#7A9E7E', // Main secondary color
    600: '#6a8a6d',
    700: '#5a765c',
    800: '#4a624b',
    900: '#3a4e3a',
  },
  background: '#F7F3EF',
  neutral: {
    50: '#f9f7f4',
    100: '#f2ede8',
    200: '#e5ddd4',
    300: '#d8cdc0',
    400: '#cbbeac',
    500: '#9a8f86',
    600: '#7a6f66',
    700: '#5a4f46',
    800: '#3a2f26',
    900: '#1a0f06',
  },
}

const theme = extendTheme({
  colors,
  styles: {
    global: {
      body: {
        bg: 'background',
        color: 'gray.900',
        fontFamily: "'Inter', sans-serif",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 600,
        borderRadius: 'md',
        minHeight: '44px', // Mobile touch target
      },
      variants: {
        solid: {
          bg: 'primary.500',
          color: 'white',
          _hover: {
            bg: 'primary.600',
          },
          _active: {
            bg: 'primary.700',
          },
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          minHeight: '44px', // Mobile touch target
          fontSize: 'md',
        },
      },
    },
  },
  breakpoints: {
    sm: '320px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
})

export default theme
