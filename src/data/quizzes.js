function q(question, options, correctAnswer, difficulty, skill) {
  return { question, options, correctAnswer, difficulty, skill }
}

const AI_ML = [
  q(
    'Which Python data structure is ordered, mutable, and typically used to store a sequence of values?',
    ['Set', 'Tuple', 'List', 'Dictionary'],
    2,
    'beginner',
    'Python',
  ),
  q(
    'What is the average time complexity of looking up a key in a Python dictionary?',
    ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
    2,
    'beginner',
    'Programming',
  ),
  q(
    'In Pandas, what does a DataFrame primarily represent?',
    ['A single 1D array of numbers', 'A labeled two-dimensional table of data', 'A neural network layer', 'A compiled machine-learning model'],
    1,
    'beginner',
    'Pandas',
  ),
  q(
    'If a dataset has extreme outliers, which measure of central tendency is usually more robust?',
    ['Mean', 'Median', 'Range', 'Variance'],
    1,
    'intermediate',
    'Statistics',
  ),
  q(
    'In linear algebra, what is a vector in the context of machine learning features?',
    ['A scalar loss value', 'An ordered list of numbers representing a data point', 'A database table', 'A type of neural activation'],
    1,
    'intermediate',
    'Linear Algebra',
  ),
  q(
    'Which statement best describes supervised learning?',
    ['Learning patterns from unlabeled data only', 'Learning from input-output pairs with labeled targets', 'Randomly searching hyperparameters', 'Compressing data without a model'],
    1,
    'intermediate',
    'Machine Learning',
  ),
  q(
    'A model performs well on training data but poorly on new data. This is most likely:',
    ['Underfitting', 'Overfitting', 'Gradient explosion', 'Data leakage from the test set into training only'],
    1,
    'intermediate',
    'Model Evaluation',
  ),
  q(
    'What is the role of a hidden layer in a neural network?',
    ['To store the final class labels', 'To transform inputs into useful intermediate representations', 'To replace the loss function', 'To shuffle the training set'],
    1,
    'advanced',
    'Neural Networks',
  ),
  q(
    'What does backpropagation compute during neural network training?',
    ['The exact global minimum in one step', 'Gradients of the loss with respect to model parameters', 'The test-set accuracy', 'A random initialization of weights'],
    1,
    'advanced',
    'Deep Learning',
  ),
  q(
    'Why is a dataset typically split into train, validation, and test sets?',
    ['To make training slower on purpose', 'To tune models and then estimate generalization on unseen data', 'To increase overfitting', 'To avoid using a loss function'],
    1,
    'advanced',
    'Practical ML',
  ),
]

const DATA_SCIENCE = [
  q('Which language is most commonly used for data analysis notebooks and pandas/numpy workflows?', ['Java', 'Python', 'PHP', 'Ruby'], 1, 'beginner', 'Python'),
  q('What does SQL’s SELECT statement do?', ['Deletes rows', 'Retrieves rows from a table', 'Creates a machine learning model', 'Encrypts a database'], 1, 'beginner', 'SQL'),
  q('Which plot is most appropriate for the distribution of a single numeric variable?', ['Pie chart', 'Histogram', 'Sankey diagram', 'Gantt chart'], 1, 'beginner', 'Visualization'),
  q('A p-value is most accurately described as:', ['The probability that the alternative hypothesis is true', 'The probability of observing data at least as extreme, assuming the null hypothesis is true', 'The model accuracy', 'The correlation coefficient'], 1, 'intermediate', 'Statistics'),
  q('What is the main purpose of data cleaning?', ['To hide missing values from stakeholders', 'To correct errors, handle missing data, and make analysis reliable', 'To increase model depth', 'To replace SQL with Python'], 1, 'beginner', 'Data Wrangling'),
  q('Which join returns only rows with matching keys in both tables?', ['LEFT JOIN', 'FULL OUTER JOIN', 'INNER JOIN', 'CROSS JOIN'], 2, 'intermediate', 'SQL'),
  q('Feature scaling is important for which family of algorithms?', ['Decision trees only', 'Distance-based and gradient-based models such as KNN and logistic regression', 'Rule-based systems only', 'Hash functions'], 1, 'intermediate', 'Machine Learning'),
  q('Which metric is more appropriate for imbalanced classification than raw accuracy?', ['Number of trees', 'F1 score or precision/recall', 'Training time', 'File size'], 1, 'advanced', 'Model Evaluation'),
  q('A/B testing is primarily used to:', ['Train a neural network', 'Compare two variants using statistical evidence', 'Normalize a database', 'Compress images'], 1, 'intermediate', 'Experimentation'),
  q('Which statement about correlation is true?', ['Correlation always implies causation', 'Correlation measures association but does not prove causation', 'Correlation is only used in deep learning', 'Correlation replaces missing values'], 1, 'advanced', 'Statistics'),
]

