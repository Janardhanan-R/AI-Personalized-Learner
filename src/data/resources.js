export const RESOURCES = [
  {
    id: 'python-tutorial',
    title: 'Python Official Tutorial',
    skill: 'Python',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Official Python tutorial covering syntax, data structures, modules, and standard library basics.',
    url: 'https://docs.python.org/3/tutorial/',
    provider: 'Python.org',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering', 'Software Engineering', 'Other'],
  },
  {
    id: 'numpy-beginners',
    title: 'NumPy Absolute Beginners Guide',
    skill: 'NumPy',
    level: 'Beginner',
    duration: '1 week',
    description: 'Official NumPy guide for creating arrays, indexing, and performing numerical operations.',
    url: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
    provider: 'NumPy',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'pandas-getting-started',
    title: 'Pandas Getting Started',
    skill: 'Pandas',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Official Pandas getting-started tutorials for loading, cleaning, and analyzing tabular data.',
    url: 'https://pandas.pydata.org/docs/getting_started/index.html',
    provider: 'Pandas',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'kaggle-learn',
    title: 'Kaggle Learn',
    skill: 'Machine Learning',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Free micro-courses on Python, pandas, machine learning, and deep learning with hands-on notebooks.',
    url: 'https://www.kaggle.com/learn',
    provider: 'Kaggle',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'kaggle-python',
    title: 'Kaggle Learn: Python',
    skill: 'Python',
    level: 'Beginner',
    duration: '1 week',
    description: 'Hands-on Python course covering syntax, functions, and data structures for data work.',
    url: 'https://www.kaggle.com/learn/python',
    provider: 'Kaggle',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'kaggle-pandas',
    title: 'Kaggle Learn: Pandas',
    skill: 'Pandas',
    level: 'Beginner',
    duration: '1 week',
    description: 'Practical Pandas course for indexing, grouping, and transforming datasets.',
    url: 'https://www.kaggle.com/learn/pandas',
    provider: 'Kaggle',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'kaggle-intro-ml',
    title: 'Kaggle Learn: Intro to Machine Learning',
    skill: 'Machine Learning',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Decision trees, model validation, and underfitting vs overfitting with scikit-learn.',
    url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
    provider: 'Kaggle',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'kaggle-deep-learning',
    title: 'Kaggle Learn: Intro to Deep Learning',
    skill: 'Deep Learning',
    level: 'Intermediate',
    duration: '2 weeks',
    description: 'Neural networks, gradient descent, and overfitting with practical Keras examples.',
    url: 'https://www.kaggle.com/learn/intro-to-deep-learning',
    provider: 'Kaggle',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'google-ml-crash',
    title: 'Google Machine Learning Crash Course',
    skill: 'Machine Learning',
    level: 'Intermediate',
    duration: '3 weeks',
    description: 'Google’s free ML course covering loss, gradient descent, generalization, and neural nets.',
    url: 'https://developers.google.com/machine-learning/crash-course',
    provider: 'Google',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'microsoft-ai-intro',
    title: 'Microsoft Learn: Introduction to AI on Azure',
    skill: 'Artificial Intelligence',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Microsoft learning path introducing AI concepts and Azure AI services.',
    url: 'https://learn.microsoft.com/training/',
    provider: 'Microsoft Learn',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Cloud Computing'],
  },
  {
    id: 'fastai',
    title: 'Practical Deep Learning for Coders (fast.ai)',
    skill: 'Deep Learning',
    level: 'Intermediate',
    duration: '8 weeks',
    description: 'Hands-on deep learning course that trains models from lesson one using fastai and PyTorch.',
    url: 'https://course.fast.ai/',
    provider: 'fast.ai',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'huggingface-nlp',
    title: 'Hugging Face NLP Course',
    skill: 'Generative AI',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Official Hugging Face course on Transformers, datasets, tokenizers, and fine-tuning.',
    url: 'https://huggingface.co/learn/nlp-course',
    provider: 'Hugging Face',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'pytorch-basics',
    title: 'PyTorch Beginner Basics',
    skill: 'Deep Learning',
    level: 'Intermediate',
    duration: '2 weeks',
    description: 'Official PyTorch tutorials covering tensors, autograd, and building models.',
    url: 'https://pytorch.org/tutorials/beginner/basics/intro.html',
    provider: 'PyTorch',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'pytorch-blitz',
    title: 'PyTorch 60-Minute Blitz',
    skill: 'Deep Learning',
    level: 'Intermediate',
    duration: '1 week',
    description: 'Official PyTorch crash course for tensors, autograd, and a first neural network.',
    url: 'https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html',
    provider: 'PyTorch',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'tensorflow-tutorials',
    title: 'TensorFlow Tutorials',
    skill: 'Deep Learning',
    level: 'Intermediate',
    duration: '3 weeks',
    description: 'Official TensorFlow Keras tutorials for images, text, and structured data.',
    url: 'https://www.tensorflow.org/tutorials',
    provider: 'TensorFlow',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'fcc-ml',
    title: 'freeCodeCamp Machine Learning with Python',
    skill: 'Machine Learning',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Certification path covering TensorFlow, neural networks, and applied ML projects.',
    url: 'https://www.freecodecamp.org/learn/machine-learning-with-python/',
    provider: 'freeCodeCamp',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'coursera-ml',
    title: 'Coursera: Machine Learning',
    skill: 'Machine Learning',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Andrew Ng’s Machine Learning specialization landing page on Coursera.',
    url: 'https://www.coursera.org/learn/machine-learning',
    provider: 'Coursera',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'edx-ml',
    title: 'edX: Machine Learning',
    skill: 'Machine Learning',
    level: 'Intermediate',
    duration: '8 weeks',
    description: 'edX catalog of university machine learning courses.',
    url: 'https://www.edx.org/learn/machine-learning',
    provider: 'edX',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'mit-ocw-ml',
    title: 'MIT OCW: Introduction to Machine Learning (6.036)',
    skill: 'Machine Learning',
    level: 'Advanced',
    duration: '12 weeks',
    description: 'MIT OpenCourseWare lectures and materials for introductory machine learning.',
    url: 'https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/',
    provider: 'MIT OpenCourseWare',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'mit-ocw-python',
    title: 'MIT OCW: Introduction to CS and Programming in Python',
    skill: 'Python',
    level: 'Beginner',
    duration: '8 weeks',
    description: 'MIT’s introductory Python and computer science course materials.',
    url: 'https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/',
    provider: 'MIT OpenCourseWare',
    domains: ['Software Engineering', 'Artificial Intelligence', 'Machine Learning', 'Data Science', 'Other'],
  },
  {
    id: 'khan-stats',
    title: 'Khan Academy: Statistics and Probability',
    skill: 'Statistics',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Free statistics curriculum covering distributions, inference, and probability.',
    url: 'https://www.khanacademy.org/math/statistics-probability',
    provider: 'Khan Academy',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Engineering'],
  },
  {
    id: 'khan-linear-algebra',
    title: 'Khan Academy: Linear Algebra',
    skill: 'Linear Algebra',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Vectors, matrices, transformations, and eigenvalues with visual explanations.',
    url: 'https://www.khanacademy.org/math/linear-algebra',
    provider: 'Khan Academy',
    domains: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
  },
  {
    id: 'elements-of-ai',
    title: 'Elements of AI',
    skill: 'Artificial Intelligence',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Free introductory AI course covering what AI is, how it works, and societal impact.',
    url: 'https://www.elementsofai.com/',
    provider: 'Elements of AI',
    domains: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'mdn-learn',
    title: 'MDN Learn Web Development',
    skill: 'HTML & CSS',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Mozilla’s structured curriculum for HTML, CSS, and JavaScript.',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
    provider: 'MDN',
    domains: ['Web Development', 'Software Engineering'],
  },
  {
    id: 'fcc-rwd',
    title: 'freeCodeCamp Responsive Web Design',
    skill: 'HTML & CSS',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Certification covering HTML, CSS, accessibility, and responsive layouts.',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
    provider: 'freeCodeCamp',
    domains: ['Web Development'],
  },
  {
    id: 'fcc-js',
    title: 'freeCodeCamp JavaScript Algorithms and Data Structures',
    skill: 'JavaScript',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'JavaScript fundamentals, algorithms, and data structures certification.',
    url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/',
    provider: 'freeCodeCamp',
    domains: ['Web Development', 'Software Engineering'],
  },
  {
    id: 'react-learn',
    title: 'React Official Learn Guide',
    skill: 'React',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Official React documentation with interactive examples for components, state, and hooks.',
    url: 'https://react.dev/learn',
    provider: 'React',
    domains: ['Web Development', 'Software Engineering'],
  },
  {
    id: 'javascript-info',
    title: 'The Modern JavaScript Tutorial',
    skill: 'JavaScript',
    level: 'Beginner',
    duration: '5 weeks',
    description: 'In-depth JavaScript tutorial from language basics to advanced browser APIs.',
    url: 'https://javascript.info/',
    provider: 'javascript.info',
    domains: ['Web Development', 'Software Engineering'],
  },
  {
    id: 'odin-project',
    title: 'The Odin Project',
    skill: 'Web Development',
    level: 'Beginner',
    duration: '12 weeks',
    description: 'Free full-stack curriculum covering foundations, JavaScript, and Node.',
    url: 'https://www.theodinproject.com/',
    provider: 'The Odin Project',
    domains: ['Web Development', 'Software Engineering'],
  },
  {
    id: 'nodejs-intro',
    title: 'Node.js Introduction',
    skill: 'Node.js',
    level: 'Intermediate',
    duration: '2 weeks',
    description: 'Official Node.js getting-started guide for server-side JavaScript.',
    url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
    provider: 'Node.js',
    domains: ['Web Development', 'Software Engineering', 'DevOps'],
  },
  {
    id: 'android-courses',
    title: 'Android Developer Courses',
    skill: 'Android',
    level: 'Beginner',
    duration: '8 weeks',
    description: 'Official Android training courses from Google for Kotlin and app fundamentals.',
    url: 'https://developer.android.com/courses',
    provider: 'Google',
    domains: ['Mobile Development'],
  },
  {
    id: 'swiftui-tutorial',
    title: 'SwiftUI Tutorials',
    skill: 'iOS',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Official Apple SwiftUI tutorials for building iOS apps.',
    url: 'https://developer.apple.com/tutorials/swiftui',
    provider: 'Apple',
    domains: ['Mobile Development'],
  },
  {
    id: 'flutter-learn',
    title: 'Flutter Learn',
    skill: 'Flutter',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Official Flutter learning hub for Dart, widgets, and multi-platform apps.',
    url: 'https://docs.flutter.dev/',
    provider: 'Flutter',
    domains: ['Mobile Development'],
  },
  {
    id: 'owasp-juice',
    title: 'OWASP Juice Shop',
    skill: 'Application Security',
    level: 'Intermediate',
    duration: '3 weeks',
    description: 'Official insecure web app for practicing common OWASP vulnerabilities.',
    url: 'https://owasp.org/www-project-juice-shop/',
    provider: 'OWASP',
    domains: ['Cybersecurity', 'Software Engineering'],
  },
  {
    id: 'owasp-top10',
    title: 'OWASP Top 10',
    skill: 'Application Security',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'The official list of the most critical web application security risks.',
    url: 'https://owasp.org/www-project-top-ten/',
    provider: 'OWASP',
    domains: ['Cybersecurity', 'Web Development', 'Software Engineering'],
  },
  {
    id: 'tryhackme',
    title: 'TryHackMe',
    skill: 'Cybersecurity',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Guided cybersecurity rooms covering networking, pentesting, and defensive skills.',
    url: 'https://tryhackme.com/',
    provider: 'TryHackMe',
    domains: ['Cybersecurity'],
  },
  {
    id: 'aws-skillbuilder',
    title: 'AWS Skill Builder',
    skill: 'AWS',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Official AWS training portal with free cloud and architecture courses.',
    url: 'https://skillbuilder.aws/',
    provider: 'AWS',
    domains: ['Cloud Computing', 'DevOps', 'Data Engineering'],
  },
  {
    id: 'microsoft-learn',
    title: 'Microsoft Learn',
    skill: 'Azure',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Official Microsoft training for Azure, cloud concepts, and developer tools.',
    url: 'https://learn.microsoft.com/training/',
    provider: 'Microsoft Learn',
    domains: ['Cloud Computing', 'DevOps', 'Software Engineering'],
  },
  {
    id: 'az900',
    title: 'Microsoft Learn: Azure Fundamentals (AZ-900)',
    skill: 'Cloud Computing',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Learning path describing cloud concepts, Azure architecture, and pricing.',
    url: 'https://learn.microsoft.com/training/paths/az-900-describe-cloud-concepts/',
    provider: 'Microsoft Learn',
    domains: ['Cloud Computing'],
  },
  {
    id: 'gcp-skillsboost',
    title: 'Google Cloud Skills Boost',
    skill: 'Google Cloud',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Official Google Cloud labs and courses for cloud engineering and data.',
    url: 'https://www.cloudskillsboost.google/',
    provider: 'Google Cloud',
    domains: ['Cloud Computing', 'Data Engineering', 'DevOps'],
  },
  {
    id: 'docker-get-started',
    title: 'Docker Get Started',
    skill: 'Docker',
    level: 'Beginner',
    duration: '1 week',
    description: 'Official Docker tutorial for images, containers, and Compose.',
    url: 'https://docs.docker.com/get-started/',
    provider: 'Docker',
    domains: ['DevOps', 'Cloud Computing', 'Software Engineering', 'Data Engineering'],
  },
  {
    id: 'k8s-basics',
    title: 'Kubernetes Basics Tutorial',
    skill: 'Kubernetes',
    level: 'Intermediate',
    duration: '2 weeks',
    description: 'Official interactive Kubernetes tutorial for pods, deployments, and services.',
    url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
    provider: 'Kubernetes',
    domains: ['DevOps', 'Cloud Computing'],
  },
  {
    id: 'git-tutorial',
    title: 'Git Official Tutorial',
    skill: 'Git',
    level: 'Beginner',
    duration: '1 week',
    description: 'Official Git tutorial for commits, branches, and collaboration.',
    url: 'https://git-scm.com/docs/gittutorial',
    provider: 'Git',
    domains: ['Software Engineering', 'Web Development', 'DevOps', 'Other'],
  },
  {
    id: 'github-skills',
    title: 'GitHub Skills',
    skill: 'Git',
    level: 'Beginner',
    duration: '1 week',
    description: 'Interactive GitHub courses for pull requests, Actions, and collaboration.',
    url: 'https://skills.github.com/',
    provider: 'GitHub',
    domains: ['Software Engineering', 'DevOps', 'Web Development'],
  },
  {
    id: 'terraform-tutorials',
    title: 'HashiCorp Terraform Tutorials',
    skill: 'Infrastructure as Code',
    level: 'Intermediate',
    duration: '3 weeks',
    description: 'Official Terraform tutorials for provisioning cloud infrastructure as code.',
    url: 'https://developer.hashicorp.com/terraform/tutorials',
    provider: 'HashiCorp',
    domains: ['DevOps', 'Cloud Computing'],
  },
  {
    id: 'sqlbolt',
    title: 'SQLBolt',
    skill: 'SQL',
    level: 'Beginner',
    duration: '1 week',
    description: 'Interactive SQL lessons for querying, filtering, joining, and aggregating data.',
    url: 'https://sqlbolt.com/',
    provider: 'SQLBolt',
    domains: ['Data Science', 'Data Engineering', 'Software Engineering'],
  },
  {
    id: 'spark-docs',
    title: 'Apache Spark Documentation',
    skill: 'Apache Spark',
    level: 'Intermediate',
    duration: '3 weeks',
    description: 'Official Spark documentation and programming guide for large-scale data processing.',
    url: 'https://spark.apache.org/docs/latest/',
    provider: 'Apache Spark',
    domains: ['Data Engineering', 'Data Science'],
  },
  {
    id: 'airflow-tutorial',
    title: 'Apache Airflow Tutorial',
    skill: 'Data Pipelines',
    level: 'Intermediate',
    duration: '2 weeks',
    description: 'Official Airflow tutorial for DAGs, operators, and workflow scheduling.',
    url: 'https://airflow.apache.org/docs/apache-airflow/stable/tutorial.html',
    provider: 'Apache Airflow',
    domains: ['Data Engineering', 'DevOps'],
  },
  {
    id: 'cs50',
    title: 'CS50: Introduction to Computer Science',
    skill: 'Computer Science',
    level: 'Beginner',
    duration: '12 weeks',
    description: 'Harvard CS50 introductory computer science course.',
    url: 'https://cs50.harvard.edu/x/',
    provider: 'Harvard',
    domains: ['Software Engineering', 'Other'],
  },
  {
    id: 'linux-cli',
    title: 'Ubuntu Command Line Tutorial',
    skill: 'Linux',
    level: 'Beginner',
    duration: '1 week',
    description: 'Official Ubuntu tutorial for navigating the Linux command line.',
    url: 'https://ubuntu.com/tutorials/command-line-for-beginners',
    provider: 'Ubuntu',
    domains: ['DevOps', 'Cybersecurity', 'Cloud Computing', 'Software Engineering'],
  },
]

