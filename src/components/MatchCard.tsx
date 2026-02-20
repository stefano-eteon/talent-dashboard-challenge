import React from 'react';
import type { Match } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { ProgressBar } from './ui/ProgressBar';
import { getScoreColor, formatDate } from '../lib/utils';

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, onClick }) => {
  const scoreColor = getScoreColor(match.compatibility.overall);
  const visibleSkills = match.candidate.skills.slice(0, 3);
  const hiddenSkillsCount = match.candidate.skills.length - 3;

  const statusVariants: Record<string, 'default' | 'success' | 'warning' | 'destructive'> = {
    new: 'default',
    reviewed: 'warning',
    contacted: 'success',
  };

  return (
    <Card
      onClick={onClick}
      className={onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}
    >
      <div className="p-3 sm:p-4 space-y-4">
        {/* Header: Candidate & Company */}
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900 truncate">
                {match.candidate.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 truncate">
                {match.candidate.currentRole}
              </p>
            </div>
            <Badge variant={statusVariants[match.status]} className="whitespace-nowrap text-xs sm:text-sm">
              {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Company */}
        <div className="border-t pt-4">
          <p className="font-medium text-slate-900 truncate">{match.company.name}</p>
          <p className="text-xs sm:text-sm text-slate-600">{match.company.sector}</p>
        </div>

        {/* Compatibility Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-slate-700">
              Compatibility
            </span>
            <span className="text-lg font-bold text-slate-900">
              {match.compatibility.overall}%
            </span>
          </div>
          <ProgressBar
            value={match.compatibility.overall}
            color={scoreColor}
            size="md"
          />
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-600 uppercase">Skills</p>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {visibleSkills.map((skill) => (
              <Badge key={skill} variant="default" className="text-xs">
                {skill}
              </Badge>
            ))}
            {hiddenSkillsCount > 0 && (
              <Badge variant="default" className="text-xs">
                +{hiddenSkillsCount} more
              </Badge>
            )}
          </div>
        </div>

        {/* Footer: Date */}
        <div className="border-t pt-4">
          <p className="text-xs text-slate-500">
            Matched on {formatDate(match.matchedAt)}
          </p>
        </div>
      </div>
    </Card>
  );
};
