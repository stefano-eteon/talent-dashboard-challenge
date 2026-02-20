import React from 'react';
import { Button } from './ui/Button';
import type { MatchStatus } from '../types';

type SortOption = 'compatibility-high' | 'compatibility-low' | 'date-newest' | 'date-oldest';

interface FilterBarProps {
  selectedStatus: MatchStatus | 'all';
  onStatusChange: (status: MatchStatus | 'all') => void;
  selectedSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalMatches: number;
  filteredCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedStatus,
  onStatusChange,
  selectedSort,
  onSortChange,
  totalMatches,
  filteredCount,
}) => {
  const statuses: Array<MatchStatus | 'all'> = ['all', 'new', 'reviewed', 'contacted'];

  const sortOptions: Array<{ value: SortOption; label: string }> = [
    { value: 'compatibility-high', label: 'Compatibility (High → Low)' },
    { value: 'compatibility-low', label: 'Compatibility (Low → High)' },
    { value: 'date-newest', label: 'Date (Newest)' },
    { value: 'date-oldest', label: 'Date (Oldest)' },
  ];

  const getButtonLabel = (status: MatchStatus | 'all'): string => {
    if (status === 'all') return 'All';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="space-y-4">
      {/* Status Filter Buttons */}
      <div>
        <p className="text-sm font-medium text-slate-700 mb-2">Status</p>
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={selectedStatus === status ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => onStatusChange(status)}
            >
              {getButtonLabel(status)}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort Dropdown */}
      <div>
        <p className="text-sm font-medium text-slate-700 mb-2">Sort By</p>
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results Counter */}
      <div className="text-sm text-slate-600 border-t pt-4">
        Showing <span className="font-semibold">{filteredCount}</span> of{' '}
        <span className="font-semibold">{totalMatches}</span> matches
      </div>
    </div>
  );
};
