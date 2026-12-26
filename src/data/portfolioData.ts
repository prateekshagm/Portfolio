export type SkillCategory = 'all' | 'ai-ml' | 'languages-web' | 'platforms-tools';

export type ProjectCategory = 'all' | 'ai-dl' | 'web-apps' | 'iot';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  application: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  roleLabel: string;
  summary: string;
  detailDescription: string;
  imageUrl: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  outcome: string;
}

export const HERO_VISUAL_URL = '/src/assets/images/hero_neural_optics_1798243089936.jpg';

export const PROFILE = {
  name: 'Prateeksha',
  headline: 'Aspiring AI Engineer',
  subtitle: 'BE Final Year Student | I build AI-powered web apps',
  about:
    "I'm a final year BE student and an aspiring AI Engineer. I build AI-powered applications using Python, Firebase, and modern AI tools. I'm looking for internship opportunities to learn, build real products, and grow with a team.",
  email: 'prateekshagm8@gmail.com',
  availability: 'Open to AI Engineer Internships',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages-web',
    categoryLabel: 'Languages & Web',
    application: 'Core language for deep learning pipelines, CNN training, and data processing.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'ai-ml',
    categoryLabel: 'AI & ML',
    application: 'Designing intelligent workflows and AI-assisted user experiences.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'ai-ml',
    categoryLabel: 'AI & ML',
    application: 'Building, training, and evaluating image recognition and neural models.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'platforms-tools',
    categoryLabel: 'Platforms & Tools',
    application: 'Authentication flows, user login management, and app data persistence.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'languages-web',
    categoryLabel: 'Languages & Web',
    application: 'Semantic, accessible document structure for responsive web applications.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'languages-web',
    categoryLabel: 'Languages & Web',
    application: 'Modern responsive layouts, clean dark UI theming, and smooth transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages-web',
    categoryLabel: 'Languages & Web',
    application: 'Interactive UI logic, state handling, and dynamic web application flows.',
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    category: 'ai-ml',
    categoryLabel: 'AI & ML',
    application: 'Crafting structured prompts for reliable, high-quality AI application outputs.',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'platforms-tools',
    categoryLabel: 'Platforms & Tools',
    application: 'Rapid prototyping and iteration of AI-powered web applications.',
  },
  {
    id: 'lovable',
    name: 'Lovable',
    category: 'platforms-tools',
    categoryLabel: 'Platforms & Tools',
    application: 'Accelerating full-stack UI prototyping and product iteration.',
  },
];

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'languages-web', label: 'Languages & Web' },
  { id: 'platforms-tools', label: 'Platforms & Tools' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'traffic-sign-cnn',
    index: '01',
    title: 'Traffic Sign Recognition using CNN',
    subtitle: 'Major Project · Deep Learning',
    category: 'ai-dl',
    categoryLabel: 'AI & Deep Learning',
    roleLabel: 'Major Project',
    summary:
      'My major project. Built a Convolutional Neural Network model to detect and recognize traffic signs from images using Python and Deep Learning. This helps in building smarter and safer self-driving systems.',
    detailDescription:
      'Designed and trained a Convolutional Neural Network (CNN) in Python to classify traffic signs from real-world road imagery. The pipeline prepares normalized image inputs, extracts hierarchical visual features through convolutional and pooling layers, and predicts traffic sign categories to support autonomous and driver-assistance perception.',
    imageUrl: '/src/assets/images/project_traffic_sign_cnn_1798243090290.jpg',
    imageAlt: 'Road intersection at dusk with stop and speed limit signs framed by subtle computer-vision detection guides',
    technologies: ['Python', 'Deep Learning', 'CNN', 'Computer Vision'],
    highlights: [
      'End-to-end image preprocessing and dataset normalization pipeline in Python.',
      'Convolutional Neural Network architecture tailored for multi-class traffic sign recognition.',
      'Built to support safer perception workflows for self-driving and driver-assistance systems.',
    ],
    outcome: 'Demonstrates applied deep learning engineering from image preprocessing to multi-class sign classification.',
  },
  {
    id: 'bhagavatam-gita-app',
    index: '02',
    title: 'Bhagavatam & Gita App',
    subtitle: 'AI Web App · Firebase',
    category: 'web-apps',
    categoryLabel: 'Web Apps',
    roleLabel: 'AI-Powered Application',
    summary:
      'An AI-based spiritual learning app with Firebase login, daily shlokas, and interactive home page for Bhagavatam and Bhagavad Gita content.',
    detailDescription:
      'A thoughtful spiritual learning web application combining AI-assisted exploration with structured daily reading. Users can authenticate securely through Firebase, revisit daily shlokas on an interactive home screen, and browse Bhagavatam and Bhagavad Gita content effortlessly on mobile and desktop.',
    imageUrl: '/src/assets/images/project_bhagavatam_gita_1798243091197.jpg',
    imageAlt: 'Ancient cloth-bound Sanskrit manuscript beside a warm brass oil lamp on dark slate stone',
    technologies: ['Artificial Intelligence', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Integrated Firebase Authentication for personalized user sign-in and returning sessions.',
      'Daily shloka feature designed to encourage calm, consistent spiritual study.',
      'Interactive home page organizing Bhagavatam and Bhagavad Gita learning paths.',
    ],
    outcome: 'Unites modern AI product design and Firebase authentication into an accessible daily reading experience.',
  },
  {
    id: 'habit-tracker-app',
    index: '03',
    title: 'Habit Tracker App',
    subtitle: 'Web App · Mobile-First UI',
    category: 'web-apps',
    categoryLabel: 'Web Apps',
    roleLabel: 'Product Build',
    summary:
      'A web app to track daily habits, maintain streaks, and stay consistent with goals. Built with a clean and mobile-friendly UI.',
    detailDescription:
      'A focused productivity web app centered on daily consistency. Users can log completed routines, monitor ongoing streaks, and review progress over time through an uncluttered, responsive interface crafted specifically for quick daily check-ins on phone and desktop.',
    imageUrl: '/src/assets/images/project_habit_tracker_1798243091540.jpg',
    imageAlt: 'Minimalist dark obsidian desk with a grid journal displaying checked squares, fountain pen, and ceramic mug',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    highlights: [
      'Daily habit check-in workflow designed for minimal friction and clear visual progress.',
      'Streak tracking to reinforce consistency across personal and learning goals.',
      'Mobile-friendly dark interface with generous spacing and clear touch targets.',
    ],
    outcome: 'Delivers a calm, practical personal tool emphasizing usability, mobile clarity, and consistent habit formation.',
  },
  {
    id: 'obstacle-avoidance-vehicle',
    index: '04',
    title: 'Obstacle Avoidance Smart Vehicle',
    subtitle: 'Mini Project · IoT & Robotics',
    category: 'iot',
    categoryLabel: 'IoT & Hardware',
    roleLabel: 'Mini Project',
    summary:
      'My mini project. An IoT-based smart vehicle model that detects obstacles in its path and automatically changes direction to avoid collision.',
    detailDescription:
      'An embedded IoT prototype that combines distance sensing with real-time directional control. As the smart vehicle moves forward, front-mounted obstacle detection continuously evaluates clearance and automatically alters the steering path to avoid collisions.',
    imageUrl: '/src/assets/images/project_smart_vehicle_iot_1798243092135.jpg',
    imageAlt: 'Matte-black autonomous robotic smart vehicle prototype with dual front ultrasonic sensors on a dark slate surface',
    technologies: ['IoT', 'Embedded Logic', 'Obstacle Sensors', 'Smart Systems'],
    highlights: [
      'Real-time obstacle detection scanning the path ahead of the vehicle chassis.',
      'Automated collision-avoidance logic that reroutes movement when barriers appear.',
      'Hands-on integration of sensors, hardware assembly, and directional motor control.',
    ],
    outcome: 'Connects sensor-driven hardware feedback with autonomous decision logic for collision-free navigation.',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-dl', label: 'AI & Deep Learning' },
  { id: 'web-apps', label: 'Web Apps' },
  { id: 'iot', label: 'IoT & Hardware' },
];