const WEB = [
  q('What does HTML primarily define in a web page?', ['Visual animations only', 'The structure and content of the document', 'The database schema', 'The server operating system'], 1, 'beginner', 'HTML & CSS'),
  q('Which CSS property controls the space inside an element’s border?', ['margin', 'padding', 'z-index', 'display'], 1, 'beginner', 'HTML & CSS'),
  q('Which keyword declares a block-scoped variable in modern JavaScript?', ['var', 'let', 'static', 'def'], 1, 'beginner', 'JavaScript'),
  q('What does the DOM represent?', ['A CSS preprocessor', 'A tree-like representation of the HTML document', 'A SQL table', 'A Git commit'], 1, 'beginner', 'JavaScript'),
  q('What is the purpose of HTTP status code 404?', ['Success', 'Resource not found', 'Server authentication required', 'Redirect'], 1, 'beginner', 'Web Fundamentals'),
  q('In React, why is state used?', ['To store data that can change and trigger re-renders', 'To style components', 'To compile TypeScript', 'To configure DNS'], 0, 'intermediate', 'React'),
  q('What does `useEffect` typically help with?', ['Declaring CSS modules', 'Performing side effects such as fetching data', 'Creating SQL indexes', 'Minifying images'], 1, 'intermediate', 'React'),
  q('What is CORS designed to control?', ['CPU usage on the client', 'Which origins can read responses from a browser request', 'How CSS is cached', 'Python package versions'], 1, 'advanced', 'Web Fundamentals'),
  q('Which statement about REST APIs is accurate?', ['They always use GraphQL', 'They typically expose resources over HTTP with methods like GET and POST', 'They replace HTML', 'They cannot return JSON'], 1, 'intermediate', 'APIs'),
  q('What is a common reason to use a key prop when rendering lists in React?', ['To encrypt list items', 'To help React identify which items changed', 'To hide CSS', 'To skip JavaScript'], 1, 'advanced', 'React'),
]

const MOBILE = [
  q('Kotlin is the preferred language for native apps on which platform?', ['iOS', 'Android', 'Windows Phone only', 'WatchOS only'], 1, 'beginner', 'Android'),
  q('SwiftUI is primarily used to build UIs for:', ['Android Views', 'Apple platforms such as iOS', 'Kubernetes dashboards', 'Excel macros'], 1, 'beginner', 'iOS'),
  q('Flutter apps are primarily written in which language?', ['Java', 'Dart', 'Ruby', 'Go'], 1, 'beginner', 'Flutter'),
  q('What is an Activity in Android?', ['A SQL trigger', 'A screen/component that handles a user interaction and UI', 'A cloud function', 'A Git branch'], 1, 'intermediate', 'Android'),
  q('What does a mobile app’s lifecycle generally describe?', ['Only network retries', 'How the app/screen is created, paused, resumed, and destroyed', 'App Store pricing', 'Certificate pinning only'], 1, 'intermediate', 'Mobile Fundamentals'),
  q('Which storage option is commonly used for small key-value preferences on mobile?', ['Hadoop', 'SharedPreferences / UserDefaults', 'Apache Spark', 'Terraform state'], 1, 'intermediate', 'Mobile Fundamentals'),
  q('What is the main benefit of a responsive/adaptive mobile layout?', ['It increases APK size', 'It works well across different screen sizes', 'It removes the need for testing', 'It disables accessibility'], 1, 'intermediate', 'UI'),
  q('Push notifications typically require:', ['A device token/registration and a push service', 'A SQL JOIN', 'A CSS grid', 'A Jupyter notebook'], 0, 'advanced', 'Mobile Fundamentals'),
  q('What is a common reason to use an emulator/simulator?', ['To deploy to production users', 'To test the app without a physical device', 'To compile the Linux kernel', 'To train a neural net'], 1, 'beginner', 'Mobile Fundamentals'),
  q('Which practice improves mobile app security?', ['Storing API keys in client source code', 'Storing secrets on the server and using HTTPS', 'Disabling app updates', 'Allowing all ATS exceptions forever'], 1, 'advanced', 'Security'),
]

