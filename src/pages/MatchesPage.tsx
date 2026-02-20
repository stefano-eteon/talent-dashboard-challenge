import React, { useState, useMemo } from 'react';
import { useMatches } from '../hooks/useMatches';
import type { MatchStatus } from '../types';
import { MatchCard } from '../components/MatchCard';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { MatchDetailPanel } from '../components/MatchDetailPanel';

export default function MatchesPage() {
  const { matches, isLoading, error } = useMatches();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<MatchStatus | 'all'>('all');
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'compatibility-high' | 'compatibility-low' | 'date-newest' | 'date-oldest'>('compatibility-high');

  // Filter and search logic
  const filteredMatches = useMemo(() => {
    let result = matches.filter((match) => {
      // Status filter
      if (selectedStatus !== 'all' && match.status !== selectedStatus) {
        return false;
      }

      // Search filter (case-insensitive)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesCandidate = match.candidate.name.toLowerCase().includes(query);
        const matchesCompany = match.company.name.toLowerCase().includes(query);
        const matchesSkill = match.candidate.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

        if (!matchesCandidate && !matchesCompany && !matchesSkill) {
          return false;
        }
      }

      return true;
    });

    // Sort matches
    result.sort((a, b) => {
      switch (sortBy) {
        case 'compatibility-high':
          return b.compatibility.overall - a.compatibility.overall;
        case 'compatibility-low':
          return a.compatibility.overall - b.compatibility.overall;
        case 'date-newest':
          return new Date(b.matchedAt).getTime() - new Date(a.matchedAt).getTime();
        case 'date-oldest':
          return new Date(a.matchedAt).getTime() - new Date(b.matchedAt).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [matches, searchQuery, selectedStatus, sortBy]);

  // Loading state
  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Matches</h1>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin mb-4">
              <div className="h-8 w-8 border-4 border-slate-300 border-t-blue-600 rounded-full"></div>
            </div>
            <p className="text-slate-600">Loading matches...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">Matches</h1>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">Error loading matches: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Matches</h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          Browse and manage candidate-company matches
        </p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterBar
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          selectedSort={sortBy}
          onSortChange={setSortBy}
          totalMatches={matches.length}
          filteredCount={filteredMatches.length}
        />
      </div>

      {/* Empty State */}
      {filteredMatches.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-slate-600 text-lg">
              {matches.length === 0
                ? 'No matches available yet.'
                : 'No matches found. Try adjusting your filters or search query.'}
            </p>
          </div>
        </div>
      ) : (
        /* Match Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              onClick={() => setSelectedMatchId(match.id)}
            />
          ))}
        </div>
      )}

      {/* Detail Panel */}
      {selectedMatchId && (
        <MatchDetailPanel
          match={matches.find((m) => m.id === selectedMatchId)!}
          onClose={() => setSelectedMatchId(null)}
        />
      )}
    </div>
  );
}
