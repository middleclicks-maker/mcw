import {
  Bot,
  Brain,
  Cpu,
  GraduationCap,
  Handshake,
  Home,
  Layers,
  Lightbulb,
  Plane,
  Presentation,
  Radio,
  Rocket,
  ScanFace,
  School,
  ShieldCheck,
  Sprout,
  Target,
  Users,
  Wifi,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'

export const site = {
  name: 'MiddleClick',
  legal: 'MiddleClick · Future Learning & Innovation Labs',
  tagline: 'Think. Build. Innovate. Transform.',
  mission:
    'To democratise access to emerging technologies by making Artificial Intelligence, Computational Thinking, IoT, Robotics and Automation understandable, accessible and experiential for every learner.',
  belief:
    'Every student deserves the opportunity to become a creator of technology, not just a consumer of it.',
  email: 'hello@middleclick.in',
  domain: 'middleclick.in',
  location: 'Bhubaneswar, Odisha, India',
  channelName: 'Cygnimax NextGen',
  channelHandle: '@cygnimax',
  channelUrl: 'https://www.youtube.com/@cygnimax',
  responseTime: 'We respond within 24 hours',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/schools', label: 'For Schools' },
  { to: '/colleges', label: 'For Colleges' },
  { to: '/hub', label: 'Learning Hub' },
  { to: '/projects', label: 'What We Build' },
  { to: '/videos', label: 'Video Library' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const stats = [
  { value: '4', label: 'Technology domains' },
  { value: '8+', label: 'Live demo projects' },
  { value: '6+', label: 'Top schools engaged' },
  { value: '4', label: 'Age-based pathways' },
]

export const schoolsEngaged = [
  'KIIT International',
  'Sai International',
  'DPS Kalinga',
  'DAV Schools',
  'Xavier Schools',
  'Bhubaneswar',
]

export const gaps = [
  {
    today: 'Schools are introducing CT and AI',
    missing: 'Practical exposure and implementation support',
    provide: 'Curriculum-aligned experiential learning',
  },
  {
    today: 'Teachers have limited time and exposure',
    missing: 'Practical assistance and teacher enablement',
    provide: 'Expert-led demos, workshops and co-teaching',
  },
  {
    today: 'Students depend on online tutorials',
    missing: 'Physical access to projects and guidance',
    provide: 'In-person learning labs with real equipment',
  },
  {
    today: 'Students hear about AI, IoT and Robotics',
    missing: 'Experience building working systems',
    provide: 'Hands-on projects and challenges',
  },
  {
    today: 'Colleges teach technical subjects',
    missing: 'Integrated, applied project experience',
    provide: 'AI, IoT, robotics and automation labs',
  },
]

export const domains = [
  {
    id: 'ai',
    number: '01',
    title: 'Artificial Intelligence',
    tagline: 'Understand · Explore · Create',
    short: 'Understand, explore and create with AI.',
    description:
      'From image recognition to voice interaction — students learn how AI perceives the world and builds intelligent responses.',
    bullets: ['Computer Vision', 'Voice & NLP', 'Machine Learning', 'Generative AI'],
    image: '/images/ai-lab-desk.webp',
    icon: Brain,
    accent: 'from-emerald-brand/25 via-cyan-brand/10 to-transparent',
  },
  {
    id: 'iot',
    number: '02',
    title: 'IoT & Smart Systems',
    tagline: 'Connect · Sense · Respond',
    short: 'Connect devices and build intelligent systems.',
    description:
      'ESP32, Arduino, sensors and cloud dashboards — students build devices that sense the environment and respond intelligently.',
    bullets: ['ESP32 & Arduino', 'Sensor Networks', 'Cloud Dashboards', 'Smart Automation'],
    image: '/images/iot-dashboard.webp',
    icon: Wifi,
    accent: 'from-cyan-brand/25 via-emerald-brand/10 to-transparent',
  },
  {
    id: 'robotics',
    number: '03',
    title: 'Robotics',
    tagline: 'Design · Assemble · Program',
    short: 'Design, assemble and program robots.',
    description:
      'Line-following robots, obstacle avoidance, robotic arms — students move from concept to a working machine.',
    bullets: ['Autonomous Robots', 'Robotic Arms', 'Motion Control', 'Sensor Fusion'],
    image: '/images/line-follower.webp',
    icon: Bot,
    accent: 'from-violet-brand/25 via-cyan-brand/10 to-transparent',
  },
  {
    id: 'automation',
    number: '04',
    title: 'Automation & Drones',
    tagline: 'Explore · Navigate · Apply',
    short: 'Explore autonomous machines and real-world applications.',
    description:
      'Autonomous machines, drone principles, pick-and-place systems — real-world automation built from scratch.',
    bullets: ['Drone Principles', 'Autonomous Navigation', 'Industrial Automation', 'Smart Systems'],
    image: '/images/drone.webp',
    icon: Plane,
    accent: 'from-amber-400/20 via-cyan-brand/10 to-transparent',
  },
]

export const pathways = [
  {
    id: 'explorers',
    label: 'Classes III–V',
    title: 'Young Explorers',
    subtitle: 'Curiosity First',
    format: 'Activity-based weekend sessions',
    description:
      'For our youngest learners, the focus is exploration and creativity rather than complicated programming. Puzzles, visual AI experiments and simple robots build the foundation for a lifelong relationship with technology.',
    learn: [
      'Logical reasoning & patterns',
      'Block-based coding foundations',
      'Visual AI experiments',
      'Creative problem solving',
    ],
    builds: [
      'Simple animation stories',
      'Voice-triggered reactions',
      'Beginner robot moves',
    ],
    image: '/images/kids-with-robot.webp',
    icon: Lightbulb,
  },
  {
    id: 'innovators',
    label: 'Classes VI–VIII',
    title: 'Young Innovators',
    subtitle: 'Build to Understand',
    format: 'Weekly hands-on sessions',
    description:
      'Students move from exploring to building. Computational thinking becomes practical as they wire sensors, program microcontrollers and make their first autonomous behaviours.',
    learn: [
      'Computational thinking',
      'Sensors & microcontrollers',
      'AI experiments with data',
      'Robotics fundamentals',
    ],
    builds: [
      'Smart environment monitor',
      'Line-following robot',
      'Sensor-driven mini projects',
    ],
    image: '/images/kids-classroom-tech.webp',
    icon: Wrench,
  },
  {
    id: 'builders',
    label: 'Classes IX–XII',
    title: 'Future Builders',
    subtitle: 'Prototype Real Systems',
    format: 'Project-oriented learning batches',
    description:
      'Real development with Python, AI models, computer vision, IoT and automation. Students work in teams toward a working prototype they can demonstrate and defend.',
    learn: [
      'Python & AI/ML foundations',
      'Computer vision',
      'IoT & cloud dashboards',
      'Automation project cycles',
    ],
    builds: [
      'AI vision system',
      'Smart irrigation system',
      'Voice-controlled home automation',
    ],
    image: '/images/ai-vision-laptop.webp',
    icon: Rocket,
  },
  {
    id: 'college',
    label: 'College Students',
    title: 'College Innovators',
    subtitle: 'Industry-Ready Innovation',
    format: 'Short-term workshops and capstone projects',
    description:
      'Advanced AI applications, embedded systems, robotics and applied project development. Programmes are designed around real-world problem statements and industry expectations.',
    learn: [
      'Applied AI & embedded systems',
      'Robotics integration',
      'Industry-oriented automation',
      'Capstone project delivery',
    ],
    builds: [
      'AI application lab builds',
      'Robotic arm automation',
      'Intelligent waste segregation',
    ],
    image: '/images/students-expo.webp',
    icon: GraduationCap,
  },
]

export const projects = [
  {
    id: 'ai-vision',
    title: 'AI Vision System',
    tagline: 'See, recognise and respond',
    categories: ['AI'],
    level: 'Intermediate',
    audience: 'Classes IX–XII · College',
    description:
      'A computer vision system that recognises objects, classifies images and reacts to gestures. Students train a simple model and watch their data change what the system sees.',
    tech: ['Python', 'OpenCV', 'Transfer learning', 'Camera module'],
    outcomes: [
      'How a model learns from labelled data',
      'Image classification in practice',
      'Real-time inference and feedback loops',
    ],
    image: '/images/face-detection.webp',
    icon: ScanFace,
  },
  {
    id: 'environment-monitor',
    title: 'Smart Environment Monitor',
    tagline: 'Sense the world, live',
    categories: ['IoT'],
    level: 'Beginner',
    audience: 'Classes VI–XII',
    description:
      'A network of sensors that streams temperature, humidity and air quality data to a live cloud dashboard. Students learn how physical signals become digital insight.',
    tech: ['ESP32', 'DHT11 / MQ sensors', 'Cloud dashboard', 'Wi-Fi'],
    outcomes: [
      'Reading and calibrating sensors',
      'Publishing data to the cloud',
      'Designing a live monitoring dashboard',
    ],
    image: '/images/iot-dashboard.webp',
    icon: Radio,
  },
  {
    id: 'autonomous-robot',
    title: 'Autonomous Robot',
    tagline: 'Follows lines, avoids obstacles',
    categories: ['Robotics'],
    level: 'Intermediate',
    audience: 'Classes VI–XII',
    description:
      'A wheeled robot that follows a line and dodges obstacles using IR and ultrasonic sensors. Students predict, test and modify its behaviour in real time.',
    tech: ['Arduino', 'IR sensors', 'Ultrasonic sensor', 'Motor driver'],
    outcomes: [
      'Sensor thresholds and decision logic',
      'Motor control and calibration',
      'Iterative testing of behaviour',
    ],
    image: '/images/line-follower.webp',
    icon: Bot,
  },
  {
    id: 'robotic-arm',
    title: 'Robotic Arm',
    tagline: 'Pick, place, repeat',
    categories: ['Robotics', 'Automation'],
    level: 'Advanced',
    audience: 'Classes IX–XII · College',
    description:
      'A multi-axis robotic arm that performs pick-and-place operations. Students explore kinematics, control logic and automation sequences.',
    tech: ['Servo control', 'Kinematics', 'Arduino / ESP32', 'Sequence logic'],
    outcomes: [
      'Joint control and movement planning',
      'Repeatable automation sequences',
      'Design for a real handling task',
    ],
    image: '/images/robotic-arm.webp',
    icon: Workflow,
  },
  {
    id: 'smart-irrigation',
    title: 'Smart Irrigation System',
    tagline: 'Water only when needed',
    categories: ['IoT', 'Automation'],
    level: 'Intermediate',
    audience: 'Classes VI–XII',
    description:
      'A system that senses soil moisture and waters plants automatically — with remote control through an IoT dashboard. A real-world solution for agriculture.',
    tech: ['Soil moisture sensor', 'ESP32', 'Relay & pump', 'IoT dashboard'],
    outcomes: [
      'Closed-loop automation',
      'Threshold-based control',
      'Remote monitoring and override',
    ],
    image: '/images/irrigation.webp',
    icon: Sprout,
  },
  {
    id: 'mini-drone',
    title: 'Mini Drone',
    tagline: 'Principles of flight',
    categories: ['Automation'],
    level: 'Advanced',
    audience: 'Classes IX–XII · College',
    description:
      'A controlled demonstration of drone principles — flight dynamics, controls and autonomous navigation concepts. Operated in a safe, supervised environment.',
    tech: ['Flight dynamics', 'IMU & control loops', 'Propeller safety', 'Simulation'],
    outcomes: [
      'How drones stay airborne and stable',
      'Role of sensors in flight control',
      'Safe operating practice and regulation',
    ],
    image: '/images/drone.webp',
    icon: Plane,
  },
  {
    id: 'voice-home',
    title: 'Voice-Controlled Home Automation',
    tagline: 'Talk to your home',
    categories: ['AI', 'Automation'],
    level: 'Advanced',
    audience: 'Classes IX–XII · College',
    description:
      'A voice assistant that controls lights, fans and appliances. Students combine speech recognition with relay control to build a smart home experience.',
    tech: ['Speech recognition', 'Relay module', 'ESP32', 'Command mapping'],
    outcomes: [
      'Speech-to-command pipelines',
      'Safe switching of mains appliances',
      'Designing a usable voice interface',
    ],
    image: '/images/smart-home-phone.webp',
    icon: Home,
  },
  {
    id: 'waste-segregation',
    title: 'Intelligent Waste Segregation',
    tagline: 'Sort smart, not hard',
    categories: ['AI', 'Robotics'],
    level: 'Advanced',
    audience: 'Classes IX–XII · College',
    description:
      'An AI-powered system that identifies and sorts waste into categories — wet, dry, recyclable. A real prototype for a cleaner campus.',
    tech: ['Image classification', 'Servo sorting', 'Microcontroller', 'Sustainability'],
    outcomes: [
      'Training a classifier on real categories',
      'Mechatronics integration',
      'Solving a campus-level problem',
    ],
    image: '/images/waste-sorting.webp',
    icon: Layers,
  },
]

export const projectFilters = ['All', 'AI', 'IoT', 'Robotics', 'Automation']

export const videoCategories = [
  'All Videos',
  'AI Explorations',
  'Robotics Workshop',
  'IoT & Electronics',
  'Drone Technology',
  'Student Innovation',
  'Technology Tutorials',
]

export const videos = [
  {
    id: 'ai-object-recognition',
    title: 'AI Object Recognition Demo',
    category: 'AI Explorations',
    duration: '8 min',
    audience: 'Classes IX–XII',
    description: 'Watch a live AI model recognise and classify objects in real time.',
    youtubeId: null,
  },
  {
    id: 'line-following-robot',
    title: 'Build a Line-Following Robot',
    category: 'Robotics Workshop',
    duration: '14 min',
    audience: 'Classes VI–XII',
    description:
      'Step-by-step assembly and programming of an autonomous line follower.',
    youtubeId: null,
  },
  {
    id: 'esp32-sensors',
    title: 'ESP32 Smart Sensor Setup',
    category: 'IoT & Electronics',
    duration: '11 min',
    audience: 'Classes IX–XII',
    description:
      'Connect sensors to the cloud and build a live monitoring dashboard.',
    youtubeId: null,
  },
  {
    id: 'drone-principles',
    title: 'Drone Flight Principles',
    category: 'Drone Technology',
    duration: '9 min',
    audience: 'Classes IX–XII',
    description:
      'How drones stay airborne, navigate and the concepts behind autonomous flight.',
    youtubeId: null,
  },
  {
    id: 'voice-automation',
    title: 'Voice-Controlled Automation',
    category: 'Student Innovation',
    duration: '6 min',
    audience: 'Classes IX–XII',
    description:
      'A student-built system that controls home appliances with voice commands.',
    youtubeId: null,
  },
  {
    id: 'python-basics',
    title: 'Getting Started with Python',
    category: 'Technology Tutorials',
    duration: '18 min',
    audience: 'Classes VI–X',
    description:
      'A beginner-friendly introduction to Python for AI and robotics projects.',
    youtubeId: null,
  },
  {
    id: 'image-classification',
    title: 'Image Classification with AI',
    category: 'AI Explorations',
    duration: '12 min',
    audience: 'Classes IX–XII',
    description:
      'Train your first image classifier and understand how AI learns.',
    youtubeId: null,
  },
  {
    id: 'robotic-arm-build',
    title: 'Robotic Arm Pick-and-Place',
    category: 'Robotics Workshop',
    duration: '15 min',
    audience: 'Classes IX–XII',
    description:
      'Program a robotic arm to perform automated pick-and-place operations.',
    youtubeId: null,
  },
  {
    id: 'blynk-dashboard',
    title: 'Blynk IoT Dashboard Build',
    category: 'IoT & Electronics',
    duration: '13 min',
    audience: 'Classes IX–XII',
    description:
      'Create a beautiful IoT dashboard to control and monitor your devices.',
    youtubeId: null,
  },
  {
    id: 'sensor-to-system',
    title: 'From Sensor to Smart System',
    category: 'Technology Tutorials',
    duration: '10 min',
    audience: 'Classes VI–XII',
    description:
      'Follow a signal from a sensor to a decision, and see a device respond.',
    youtubeId: null,
  },
]

export const hubZones = [
  {
    title: 'AI Discovery Zone',
    items: ['AI applications', 'Computer vision', 'Voice recognition', 'ML experiments'],
    icon: Brain,
    image: '/images/ai-lab-desk.webp',
  },
  {
    title: 'Robotics & Automation Zone',
    items: ['Robot assembly', 'Robotic arms', 'Autonomous movement', 'Automation builds'],
    icon: Bot,
    image: '/images/robot-maze.webp',
  },
  {
    title: 'IoT & Electronics Zone',
    items: ['ESP32 & Arduino', 'Sensors & controllers', 'Cloud dashboards', 'Circuit design'],
    icon: Cpu,
    image: '/images/electronics-bench.webp',
  },
  {
    title: 'Drone Discovery Zone',
    items: ['Drone technology', 'Flight simulation', 'Controlled demos', 'Navigation concepts'],
    icon: Plane,
    image: '/images/drone-controller.webp',
  },
  {
    title: 'Innovation & Project Zone',
    items: ['Student projects', 'Team assignments', 'Experimentation', 'Exhibitions'],
    icon: Lightbulb,
    image: '/images/makerspace.webp',
  },
]

export const hubFacility = [
  { value: '15–20', label: 'Student workstations' },
  { value: '5', label: 'Specialised lab zones' },
  { value: 'Shared', label: 'Demo equipment & project benches' },
]

export const expansion = [
  { city: 'Bhubaneswar', phase: 'Launching', status: 'now' },
  { city: 'Cuttack', phase: 'Phase 2', status: 'next' },
  { city: 'Puri', phase: 'Phase 2', status: 'next' },
  { city: 'Khordha', phase: 'Phase 2', status: 'next' },
  { city: 'Rourkela', phase: 'Phase 3', status: 'later' },
  { city: 'Sambalpur', phase: 'Phase 3', status: 'later' },
  { city: 'Berhampur', phase: 'Phase 3', status: 'later' },
]

export const experienceDay = {
  title: 'Future Tech Experience Day',
  subtitle: 'Think. Experiment. Build. Innovate.',
  specs: [
    { label: 'Duration', value: '2–2.5 hrs' },
    { label: 'Audience', value: 'Classes VI–XII' },
    { label: 'Format', value: 'Live demos + activities' },
    { label: 'Delivery', value: 'In-person at your school' },
  ],
  programme: [
    {
      time: '0–15 min',
      title: 'Welcome & Mission',
      detail: 'Future technology and what students will experience today.',
    },
    {
      time: '15–45 min',
      title: 'AI Live Demonstrations',
      detail: 'Object recognition, image classification, voice interaction.',
    },
    {
      time: '45–75 min',
      title: 'IoT & Smart Automation',
      detail: 'Live smart irrigation and IoT dashboard operations.',
    },
    {
      time: '75–110 min',
      title: 'Robotics & Drone Showcase',
      detail: 'Line-following robots, robotic arms, autonomous drones.',
    },
    {
      time: '110–130 min',
      title: 'Student Mini Challenges',
      detail: 'Hands-on experiments and behaviour-tuning activities.',
    },
    {
      time: '130–150 min',
      title: 'Innovation Opportunities & Close',
      detail: 'What students can build next — and how MiddleClick supports them.',
    },
  ],
}

export const partnershipModel = [
  {
    title: 'Discovery Seminar',
    detail: 'Live technology demonstration to ignite curiosity.',
    icon: Presentation,
  },
  {
    title: 'Technology Workshop',
    detail: 'Hands-on student activities with real equipment.',
    icon: Wrench,
  },
  {
    title: 'Innovation Club',
    detail: 'Weekly guided sessions for student innovators.',
    icon: Users,
  },
  {
    title: 'Project Programme',
    detail: 'Students build working prototypes over 4–6 weeks.',
    icon: Workflow,
  },
  {
    title: 'Teacher Enablement',
    detail: 'Practical orientation and teaching resources.',
    icon: GraduationCap,
  },
  {
    title: 'Annual Innovation Day',
    detail: 'Student project exhibition and innovation challenges.',
    icon: Rocket,
  },
]

export const engagementSteps = [
  {
    step: '01',
    title: 'Introduction meeting',
    detail:
      'Meet the Principal, Vice Principal, Computer Science/AI faculty or STEM/ATL coordinator. Explain the mission and show a short project demonstration.',
  },
  {
    step: '02',
    title: 'In-school Experience Day',
    detail:
      'Conduct the first experiential seminar. Let students and teachers interact with the projects.',
  },
  {
    step: '03',
    title: 'School-specific pilot',
    detail:
      'Offer a structured four-to-six-week programme covering selected technology domains.',
  },
  {
    step: '04',
    title: 'Long-term engagement',
    detail:
      'Introduce weekly sessions, student innovation clubs, project exhibitions and teacher support.',
  },
]

export const collegeProgrammes = [
  {
    title: 'Specialised Workshops',
    detail:
      'Intensive, advanced-topic workshops on AI applications, embedded systems, robotics and automation.',
    icon: Wrench,
  },
  {
    title: 'Innovation Challenges',
    detail:
      'Time-bound innovation challenges that put student teams through real-world problem solving.',
    icon: Target,
  },
  {
    title: 'Project Development',
    detail:
      'Guided capstone and project development support from concept to working prototype.',
    icon: Workflow,
  },
  {
    title: 'AI Application Labs',
    detail:
      'Dedicated AI application labs where students build and deploy working ML solutions.',
    icon: Brain,
  },
  {
    title: 'Embedded Systems',
    detail:
      'Hands-on embedded systems design — from microcontroller programming to integration.',
    icon: Cpu,
  },
  {
    title: 'Industry-Oriented Automation',
    detail:
      'Industry-grade automation projects bridging academic theory and workplace reality.',
    icon: Zap,
  },
]

export const team = [
  {
    initial: 'M',
    name: 'Manas',
    role: 'Technology & AI Leadership',
    bio: 'Leads AI and Computer Science programme architecture, technical demonstrations, learning pathways and overall mission leadership for MiddleClick.',
    areas: [
      'AI & CS Programme Architecture',
      'Technical Demonstrations',
      'Learning Pathways',
      'Mission Leadership',
    ],
  },
  {
    initial: 'T',
    name: 'Tanmaya',
    role: 'Learning & Innovation',
    bio: 'Drives robotics builds, project development and student engagement. Coordinates day-to-day programme delivery and operational excellence.',
    areas: [
      'Robotics & Project Development',
      'Programme Delivery',
      'Student Engagement',
      'Operational Coordination',
    ],
  },
  {
    initial: 'S',
    name: 'Siba Prasad',
    role: 'Industry & Infrastructure',
    bio: 'Brings 15+ years of professional experience in the power-sector environment — adding perspective on electrical systems, energy, infrastructure and real-world automation.',
    areas: [
      'Electrical & Energy Systems',
      'Infrastructure Perspective',
      'Automation Insight',
      'Real-World Applications',
    ],
    note: "Siba Prasad's professional association is described accurately and does not imply an official institutional endorsement.",
  },
]

export const roadmap = [
  {
    window: 'Days 1–15',
    title: 'Establish the identity',
    items: [
      'Finalise brand identity, logo and tagline',
      'Develop the MiddleClick website',
      'Organise Cygnimax NextGen videos into playlists',
      'Prepare founder profiles and school presentation',
      'Finalise six to eight demonstration projects',
    ],
  },
  {
    window: 'Days 16–30',
    title: 'Start school outreach',
    items: [
      'Approach KIIT International, Sai International and DPS Kalinga',
      'Meet interested teachers at DAV and Xavier schools',
      'Present the mission and demonstrate projects',
      'Secure the first two or three seminar engagements',
    ],
  },
  {
    window: 'Days 31–60',
    title: 'Conduct the first demonstrations',
    items: [
      'Run the Future Tech Experience Days',
      'Collect feedback from students, teachers and leadership',
      'Publish selected demonstration videos',
      'Finalise the Bhubaneswar hub location and equipment',
    ],
  },
  {
    window: 'Days 61–90',
    title: 'Start structured learning',
    items: [
      'Launch the first weekend batches',
      'Start four-to-six-week school pilots',
      'Introduce the student innovation club model',
      'Organise the first project showcase',
    ],
  },
]

export const contactInterests = [
  'School partnership / seminar',
  'Learning hub admissions',
  'College programme',
  'Project demonstration',
  'General enquiry',
]

export const contactRoles = [
  'School leader / Principal',
  'Teacher / Faculty',
  'Parent / Student',
  'College representative',
  'Other',
]

export const brandAssets = [
  {
    name: 'MiddleClick',
    role: 'Primary brand',
    detail:
      'Future Learning & Innovation Labs · middleclick.in — the organisation, learning programmes, physical hubs, school partnerships and college engagements.',
    icon: School,
  },
  {
    name: 'Cygnimax NextGen',
    role: 'Digital learning channel',
    detail:
      'YouTube: @cygnimax · Think. Build. Code. Create. — videos, demonstrations, tutorials, project showcases, learning resources and community outreach.',
    icon: Radio,
  },
]

export const valuePillars = [
  {
    title: 'Curriculum-aligned',
    detail:
      'Mapped to the CBSE Computational Thinking & AI curriculum for Classes III–VIII, and extended into applied technology.',
    icon: ShieldCheck,
  },
  {
    title: 'Project-first',
    detail:
      'Students finish with something they have built — not just a certificate. Every pathway ends in a working prototype.',
    icon: Workflow,
  },
  {
    title: 'Teacher-complementary',
    detail:
      'We do not replace teachers. We add specialised practical facilitation, equipment and learning support.',
    icon: Handshake,
  },
]
