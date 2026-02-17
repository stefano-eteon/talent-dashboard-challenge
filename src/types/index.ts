export interface Candidate {
  name: string
  avatar: string
  currentRole: string
  skills: string[]
}

export interface Company {
  name: string
  logo: string
  sector: string
  location: string
}

export interface Compatibility {
  overall: number
  cultural: number
  technical: number
}

export type MatchStatus = 'new' | 'reviewed' | 'contacted'

export interface Match {
  id: string
  candidate: Candidate
  company: Company
  compatibility: Compatibility
  status: MatchStatus
  matchedAt: string
}