const CYBER = [
  q('What does CIA stand for in security?', ['Confidentiality, Integrity, Availability', 'Control, Identity, Access', 'Cipher, Inspection, Audit', 'Cloud, Internet, Access'], 0, 'beginner', 'Security Fundamentals'),
  q('Which attack tricks a user into revealing credentials via a fake site or message?', ['SQL injection', 'Phishing', 'DDoS', 'Buffer overflow'], 1, 'beginner', 'Security Fundamentals'),
  q('What is the main goal of hashing a password?', ['To encrypt it so it can be decrypted later', 'To store a one-way representation rather than the plaintext password', 'To speed up login', 'To generate CSS'], 1, 'intermediate', 'Application Security'),
  q('SQL injection exploits:', ['Unvalidated input concatenated into SQL queries', 'Weak Wi-Fi only', 'CSS specificity', 'GPU drivers'], 0, 'intermediate', 'Application Security'),
  q('What does HTTPS provide compared with HTTP?', ['Faster HTML parsing', 'Encryption and integrity for data in transit', 'Automatic load balancing', 'Free domain names'], 1, 'beginner', 'Network Security'),
  q('The OWASP Top 10 is:', ['A Linux distribution', 'A list of critical web application security risks', 'A cloud vendor', 'A hashing algorithm'], 1, 'intermediate', 'Application Security'),
  q('Principle of least privilege means:', ['Every user is an admin', 'Accounts get only the access they need', 'All ports should be open', 'Logs should be disabled'], 1, 'intermediate', 'Security Fundamentals'),
  q('A firewall is primarily used to:', ['Style web pages', 'Filter network traffic based on rules', 'Train classifiers', 'Compile Java'], 1, 'beginner', 'Network Security'),
  q('What is multi-factor authentication?', ['Using a long password only', 'Requiring additional evidence such as a phone code besides a password', 'A type of SQL index', 'A CSS layout'], 1, 'intermediate', 'Identity'),
  q('Which activity is part of responsible vulnerability discovery?', ['Exploiting systems without permission', 'Working within a bug bounty or authorized test scope', 'Publishing stolen data', 'Disabling logs on production'], 1, 'advanced', 'Security Practice'),
]

