import { findBestResource, getResourcesForDomain, resolveResource } from './resources'
import { getFallbackQuiz } from './quizzes'

export { getFallbackQuiz }

export function getLevel(score) {
  if (score <= 3) return 'Beginner'
  if (score <= 6) return 'Intermediate'
  if (score <= 8) return 'Advanced'
  return 'Strong/Advanced'
}

export function computeSkillScores(questions, answers) {
  const bySkill = {}
  questions.forEach((question, index) => {
    const skill = question.skill || 'General'
    if (!bySkill[skill]) bySkill[skill] = { correct: 0, total: 0 }
    bySkill[skill].total += 1
    if (answers[index] === question.correctAnswer) bySkill[skill].correct += 1
  })
  return Object.entries(bySkill).map(([skill, { correct, total }]) => ({
    skill,
    percent: Math.round((correct / total) * 100),
  }))
}

export function fallbackAnalysis(questions, answers) {
  const score = questions.reduce(
    (sum, question, index) => sum + (answers[index] === question.correctAnswer ? 1 : 0),
    0,
  )
  const skills = computeSkillScores(questions, answers)
  const skillGaps = skills.filter((s) => s.percent < 60).map((s) => s.skill)
  const strengths = skills.filter((s) => s.percent >= 70).map((s) => s.skill)

  return {
    score,
    total: 10,
    level: getLevel(score),
    skills,
    skillGaps: skillGaps.length ? skillGaps : ['Applied project work'],
    strengths: strengths.length ? strengths : ['Willingness to learn'],
    summary: `You scored ${score}/10, estimated level ${getLevel(score)}. Focus next on the skill gaps below while building on your strengths.`,
  }
}

function hoursToDuration(weeklyHours) {
  if (weeklyHours?.startsWith('20')) return '2–4 months'
  if (weeklyHours?.startsWith('13')) return '3–5 months'
  if (weeklyHours?.startsWith('8')) return '5–6 months'
  if (weeklyHours?.startsWith('4')) return '6–8 months'
  return '8–10 months'
}

function step(id, topic, extra) {
  return {
    id,
    topic,
    status: 'upcoming',
    ...extra,
  }
}

function attachResources(stepData, domain) {
  const resources = (stepData.resourceQueries || [stepData.topic]).map((query) => {
    const match = findBestResource({ title: query, skill: query, domain })
    return {
      title: match.title,
      url: match.url,
      skill: match.skill,
    }
  })
  return { ...stepData, resources, resourceQueries: undefined }
}

