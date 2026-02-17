import { useState, useEffect } from 'react'
import type { Match } from '../types'
import matchesData from '../data/matches.json'

interface UseMatchesReturn {
  matches: Match[]
  isLoading: boolean
  error: string | null
}

export function useMatches(): UseMatchesReturn {
  const [matches, setMatches] = useState<Match[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setMatches(matchesData as Match[])
      } catch {
        setError('Failed to load matches')
      } finally {
        setIsLoading(false)
      }
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return { matches, isLoading, error }
}