const KNOWN_URLS = new Set(RESOURCES.map((r) => r.url))

function normalizeUrl(url) {
  return new URL(url).href.replace(/\/$/, '')
}

export function findKnownByUrl(url) {
  if (!url || typeof url !== 'string') return null
  try {
    const normalized = normalizeUrl(url)
    const exact = RESOURCES.find((r) => normalizeUrl(r.url) === normalized)
    if (exact) return exact
    let best = null
    for (const resource of RESOURCES) {
      const known = normalizeUrl(resource.url)
      if (normalized === known || normalized.startsWith(`${known}/`) || known.startsWith(`${normalized}/`)) {
        if (!best || resource.url.length > best.url.length) best = resource
      }
    }
    return best
  } catch {
    return null
  }
}

export function isKnownResourceUrl(url) {
  return Boolean(findKnownByUrl(url))
}

export function findBestResource({ title = '', skill = '', domain = '' } = {}) {
  const haystack = `${title} ${skill}`.toLowerCase()
  let best = null
  let bestScore = -1

  for (const resource of RESOURCES) {
    let score = 0
    if (domain && resource.domains.includes(domain)) score += 2
    if (skill && resource.skill.toLowerCase() === skill.toLowerCase()) score += 6
    else if (skill && resource.skill.toLowerCase().includes(skill.toLowerCase())) score += 3
    else if (skill && skill.toLowerCase().includes(resource.skill.toLowerCase())) score += 2

    for (const word of title.toLowerCase().split(/\s+/)) {
      if (word.length > 3 && resource.title.toLowerCase().includes(word)) score += 2
    }
    if (haystack.includes(resource.skill.toLowerCase())) score += 1
    if (score > bestScore) {
      bestScore = score
      best = resource
    }
  }

  if (!best || bestScore < 2) {
    return RESOURCES.find((r) => r.domains.includes(domain)) || RESOURCES[0]
  }
  return best
}

export function resolveResource(item, domain) {
  const url = item?.url
  const known = findKnownByUrl(url)
  if (known) {
    return {
      title: item.title || known.title || 'Learning resource',
      skill: item.skill || known.skill || 'General',
      level: item.level || known.level || 'Beginner',
      duration: item.duration || known.duration || '2 weeks',
      description: item.description || known.description || '',
      why: item.why || item.reason || '',
      url: known.url || url,
      provider: known.provider || item.provider || '',
    }
  }

  const match = findBestResource({
    title: item?.title,
    skill: item?.skill,
    domain,
  })

  return {
    title: item?.title || match.title,
    skill: item?.skill || match.skill,
    level: item?.level || match.level,
    duration: item?.duration || match.duration,
    description: item?.description || match.description,
    why: item?.why || item?.reason || '',
    url: match.url,
    provider: match.provider,
  }
}

export function getResourcesForDomain(domain) {
  const list = RESOURCES.filter((r) => r.domains.includes(domain))
  return list.length ? list : RESOURCES.slice(0, 8)
}

export { KNOWN_URLS }