const PATH_TEMPLATES = {
  'Artificial Intelligence': [
    {
      id: 'python',
      topic: 'Python Foundations',
      description: 'Build fluency with Python syntax, data structures, functions, and scripts used in AI work.',
      duration: '3 weeks',
      prerequisites: [],
      skills: ['Python', 'Programming'],
      project: 'Write a CLI tool that cleans a CSV file and prints summary statistics.',
      assessment: '10-question Python fundamentals check',
      milestone: 'Complete a small data-processing script without copying a full solution.',
      resourceQueries: ['Python Official Tutorial', 'Kaggle Learn: Python'],
      knownSkill: 'Python',
    },
    {
      id: 'math',
      topic: 'Mathematics & Statistics',
      description: 'Learn probability, descriptive statistics, and the linear algebra used in models.',
      duration: '4 weeks',
      prerequisites: ['Python Foundations'],
      skills: ['Statistics', 'Linear Algebra'],
      project: 'Analyze a dataset and report mean, median, variance, and a simple correlation.',
      assessment: '10-question statistics and linear algebra check',
      milestone: 'Explain bias/variance and a vector in your own words.',
      resourceQueries: ['Khan Academy: Statistics', 'Khan Academy: Linear Algebra'],
      knownSkill: 'Statistics',
    },
    {
      id: 'data',
      topic: 'Data Analysis with NumPy & Pandas',
      description: 'Load, clean, join, and visualize tabular data — the daily workflow before modeling.',
      duration: '3 weeks',
      prerequisites: ['Python Foundations'],
      skills: ['NumPy', 'Pandas'],
      project: 'Clean a public dataset and produce a short EDA notebook.',
      assessment: 'Practical pandas transformation exercise',
      milestone: 'Produce a tidy dataset ready for modeling.',
      resourceQueries: ['NumPy', 'Pandas Getting Started'],
      knownSkill: 'Pandas',
    },
    {
      id: 'ml',
      topic: 'Machine Learning',
      description: 'Train and evaluate classical ML models: regression, classification, and validation.',
      duration: '4 weeks',
      prerequisites: ['Python Foundations', 'Mathematics & Statistics'],
      skills: ['Machine Learning', 'Model Evaluation'],
      project: 'Build a house-price or classification model and evaluate it on a held-out set.',
      assessment: '10-question ML assessment',
      milestone: 'Train and evaluate your first ML model.',
      resourceQueries: ['Kaggle Learn: Intro to Machine Learning', 'Google Machine Learning Crash Course'],
      knownSkill: 'Machine Learning',
    },
    {
      id: 'dl',
      topic: 'Deep Learning',
      description: 'Understand neural networks, backpropagation, and train a first neural net.',
      duration: '4 weeks',
      prerequisites: ['Machine Learning'],
      skills: ['Deep Learning', 'Neural Networks'],
      project: 'Train an image or tabular neural network and report validation metrics.',
      assessment: '10-question deep learning assessment',
      milestone: 'Train a neural network and explain overfitting controls.',
      resourceQueries: ['Kaggle Learn: Intro to Deep Learning', 'PyTorch Beginner Basics'],
      knownSkill: 'Deep Learning',
    },
    {
      id: 'genai',
      topic: 'Generative AI',
      description: 'Learn how transformers and modern generative models are used in applications.',
      duration: '3 weeks',
      prerequisites: ['Deep Learning'],
      skills: ['Generative AI'],
      project: 'Fine-tune or prompt a small model for a domain-specific task and document limits.',
      assessment: 'Short conceptual quiz on transformers and evaluation',
      milestone: 'Ship a small generative-AI demo with clear evaluation notes.',
      resourceQueries: ['Hugging Face NLP Course'],
      knownSkill: 'Generative AI',
    },
    {
      id: 'deploy',
      topic: 'Deployment',
      description: 'Package a model behind an API and document how others can use it.',
      duration: '2 weeks',
      prerequisites: ['Machine Learning'],
      skills: ['Model Deployment'],
      project: 'Deploy a trained model as a simple web or API service.',
      assessment: 'Checklist: reproducible inference, logging, and a README.',
      milestone: 'A teammate can run your model from the README.',
      resourceQueries: ['fast.ai', 'TensorFlow Tutorials'],
      knownSkill: 'Model Deployment',
    },
    {
      id: 'capstone',
      topic: 'Capstone Project',
      description: 'Combine your skills into one portfolio project aligned with your target role.',
      duration: '3 weeks',
      prerequisites: ['Machine Learning', 'Deployment'],
      skills: ['Applied AI'],
      project: 'End-to-end AI application with data, model, evaluation, and write-up.',
      assessment: 'Project rubric: problem, data, model, evaluation, communication',
      milestone: 'Publish a portfolio-ready project write-up.',
      resourceQueries: ['Kaggle Learn', 'freeCodeCamp Machine Learning'],
      knownSkill: 'Applied AI',
    },
  ],
  'Web Development': [
    {
      id: 'htmlcss',
      topic: 'HTML & CSS Foundations',
      description: 'Structure pages semantically and style responsive layouts.',
      duration: '3 weeks',
      prerequisites: [],
      skills: ['HTML & CSS'],
      project: 'Build a responsive personal landing page.',
      assessment: 'Markup and layout review',
      milestone: 'A responsive page that works on mobile and desktop.',
      resourceQueries: ['MDN Learn Web Development', 'freeCodeCamp Responsive Web Design'],
      knownSkill: 'HTML & CSS',
    },
    {
      id: 'js',
      topic: 'JavaScript Fundamentals',
      description: 'Learn language basics, the DOM, and asynchronous programming.',
      duration: '4 weeks',
      prerequisites: ['HTML & CSS Foundations'],
      skills: ['JavaScript'],
      project: 'Build an interactive quiz or to-do app in vanilla JS.',
      assessment: '10-question JavaScript assessment',
      milestone: 'An app that fetches or stores data without a framework.',
      resourceQueries: ['The Modern JavaScript Tutorial', 'freeCodeCamp JavaScript'],
      knownSkill: 'JavaScript',
    },
    {
      id: 'git',
      topic: 'Git & Professional Workflow',
      description: 'Use Git and GitHub for commits, branches, and pull requests.',
      duration: '1 week',
      prerequisites: [],
      skills: ['Git'],
      project: 'Publish a repository with a clear commit history and README.',
      assessment: 'Git workflow check',
      milestone: 'A public repo others can clone and run.',
      resourceQueries: ['Git Official Tutorial', 'GitHub Skills'],
      knownSkill: 'Git',
    },
    {
      id: 'react',
      topic: 'React',
      description: 'Build component-based UIs with state, effects, and routing patterns.',
      duration: '4 weeks',
      prerequisites: ['JavaScript Fundamentals'],
      skills: ['React'],
      project: 'Build a multi-view React app that consumes a public API.',
      assessment: 'React component and state quiz',
      milestone: 'A working React app with at least two views.',
      resourceQueries: ['React Official Learn Guide'],
      knownSkill: 'React',
    },
    {
      id: 'apis',
      topic: 'APIs & Backend Basics',
      description: 'Understand REST, JSON, and a simple Node.js server.',
      duration: '3 weeks',
      prerequisites: ['JavaScript Fundamentals'],
      skills: ['APIs', 'Node.js'],
      project: 'Create a small API and connect it to your frontend.',
      assessment: 'HTTP and REST quiz',
      milestone: 'Frontend and backend communicating over HTTP.',
      resourceQueries: ['Node.js Introduction', 'MDN Learn Web Development'],
      knownSkill: 'APIs',
    },
    {
      id: 'capstone-web',
      topic: 'Full-Stack Capstone',
      description: 'Ship a complete web app with README, deployment notes, and a demo.',
      duration: '4 weeks',
      prerequisites: ['React', 'APIs & Backend Basics'],
      skills: ['Web Development'],
      project: 'A full-stack app aligned with your learning goal.',
      assessment: 'Project rubric',
      milestone: 'Live or locally demoable portfolio project.',
      resourceQueries: ['The Odin Project', 'freeCodeCamp Responsive Web Design'],
      knownSkill: 'Web Development',
    },
  ],
}

