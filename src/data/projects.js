export const projects = [
  {
    id: '01',
    title: 'EventEase',
    category: 'Full Stack / Event Management',
    status: 'Completed',
    description:
      'seamless event registration and check-in platform with automated workflows and attendance management.',
    tech: {
      frontend: ['EJS', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'MongoDB', 'Nodemailer'],
      devops: ['Render'],
    },
    features: [
      'QR code check-in and seat assignment',
      'Email notifications with QR passes',
      'Admin dashboard with CSV/Excel export',
    ],
    cover: 'from-[#fde047] via-[#ca8a04] to-[#1c1917]',
    image: '/project/eventease.png',
    live: 'https://eventease-xq0r.onrender.com/',
    github: 'https://github.com/shravanramakunja/EventEase',
  },
  {
    id: '02',
    title: 'CodeSage',
    category: 'AI / Developer Tools',
    status: 'Completed',
    description:
      'automated AI code review for GitHub pull requests, posted directly as PR comments.',
    tech: {
      frontend: ['Vanilla JS'],
      backend: ['FastAPI', 'Groq AI', 'GitHub API', 'Turso'],
      devops: ['Vercel'],
    },
    features: [
      'Reviews PRs automatically and comments inline',
      'GitHub App auth with webhook signature checks',
      'Review history in a Turso-backed dashboard',
    ],
    cover: 'from-[#3b82f6] via-[#1e3a8a] to-[#020617]',
    image: '/project/codesage.png',
    live: 'https://codeesage.vercel.app/',
    github: 'https://github.com/shravanramakunja/CodeSage',
  },
  {
    id: '03',
    title: 'CasualGPTx',
    category: 'AI / Machine Learning',
    status: 'Completed',
    description:
      'small GPT-style language model trained from scratch on Hugging Face datasets.',
    tech: {
      frontend: [],
      backend: ['Python', 'TensorFlow', 'SentencePiece', 'FastAPI'],
      devops: ['Hugging Face', 'CUDA / cuDNN'],
    },
    features: [
      'Mini transformer trained from scratch in TensorFlow',
      'Custom SentencePiece tokenizer',
      'CLI, FastAPI backend, and simple browser UI',
    ],
    cover: 'from-[#c084fc] via-[#6d28d9] to-[#0a0a0a]',
    image: '/project/casualgptx.png',
    live: null,
    github: 'https://github.com/shravanramakunja/CasualGPTx',
  },
  {
    id: '04',
    title: 'Vedanth',
    category: 'AI / Health Tech',
    status: 'Completed',
    description:
      'food analysis app with real-time nutrition chat and image recognition.',
    tech: {
      frontend: ['React', 'Vite', 'Tailwind CSS'],
      backend: ['Express', 'Groq AI', 'PostgreSQL'],
      devops: ['Neon DB'],
    },
    features: [
      'Analyze food photos with image recognition',
      'Real-time nutrition chat',
      'RAG search over documents with pgvector',
    ],
    cover: 'from-[#4ade80] via-[#059669] to-[#022c22]',
    image: '/project/vedanth.png',
    live: 'https://vedanth-six.vercel.app/',
    github: 'https://github.com/shravanramakunja/Vedanth',
  },
  {
    id: '05',
    title: 'SwitchBoard',
    category: 'Full Stack / EdTech',
    status: 'Ongoing',
    description:
      'full-stack web application for managing school attendance, timetables and academic operations.',
    tech: {
      frontend: ['React', 'Vite', 'Tailwind CSS'],
      backend: ['Node.js', 'Express', 'MongoDB', 'JWT Auth'],
      devops: [],
    },
    features: [
      'Attendance tracking with real-time reports',
      'Timetables and teacher management',
      'Role-based access for principals, teachers, and students',
    ],
    cover: 'from-[#38bdf8] via-[#1d4ed8] to-[#020617]',
    image: '/project/switchboard.png',
    live: 'https://switchboard.buildercentral.in/',
    github: null,
  },
];