const CLOUD = [
  q('Which statement best describes IaaS?', ['A fully managed business application', 'Virtualized compute, storage, and networking that you configure', 'A CSS framework', 'A local IDE'], 1, 'beginner', 'Cloud Fundamentals'),
  q('Which service model typically provides a managed runtime where you deploy code without managing servers?', ['IaaS', 'PaaS', 'On-prem SAN', 'Bare metal only'], 1, 'beginner', 'Cloud Fundamentals'),
  q('What is a region in cloud platforms?', ['A single virtual machine', 'A geographic area with multiple data centers', 'A Python package', 'A Git tag'], 1, 'beginner', 'Cloud Fundamentals'),
  q('What is the main benefit of auto-scaling?', ['Fixed monthly cost regardless of traffic', 'Automatically adding/removing capacity based on demand', 'Deleting backups', 'Disabling monitoring'], 1, 'intermediate', 'Architecture'),
  q('An object storage service such as Amazon S3 is best for:', ['Running an operating system', 'Storing files/objects with high durability', 'Replacing DNS', 'Compiling C++'], 1, 'intermediate', 'AWS'),
  q('What does IAM typically control?', ['Image compression', 'Who can access which cloud resources', 'CSS animations', 'CPU microcode'], 1, 'intermediate', 'Identity'),
  q('A VPC is:', ['A virtual private network-like isolated network in the cloud', 'A JavaScript library', 'A type of neural net', 'A password manager'], 0, 'intermediate', 'Networking'),
  q('Which practice improves cloud reliability?', ['A single availability zone with no backups', 'Multi-AZ deployments and tested backups', 'Hard-coding secrets in AMIs', 'Turning off logs'], 1, 'advanced', 'Architecture'),
  q('What is the shared responsibility model?', ['The vendor is responsible for everything including your app code', 'Security is split between the cloud provider and the customer', 'Only the customer patches the hypervisor', 'No one patches anything'], 1, 'advanced', 'Cloud Fundamentals'),
  q('Infrastructure as Code is useful because it:', ['Hides infrastructure from version control', 'Lets you version, review, and repeat cloud provisioning', 'Replaces unit tests', 'Removes the need for IAM'], 1, 'advanced', 'Infrastructure as Code'),
]

const DEVOPS = [
  q('What is the primary purpose of version control?', ['Deploying Kubernetes automatically', 'Tracking changes to code over time', 'Styling CSS', 'Training models'], 1, 'beginner', 'Git'),
  q('CI (continuous integration) mainly means:', ['Never merging branches', 'Automatically building and testing changes frequently', 'Manual monthly releases only', 'Deleting tests'], 1, 'beginner', 'CI/CD'),
  q('A container image is:', ['A running process only', 'A packaged snapshot of an application and its dependencies', 'A physical server', 'A DNS record'], 1, 'beginner', 'Docker'),
  q('Kubernetes is primarily used to:', ['Write SQL queries', 'Orchestrate containers across a cluster', 'Design logos', 'Replace Git'], 1, 'intermediate', 'Kubernetes'),
  q('Infrastructure as Code tools such as Terraform help you:', ['Paint architecture diagrams only', 'Declare and provision infrastructure repeatably', 'Write frontend CSS', 'Generate quiz questions'], 1, 'intermediate', 'Infrastructure as Code'),
  q('What does a liveness probe typically check in Kubernetes?', ['Whether the app is still running and should be restarted if not', 'The cost of a VM', 'The Git commit message', 'The color of a button'], 0, 'advanced', 'Kubernetes'),
  q('Observability commonly includes:', ['Metrics, logs, and traces', 'Only CSS sourcemaps', 'Only product marketing', 'Only UML'], 0, 'intermediate', 'SRE'),
  q('Blue/green or canary deployments are used to:', ['Increase downtime', 'Release changes gradually and reduce risk', 'Delete databases', 'Skip testing'], 1, 'advanced', 'CI/CD'),
  q('Secrets such as API keys should be stored:', ['In Git history', 'In a secrets manager or CI secret store, not in source', 'In public READMEs', 'In client-side JavaScript comments'], 1, 'intermediate', 'Security'),
  q('What is the benefit of a rollback plan?', ['It guarantees zero bugs', 'You can restore a previous working version if a release fails', 'It replaces monitoring', 'It removes the need for backups'], 1, 'advanced', 'CI/CD'),
]

