// Portfolio content - Customize this file with your information

export const personalInfo = {
  name: 'Sagiv Levi',
  title: 'Fullstack Developer',
  email: 'sagivlevi1509@gmail.com',
  location: 'Israel',
  bio: 'Passionate fullstack developer with expertise in building scalable web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.',
  resumeUrl: '#' // Add link to your resume
};

export const aboutContent = {
  introduction: `I'm a fullstack developer with a strong foundation in both frontend and backend technologies.
  With several years of experience, I've worked on diverse projects ranging from e-commerce platforms
  to real-time collaboration tools.`,

  expertise: [
    {
      title: 'Frontend Development',
      description: 'Creating responsive and intuitive user interfaces with modern frameworks and best practices.'
    },
    {
      title: 'Backend Development',
      description: 'Building robust APIs and server-side applications with focus on performance and scalability.'
    },
    {
      title: 'Database Design',
      description: 'Designing efficient database schemas and optimizing queries for better performance.'
    },
    {
      title: 'DevOps & Deployment',
      description: 'Implementing CI/CD pipelines and managing cloud infrastructure for seamless deployments.'
    }
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University Name',
      year: '2020',
      description: 'Relevant coursework in algorithms, data structures, and software engineering.'
    }
  ]
};

export const projects = [
  {
    id: 2,
    title: 'IoT Anomalies Detector',
    description: 'Detect IoT devices and report anomalies in real-time using cloud AI Agent and ChatGPT API.',
    longDescription: 'Developed a real-time IoT anomalies detection system that monitors device behavior and identifies potential issues using ChatGPT API.',
    image: '/images/projects/iot-anomalies-detector.png',
    technologies: ['Python', 'FastAPI', 'Kafka', 'Redis', 'ChatGPT API', 'Docker', 'AWS', 'React'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/slevi-1509/IoT-Anomalies-Detector.git',
    featured: true
  },
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with product management and shopping cart.',
    longDescription: 'Built a comprehensive e-commerce solution from scratch, handling everything from product catalog to order processing with inventory management.',
    image: 'https://via.placeholder.com/600x400?text=E-Commerce+Platform',
    technologies: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/slevi-1509/React-eCommerse.git',
    featured: true
  },
  {
    id: 3,
    title: 'Projector Manager',
    description: 'A small utility program that connects to a projector (with ethernet connection) and can check the status, turn on and off.',
    longDescription: 'A small utility program that connects to a projector (with ethernet connection) and can check status, turn on and off.',
    image: '/images/projects/projectors-manager.png',
    technologies: ['Python', 'Tkinter', 'Sockets', 'PJLink protocol'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/slevi-1509/ProjectorManager.git',
    featured: false
  },
  {
    id: 4,
    title: 'Friends Platform',
    description: 'A social media platform for connecting with friends, uploads posts and chatting.',
    longDescription: 'Uses socket.io for real-time chatting and notifications, allows users to upload posts, comment, like, and connect to new friends.',
    image: 'https://via.placeholder.com/600x400?text=Friends+Platform',
    technologies: ['Node.js', 'MongoDB', 'Socket.io', 'React'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/slevi-1509/Fullstack-Project.git',
    featured: false
  }
];

export const skills = {
  'Frontend': [
    { name: 'React', level: 90 },
    { name: 'JavaScript/TypeScript', level: 85 },
    { name: 'HTML5/CSS3', level: 90 },
    { name: 'Redux', level: 75 },
    { name: 'Next.js', level: 80 },
    { name: 'Vue.js', level: 70 }
  ],
  'Backend': [
    { name: 'Node.js', level: 85 },
    { name: 'Express', level: 85 },
    { name: 'Python', level: 75 },
    { name: 'Django', level: 70 },
    { name: 'REST APIs', level: 90 },
    { name: 'GraphQL', level: 65 }
  ],
  'Database': [
    { name: 'MongoDB', level: 80 },
    { name: 'PostgreSQL', level: 85 },
    { name: 'MySQL', level: 75 },
    { name: 'Redis', level: 65 },
    { name: 'Firebase', level: 70 }
  ],
  'Tools & Others': [
    { name: 'Git/GitHub', level: 90 },
    { name: 'Docker', level: 70 },
    { name: 'AWS', level: 65 },
    { name: 'CI/CD', level: 70 },
    { name: 'Jest/Testing', level: 75 },
    { name: 'Webpack', level: 65 }
  ]
};

export const socialLinks = {
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
  email: 'your.email@example.com'
};
