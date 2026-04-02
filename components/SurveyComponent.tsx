'use client'

import { useEffect, useRef } from 'react'
import { Box, Button, HStack } from '@chakra-ui/react'
import { Survey } from 'survey-core'
import { SurveyReactUI } from 'survey-react-ui'
import 'survey-core/defaultV2.min.css'

interface SurveyComponentProps {
  surveyJson: any
  onComplete: (result: any) => void
  isLoading?: boolean
}

export function SurveyComponent({
  surveyJson,
  onComplete,
  isLoading = false,
}: SurveyComponentProps) {
  const surveyRef = useRef<Survey | null>(null)

  useEffect(() => {
    // Create survey instance
    const survey = new Survey(surveyJson)
    
    // Handle survey complete
    survey.onComplete.add((result) => {
      onComplete(result)
    })

    // Customize UI
    survey.applyTheme({
      isPanelless: false,
    })

    surveyRef.current = survey
  }, [surveyJson, onComplete])

  if (!surveyRef.current) {
    return <Box>Loading survey...</Box>
  }

  return (
    <Box w="100%">
      <SurveyReactUI survey={surveyRef.current} />
    </Box>
  )
}