const DATA_ENG = [
  q('A data pipeline typically:', ['Only trains neural nets', 'Moves and transforms data from sources to destinations', 'Renders CSS', 'Compiles Java'], 1, 'beginner', 'Data Pipelines'),
  q('ETL stands for:', ['Extract, Transform, Load', 'Encode, Train, Learn', 'Event, Trace, Log', 'Error, Timeout, Latency'], 0, 'beginner', 'Data Pipelines'),
  q('SQL is most often used to:', ['Style web pages', 'Query and transform relational data', 'Train transformers', 'Design mobile icons'], 1, 'beginner', 'SQL'),
  q('A data warehouse is optimized for:', ['High-frequency row updates like an OLTP app', 'Analytical queries over large historical datasets', 'Mobile push notifications', 'CSS-in-JS'], 1, 'intermediate', 'Warehousing'),
  q('Apache Spark is commonly used for:', ['Distributed data processing', 'Writing iOS views', 'DNS routing', 'Password hashing only'], 0, 'intermediate', 'Apache Spark'),
  q('Airflow DAGs represent:', ['CSS grid layouts', 'Scheduled workflows of dependent tasks', 'A type of neural activation', 'A Kubernetes node pool'], 1, 'intermediate', 'Data Pipelines'),
  q('Partitioning large tables is useful because it can:', ['Always increase storage use with no benefit', 'Reduce the amount of data scanned by queries', 'Remove the need for keys', 'Disable backups'], 1, 'intermediate', 'Warehousing'),
  q('Schema evolution is a challenge when:', ['Source data structures change over time', 'You only have one CSV forever', 'You never ingest data', 'You use only static HTML'], 0, 'advanced', 'Data Modeling'),
  q('Data quality checks should typically run:', ['Never, to save cost', 'As part of pipelines before data is consumed downstream', 'Only after executives complain', 'Only in PowerPoint'], 1, 'advanced', 'Data Quality'),
  q('Which format is commonly used for efficient analytical storage?', ['Unstructured .txt only', 'Columnar formats such as Parquet', 'Animated GIFs', 'MP3'], 1, 'advanced', 'Data Engineering'),
]

const SOFTWARE = [
  q('What is an algorithm?', ['A CSS file', 'A step-by-step procedure to solve a problem', 'A database vendor', 'A cloud region'], 1, 'beginner', 'Computer Science'),
  q('What does Git help you do?', ['Train models', 'Track and collaborate on code changes', 'Host DNS', 'Compress images only'], 1, 'beginner', 'Git'),
  q('Big-O notation describes:', ['Memory brand names', 'How runtime or space grows with input size', 'CSS specificity', 'HTTP cookies'], 1, 'intermediate', 'Computer Science'),
  q('A unit test is intended to:', ['Verify a small piece of code in isolation', 'Replace production monitoring', 'Deploy Kubernetes', 'Generate UI mockups'], 0, 'beginner', 'Testing'),
  q('What is the main idea of DRY?', ['Repeat code everywhere', 'Avoid duplicating knowledge/logic unnecessarily', 'Disable reviews', 'Ship without tests'], 1, 'intermediate', 'Software Engineering'),
  q('REST APIs commonly communicate using:', ['SMTP only', 'HTTP and JSON', 'VGA cables', 'FTP exclusively'], 1, 'intermediate', 'APIs'),
  q('What is a race condition?', ['A CSS animation', 'A bug from incorrect ordering of concurrent operations', 'A type of join', 'A GPU architecture'], 1, 'advanced', 'Concurrency'),
  q('Encapsulation in object-oriented design means:', ['Hiding internal details behind a well-defined interface', 'Making every field public', 'Avoiding functions', 'Using only global variables'], 0, 'intermediate', 'Software Engineering'),
  q('Continuous integration helps catch defects by:', ['Delaying tests until yearly releases', 'Running automated checks on each change', 'Skipping code review', 'Removing linters'], 1, 'intermediate', 'Testing'),
  q('Technical debt is:', ['A bank loan for servers', 'The extra future cost of expedient but imperfect design choices', 'A Kubernetes object', 'A CSS variable'], 1, 'advanced', 'Software Engineering'),
]

const QUIZZES = {
  'Artificial Intelligence': AI_ML,
  'Machine Learning': AI_ML,
  'Data Science': DATA_SCIENCE,
  'Web Development': WEB,
  'Mobile Development': MOBILE,
  'Cybersecurity': CYBER,
  'Cloud Computing': CLOUD,
  DevOps: DEVOPS,
  'Data Engineering': DATA_ENG,
  'Software Engineering': SOFTWARE,
  Other: SOFTWARE,
}

export function getFallbackQuiz(domain) {
  const questions = QUIZZES[domain] || SOFTWARE
  return questions.map((item, index) => ({
    id: `q-${index + 1}`,
    ...item,
  }))
}
