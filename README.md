# TalentMatch Dashboard Challenge

A frontend coding challenge for evaluating React, TypeScript, and UI development skills.

## About This Project

TalentMatch is a talent matching platform that connects candidates with companies. This repository contains a pre-scaffolded dashboard application where HR managers can view and manage candidate-company matches.

**Your task:** Implement the Matches Dashboard page (`src/pages/MatchesPage.tsx`).

> You have been added as a collaborator to this repository. You can clone it directly and push your feature branch.

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [TailwindCSS 4](https://tailwindcss.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ORGANIZATION/talent-dashboard-challenge.git
   cd talent-dashboard-challenge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open the app** at [http://localhost:5173](http://localhost:5173)

You should see the application with a sidebar, header, and a placeholder page.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx        # Navigation sidebar
│   │   ├── Header.tsx         # Page header
│   │   └── Layout.tsx         # Main layout wrapper
│   └── ui/
│       ├── Button.tsx         # Button component (primary, secondary, ghost)
│       ├── Badge.tsx          # Badge component (default, success, warning, destructive)
│       ├── Card.tsx           # Card container component
│       ├── Input.tsx          # Input with optional icon
│       └── ProgressBar.tsx    # Progress bar with colors
├── data/
│   └── matches.json           # Mock data (10 sample matches)
├── hooks/
│   └── useMatches.ts          # Data fetching hook
├── lib/
│   └── utils.ts               # Utility functions
├── pages/
│   └── MatchesPage.tsx        # YOUR IMPLEMENTATION GOES HERE
├── types/
│   └── index.ts               # TypeScript interfaces
├── App.tsx
├── main.tsx
└── index.css
```

## What's Already Built

| Resource | Location | Description |
|----------|----------|-------------|
| Layout Components | `src/components/layout/` | Sidebar, Header, Layout wrapper |
| UI Components | `src/components/ui/` | Button, Badge, Card, Input, ProgressBar |
| TypeScript Types | `src/types/index.ts` | Match, Candidate, Company, Compatibility interfaces |
| Data Hook | `src/hooks/useMatches.ts` | Returns `{ matches, isLoading, error }` with 1.5s simulated delay |
| Utilities | `src/lib/utils.ts` | `cn()` for classNames, `getScoreColor()`, `formatDate()` |
| Mock Data | `src/data/matches.json` | 10 realistic match examples |

---

## The Challenge

Implement `src/pages/MatchesPage.tsx` — a dashboard that displays candidate-company matches.

### Required Features

#### 1. Match Cards Grid

Display matches in a responsive card grid. Each card must show:

- Candidate name and current role
- Company name and sector
- Overall compatibility score with color-coded progress bar:
  - Green: score ≥ 75
  - Yellow: score ≥ 50
  - Red: score < 50
- Candidate skills as badges (max 3 visible, then "+N more")
- Match status badge:
  - `new` → blue
  - `reviewed` → yellow
  - `contacted` → green
- Formatted match date

#### 2. Search & Filters

- Text input for real-time search (by candidate name, company name, or skills)
- Status filter buttons: All / New / Reviewed / Contacted
- Results counter: "Showing X of Y matches"

#### 3. Loading & Empty States

- Loading state during data fetch (skeleton, spinner, or similar)
- Empty state when no results match the filters

### Bonus Features (Optional)

Implement these in order of priority if time permits:

#### 4. Match Detail Panel

Clicking a card opens a detail view (modal, slide-over, or expandable section) showing:

- Full compatibility breakdown (Overall, Cultural, Technical scores)
- All candidate skills (not truncated)
- Company location
- Close action

#### 5. Sorting

Sort matches by:

- Compatibility score (high/low)
- Date (newest/oldest)

Display active sort state visually.

#### 6. Responsive Design

- Single-column cards on mobile
- Collapsible/hidden sidebar on mobile
- Accessible filters on all screen sizes

---

## Rules

**Do:**
- Use TailwindCSS for styling
- Use the provided UI components from `src/components/ui/`
- Create new components in `src/components/` as needed
- Install additional packages if justified in your PR

**Don't:**
- Modify existing files unless strictly necessary
- Use external UI frameworks (Material UI, Chakra, etc.)
- Over-engineer the solution

---

## How to Submit

1. Create a new branch with your name:
   ```bash
   git checkout -b feature/matches-dashboard-yourname
   ```

2. Implement your solution with clear, descriptive commits

3. Push your branch:
   ```bash
   git push -u origin feature/matches-dashboard-yourname
   ```

4. Open a Pull Request to `main` on GitHub

5. In your PR description, include:
   - Summary of what you implemented
   - Technical decisions or trade-offs
   - What you would improve with more time

---

## AI Tools

Using AI assistants (Claude Code, Codex, Copilot, or other LLMs) is welcome. What matters is a clean delivery and code you're proud to push.

---

## Time Expectation

**1 day maximum.**

It's okay not to complete everything.

---

Good luck!