function genericPath(domain) {
  const resources = getResourcesForDomain(domain)
  const topics = {
    'Data Science': ['Python Foundations', 'SQL', 'Statistics', 'Exploratory Data Analysis', 'Machine Learning', 'Communication & Capstone'],
    'Mobile Development': ['Programming Foundations', 'Mobile UI Basics', 'Platform APIs', 'Local Data & Networking', 'Testing on Devices', 'Capstone App'],
    Cybersecurity: ['Security Fundamentals', 'Networking Basics', 'Linux Skills', 'Application Security', 'Defensive Practice', 'Capstone Lab'],
    'Cloud Computing': ['Cloud Fundamentals', 'Core Cloud Services', 'Identity and Networking', 'Storage and Compute', 'Architecture & Reliability', 'Capstone Architecture'],
    DevOps: ['Git & Linux', 'CI/CD', 'Containers', 'Kubernetes Basics', 'Infrastructure as Code', 'Observability Capstone'],
    'Data Engineering': ['SQL Foundations', 'Python for Data', 'Warehousing Concepts', 'Batch Pipelines', 'Orchestration', 'Capstone Pipeline'],
    'Software Engineering': ['Programming Foundations', 'Git & Testing', 'Data Structures', 'APIs', 'System Design Basics', 'Capstone Project'],
    Other: ['Foundations', 'Core Tools', 'Applied Practice', 'Projects', 'Portfolio', 'Capstone'],
  }
  const list = topics[domain] || topics.Other
  return list.map((topic, index) => {
    const resource = resources[index % resources.length]
    return {
      id: `step-${index + 1}`,
      topic,
      description: `Build competence in ${topic} for ${domain}.`,
      duration: `${2 + (index % 3)} weeks`,
      prerequisites: index === 0 ? [] : [list[index - 1]],
      skills: [resource.skill],
      resources: [{ title: resource.title, url: resource.url, skill: resource.skill }],
      project: `Apply ${topic} in a small, demoable project.`,
      assessment: `Short ${topic} check`,
      milestone: `Finish a ${topic} artifact you can show.`,
      knownSkill: resource.skill,
    }
  })
}

