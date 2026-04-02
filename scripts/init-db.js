#!/usr/bin/env node

/**
 * Database initialization script
 * This script sets up the Prisma database by running migrations
 * Run with: pnpm prisma migrate dev --name init
 */

const { execSync } = require('child_process')

try {
  console.log('Initializing database...')
  
  // Generate Prisma client
  console.log('Generating Prisma client...')
  execSync('npx prisma generate', { stdio: 'inherit' })
  
  // Run migrations
  console.log('Running database migrations...')
  execSync('npx prisma migrate dev --name init', { stdio: 'inherit' })
  
  console.log('Database initialized successfully!')
} catch (error) {
  console.error('Database initialization failed:', error.message)
  process.exit(1)
}
