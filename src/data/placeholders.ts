export type ModelStatus = 'queued' | 'responding' | 'done'
export type ModelVerdict = 'supporting' | 'disagreeing' | 'partial' | 'concern'

export type ModelCardData = {
  id: string
  name: string
  status: ModelStatus
  verdict: ModelVerdict
  summary: string
}

export const LIVE_MODELS: ModelCardData[] = [
  {
    id: 'a',
    name: 'Model A',
    status: 'done',
    verdict: 'supporting',
    summary: 'Strong alignment with long-term outcomes based on available evidence.',
  },
  {
    id: 'b',
    name: 'Model B',
    status: 'responding',
    verdict: 'disagreeing',
    summary: 'Risk profile suggests caution; alternative path may reduce downside.',
  },
  {
    id: 'c',
    name: 'Model C',
    status: 'responding',
    verdict: 'partial',
    summary: 'Conditional support pending clarification on timeline and constraints.',
  },
  {
    id: 'd',
    name: 'Model D',
    status: 'queued',
    verdict: 'concern',
    summary: 'Evaluating second-order effects and potential blind spots in the plan.',
  },
]

export const LIVE_AGREEMENT_PERCENT = 68

export const VERDICT = {
  confidence: 89,
  finalAnswer:
    'Based on multi-model synthesis, proceeding with your proposed decision is recommended with moderate confidence. Three of four models align on the core direction, while one raises a manageable concern about timing. Consider a phased approach to address the minority view.',
  agreementBreakdown: [
    { label: 'Agreement', value: 62, color: '#4fd8c4' },
    { label: 'Partial', value: 23, color: '#e0a94a' },
    { label: 'Disagreement', value: 15, color: '#e05c5c' },
  ],
  keyAgreements: [
    'The decision aligns with stated long-term goals across most models.',
    'Available evidence supports a net-positive expected outcome.',
    'Risk mitigation steps are sufficient for the current context.',
  ],
  minorityView:
    'One model recommends delaying action by 4–6 weeks to gather additional data on market conditions before committing fully.',
}
