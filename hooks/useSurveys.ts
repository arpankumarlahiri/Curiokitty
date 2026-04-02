'use client'

import { useState, useEffect, useCallback } from 'react'
import { useQuery, useQueryClient } from 'react-query'
import { useAuth } from './useAuth'

interface Survey {
  id: string
  title: string
  description?: string
  published: boolean
  createdAt: string
  _count: { responses: number }
}

async function fetchSurveys(): Promise<Survey[]> {
  const response = await fetch('/api/surveys')
  if (!response.ok) {
    throw new Error('Failed to fetch surveys')
  }
  return response.json()
}

export function useSurveys() {
  const { isAuthenticated } = useAuth()
  const queryClient = useQueryClient()
  
  const {
    data: surveys = [],
    isLoading,
    error,
    refetch,
  } = useQuery(['surveys'], fetchSurveys, {
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 10, // 10 minutes
  })

  const updateSurvey = useCallback(
    (surveyId: string, updates: Partial<Survey>) => {
      queryClient.setQueryData(['surveys'], (old: Survey[] | undefined) => {
        if (!old) return [{ ...updates, id: surveyId }]
        return old.map((s) => (s.id === surveyId ? { ...s, ...updates } : s))
      })
    },
    [queryClient]
  )

  const deleteSurvey = useCallback(
    (surveyId: string) => {
      queryClient.setQueryData(['surveys'], (old: Survey[] | undefined) => {
        if (!old) return []
        return old.filter((s) => s.id !== surveyId)
      })
    },
    [queryClient]
  )

  return {
    surveys,
    isLoading,
    error,
    refetch,
    updateSurvey,
    deleteSurvey,
  }
}