export function getFallbackPath(profile, analysis) {
  const domain = profile.domain
  const template =
    domain === 'Machine Learning' || domain === 'Artificial Intelligence'
      ? PATH_TEMPLATES['Artificial Intelligence']
      : PATH_TEMPLATES[domain] || genericPath(domain)

  const steps = template.map((item) => {
    const built = item.resources ? item : attachResources(item, domain)
    const skillScore = analysis.skills.find(
      (s) => s.skill === item.knownSkill || s.skill.toLowerCase() === (item.knownSkill || '').toLowerCase(),
    )
    const alreadyKnown = (skillScore?.percent ?? 0) >= 70
    return {
      ...built,
      status: alreadyKnown ? 'already_known' : 'upcoming',
    }
  })

  return {
    goal: profile.targetRole || profile.goal,
    estimatedDuration: hoursToDuration(profile.weeklyHours),
    weeklyCommitment: profile.weeklyHours,
    steps,
    nextAction: steps.find((s) => s.status !== 'already_known' && s.status !== 'completed')?.topic || 'Review your capstone',
  }
}

export function getFallbackRecommendations(profile, analysis) {
  const domain = profile.domain
  const path = getFallbackPath(profile, analysis)
  const picks = []
  const seen = new Set()

  for (const stepData of path.steps) {
    if (stepData.status === 'already_known') continue
    for (const resource of stepData.resources || []) {
      if (seen.has(resource.url)) continue
      seen.add(resource.url)
      const resolved = resolveResource(resource, domain)
      picks.push({
        ...resolved,
        why:
          analysis.skillGaps.includes(resolved.skill)
            ? `This strengthens ${resolved.skill}, which showed up as a skill gap in your assessment.`
            : `This supports your ${profile.targetRole || domain} goal and the “${stepData.topic}” stage of your path.`,
      })
      if (picks.length >= 6) break
    }
    if (picks.length >= 6) break
  }

  if (picks.length < 4) {
    for (const resource of getResourcesForDomain(domain)) {
      if (seen.has(resource.url)) continue
      picks.push({
        title: resource.title,
        skill: resource.skill,
        level: resource.level,
        duration: resource.duration,
        description: resource.description,
        why: `A reliable ${resource.provider} resource for ${domain}.`,
        url: resource.url,
        provider: resource.provider,
      })
      if (picks.length >= 6) break
    }
  }
  return picks
}

export function getFallbackExplanation(recommendation, profile, analysis) {
  const gap = analysis?.skillGaps?.includes(recommendation.skill)
  return {
    title: recommendation.title,
    explanation: gap
      ? `Your assessment showed a gap in ${recommendation.skill}. ${recommendation.title} is a trusted resource at ${recommendation.level} level, which matches your ${analysis.level} standing and ${profile.weeklyHours} weekly commitment.`
      : `${recommendation.title} is recommended because it maps directly to your ${profile.targetRole || profile.domain} goal. At ${recommendation.level} level it is a practical next step given your current background.`,
  }
}

