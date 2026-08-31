import { LearnerProvider, useLearner } from './context/LearnerContext'
import { VIEWS } from './data/constants'
import Layout from './components/Layout'
import Onboarding from './pages/Onboarding'
import Quiz from './pages/Quiz'
import AssessmentResult from './pages/AssessmentResult'
import Dashboard from './pages/Dashboard'
import LearningPath from './pages/LearningPath'
import Recommendations from './pages/Recommendations'
import Mentor from './pages/Mentor'
import Profile from './pages/Profile'

function AppShell() {
  const { stage, view } = useLearner()

  if (stage === VIEWS.ONBOARDING) return <Onboarding />
  if (stage === VIEWS.QUIZ) return <Quiz />
  if (stage === VIEWS.RESULT) return <AssessmentResult />

  const page = {
    [VIEWS.DASHBOARD]: <Dashboard />,
    [VIEWS.PATH]: <LearningPath />,
    [VIEWS.RESOURCES]: <Recommendations />,
    [VIEWS.MENTOR]: <Mentor />,
    [VIEWS.PROFILE]: <Profile />,
  }[view] || <Dashboard />

  return <Layout>{page}</Layout>
}

export default function App() {
  return (
    <LearnerProvider>
      <AppShell />
    </LearnerProvider>
  )
}
