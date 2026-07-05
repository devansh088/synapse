export const DOMAINS = ['Education', 'Career', 'Finance'] as const
export type Domain = (typeof DOMAINS)[number]

export type Screen = 'ask' | 'live' | 'verdict'

export type InvestigationSession = {
  question: string
  domain: Domain | null
}