export function getFallbackChatReply(message, profile, analysis, path) {
  const current = path?.steps?.find((s) => s.status === 'in_progress') ||
    path?.steps?.find((s) => s.status !== 'completed' && s.status !== 'already_known')
  const gaps = analysis?.skillGaps?.join(', ') || 'your weaker topics'
  const lower = message.toLowerCase()

  if (lower.includes('today') || lower.includes('study')) {
    return `Study ${current?.topic || 'your current path step'} today. Given your ${analysis?.level || 'current'} level and ${profile.weeklyHours} per week, spend a focused block on the recommended resource, then do 30 minutes of practice. Skill gaps to keep in mind: ${gaps}.`
  }
  if (lower.includes('skip')) {
    return `Only skip a topic if your assessment already showed it as a strength. Prerequisites exist so later topics make sense. If ${current?.topic} feels redundant, complete its project quickly to confirm, then move on.`
  }
  if (lower.includes('project')) {
    return `Based on what you have learned, try this: ${current?.project || 'Build a small project that uses one strength and one skill gap.'} Keep it small enough to finish in a week.`
  }
  if (lower.includes('struggl') || lower.includes('difficult')) {
    return `When ${current?.topic || 'a topic'} feels hard, drop back to the prerequisite (${current?.prerequisites?.[0] || 'foundations'}) for one session, then retry a smaller example. You do not need to finish everything in one sitting.`
  }
  return `You are working toward ${profile.targetRole || profile.goal} in ${profile.domain} at ${analysis?.level || 'your'} level. Current focus: ${current?.topic || 'your learning path'}. ${current?.description || ''} Ask me to explain a concept, suggest today’s work, or outline a project.`
}

export function applyFallbackAdaptation(path, { difficulty, struggle, completedTopic }) {
  const next = path.steps.find((s) => s.status !== 'completed' && s.status !== 'already_known')
  if (!next || difficulty === 'Just Right') {
    return {
      action: 'unchanged',
      title: 'Learning Path Unchanged',
      reason: 'Your feedback suggests the current pace is appropriate.',
      added: [],
      path,
    }
  }

  if (difficulty === 'Too Easy' || difficulty === 'Easy') {
    const updated = {
      ...path,
      steps: path.steps.map((s) =>
        s.id === next.id ? { ...s, duration: 'accelerated · ' + s.duration.replace(/^\d+/, (n) => Math.max(1, Number(n) - 1)) } : s,
      ),
    }
    return {
      action: 'accelerate',
      title: 'Learning Path Updated',
      reason: `You found “${completedTopic}” ${difficulty.toLowerCase()}, so the next step was accelerated.`,
      added: [],
      path: updated,
    }
  }

  const inserted = {
    id: `adapted-${Date.now()}`,
    topic: `${next.topic} Fundamentals`,
    description: `Extra foundation before ${next.topic}${struggle ? `, focused on: ${struggle}` : ''}.`,
    duration: '1–2 weeks',
    prerequisites: next.prerequisites || [],
    skills: next.skills,
    resources: next.resources,
    project: `Complete a smaller practice version of: ${next.project}`,
    assessment: 'Short checkpoint before continuing',
    milestone: `Feel confident enough to start ${next.topic}`,
    status: 'upcoming',
    adapted: true,
  }

  const idx = path.steps.findIndex((s) => s.id === next.id)
  const steps = [...path.steps]
  steps.splice(idx, 0, inserted)

  return {
    action: 'supplement',
    title: 'Learning Path Updated',
    reason: `You found “${completedTopic}” ${difficulty.toLowerCase()}, so additional fundamentals were added before ${next.topic}.`,
    added: [inserted.topic],
    insertBefore: next.topic,
    path: { ...path, steps },
  }
}
