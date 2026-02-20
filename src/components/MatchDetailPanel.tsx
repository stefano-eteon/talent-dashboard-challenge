import React from 'react';
import type { Match } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { ProgressBar } from './ui/ProgressBar';
import { getScoreColor, formatDate } from '../lib/utils';

interface MatchDetailPanelProps {
  match: Match;
  onClose: () => void;
}

export const MatchDetailPanel: React.FC<MatchDetailPanelProps> = ({
  match,
  onClose,
}) => {
  const overallColor = getScoreColor(match.compatibility.overall);
  const culturalColor = getScoreColor(match.compatibility.cultural);
  const technicalColor = getScoreColor(match.compatibility.technical);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 z-50 overflow-y-auto bg-white shadow-xl">
        <Card className="rounded-none border-0 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Match Details
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Close panel"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto">
            {/* Candidate Info */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 uppercase mb-3">
                Candidate
              </h3>
              <div className="space-y-2">
                <p className="font-medium text-slate-900">
                  {match.candidate.name}
                </p>
                <p className="text-sm text-slate-600">
                  {match.candidate.currentRole}
                </p>
              </div>
            </section>

            {/* Company Info */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 uppercase mb-3">
                Company
              </h3>
              <div className="space-y-2">
                <p className="font-medium text-slate-900">
                  {match.company.name}
                </p>
                <p className="text-sm text-slate-600">
                  {match.company.sector}
                </p>
                <p className="text-sm text-slate-600">
                  {match.company.location}
                </p>
              </div>
            </section>

            {/* Compatibility Breakdown */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 uppercase mb-4">
                Compatibility Scores
              </h3>
              <div className="space-y-4">
                {/* Overall */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">
                      Overall
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      {match.compatibility.overall}%
                    </span>
                  </div>
                  <ProgressBar
                    value={match.compatibility.overall}
                    color={overallColor}
                    size="md"
                  />
                </div>

                {/* Cultural */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">
                      Cultural
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      {match.compatibility.cultural}%
                    </span>
                  </div>
                  <ProgressBar
                    value={match.compatibility.cultural}
                    color={culturalColor}
                    size="md"
                  />
                </div>

                {/* Technical */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">
                      Technical
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      {match.compatibility.technical}%
                    </span>
                  </div>
                  <ProgressBar
                    value={match.compatibility.technical}
                    color={technicalColor}
                    size="md"
                  />
                </div>
              </div>
            </section>

            {/* All Skills */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 uppercase mb-3">
                All Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {match.candidate.skills.map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>

            {/* Match Status & Date */}
            <section>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-600 uppercase font-semibold">
                    Status
                  </p>
                  <Badge
                    variant={
                      match.status === 'new'
                        ? 'default'
                        : match.status === 'reviewed'
                          ? 'warning'
                          : 'success'
                    }
                    className="inline-block mt-1"
                  >
                    {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-600 uppercase font-semibold">
                    Matched
                  </p>
                  <p className="text-sm text-slate-900 mt-1">
                    {formatDate(match.matchedAt)}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="border-t p-6">
            <Button
              variant="secondary"
              onClick={onClose}
              className="w-full"
            >
              Close
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
};
