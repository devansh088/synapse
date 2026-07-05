import { useEffect, useState } from 'react'
import AskScreen from './screens/AskScreen'
import LiveReasoningScreen from './screens/LiveReasoningScreen'
import VerdictScreen from './screens/VerdictScreen'
import type { InvestigationSession, Screen } from './types'

const VERDICT_DELAY_MS = 5000

function App() {
  const [screen, setScreen] = useState<Screen>('ask')
  const [session, setSession] = useState<InvestigationSession>({
    question: '',
    domain: null,
  })

  useEffect(() => {
    if (screen !== 'live') return
    const timer = setTimeout(() => setScreen('verdict'), VERDICT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [screen])

  function handleInvestigate(payload: InvestigationSession) {
    setSession(payload)
    setScreen('live')
  }

  if (screen === 'live') {
    return <LiveReasoningScreen session={session} />
  }

  if (screen === 'verdict') {
    return <VerdictScreen />
  }

  return <AskScreen onInvestigate={handleInvestigate} />
}

export default App
