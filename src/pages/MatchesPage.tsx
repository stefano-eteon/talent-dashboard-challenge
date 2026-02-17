import { useMatches } from '../hooks/useMatches'

export default function MatchesPage() {
  const { matches, isLoading: _isLoading, error: _error } = useMatches()

  // TODO: Implement the matches dashboard
  // Check README.md for requirements

  return (
    <div>
      <p>Implement the matches dashboard here.</p>
      <p>You have {matches.length} matches to display.</p>
    </div>
  )
}
