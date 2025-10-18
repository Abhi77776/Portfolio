import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { 
  User, 
  Github, 
  Briefcase, 
  Mail, 
  Code, 
  Award,
  Linkedin,
  FileText,
  GraduationCap
} from 'lucide-react'
import './App.css'

const sections = [
  {
    id: 'about',
    name: 'Profile',
    icon: User,
    color: '#3b82f6',
    content: {
      title: 'Profile',
      description: 'Aspiring Computer Science student seeking an entry-level role to build on academic and project experience, with a focus on learning and contributing effectively to real-world software development tasks.',
      details: [
        'Full-stack Developer',
        'IoT & Android Development',
        'Problem Solver',
        'Quick Learner'
      ]
    }
  },
  {
    id: 'education',
    name: 'Education',
    icon: GraduationCap,
    color: '#8b5cf6',
    content: {
      title: 'Education',
      description: 'Academic background in Computer Science with strong foundation in programming and software development.',
      details: [
        "Master's in Computer Application (M.C.A) - 2023, Pursuing | J.N.N.C.E - Shivamogga",
        "Bachelor's of Science (BSc) - September 2023 | 7 CGPA | SAC - Nagamangala",
        'P.U.C | P.C.M.B - March 2019 | 59.16%',
        'S.S.L.C - April 2017 | 64.54% | Rotary High School - Nagamangala'
      ]
    }
  },
  {
    id: 'skills',
    name: 'Skills',
    icon: Code,
    color: '#06b6d4',
    content: {
      title: 'Technical Skills',
      description: 'Proficient in multiple programming languages, frameworks, and development tools for building modern applications.',
      details: [
        'Programming: Python, Java',
        'Frontend: HTML, CSS, JavaScript',
        'Backend: Django',
        'Mobile: Android (Java)',
        'Database: PostgreSQL, SQLite',
        'Tools: Git, Postman, MS Office'
      ]
    }
  },
  {
    id: 'experience',
    name: 'Experience',
    icon: Award,
    color: '#10b981',
    content: {
      title: 'Experience & Internships',
      description: 'Hands-on experience in full-stack development, IoT systems, and Android application development.',
      details: [
        'Software Developer Intern @ TechCiti Software (Nov 2024 - Jan 2025)',
        'Full-stack Banking Transaction project using Python & Django',
        'Database design, API development & deployment',
        'Gained practical experience in secure web applications'
      ]
    }
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: Briefcase,
    color: '#f59e0b',
    content: {
      title: 'Featured Projects',
      description: 'Real-world projects demonstrating full-stack development, IoT integration, and mobile app development skills.',
      details: [
        'IoT Smart Ambulance Traffic Management (Jan-Mar 2025)',
        'Complaint Raiser for Municipality - Full-Stack & Android (Aug-Oct 2024)',
        'RFID-based traffic control system',
        'Django web portal with Android app integration'
      ]
    }
  },
  {
    id: 'contact',
    name: 'Contact',
    icon: Mail,
    color: '#ef4444',
    content: {
      title: 'Get In Touch',
      description: "Let's connect! I'm open to opportunities, collaborations, and discussions about software development.",
      details: [
        '📧 abhishek73692@gmail.com',
        '📱 8073027375',
        '📍 Nagamangala, India - 571432',
        '💼 Open to entry-level opportunities',
        '🚀 Ready to contribute and learn'
      ]
    }
  }
]

function App() {
  const [activeSection, setActiveSection] = useState(sections[0])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const iconRefs = useRef([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    iconRefs.current.forEach((iconRef, index) => {
      if (!iconRef) return

      const rect = iconRef.getBoundingClientRect()
      const iconCenterX = rect.left + rect.width / 2
      const iconCenterY = rect.top + rect.height / 2

      const deltaX = mousePosition.x - iconCenterX
      const deltaY = mousePosition.y - iconCenterY
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
      
      // Calculate angle in degrees
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI)

      // Calculate proximity (0 to 1, where 1 is very close)
      const maxDistance = 300
      const proximity = Math.max(0, 1 - distance / maxDistance)

      // Apply rotation and scale based on proximity
      gsap.to(iconRef, {
        rotation: angle + 90, // +90 to point upward by default
        scale: 1 + proximity * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      })

      // Add glow effect when close
      if (proximity > 0.5) {
        iconRef.style.filter = `drop-shadow(0 0 ${proximity * 20}px ${sections[index].color})`
      } else {
        iconRef.style.filter = 'none'
      }
    })
  }, [mousePosition])

  const handleIconClick = (section) => {
    setActiveSection(section)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden relative">
      {/* Animated blob shapes */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-purple-400 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        animate={{
          x: [0, -50, 0],
          y: [0, -50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Header Navigation */}
      <header className="relative z-20 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            className="text-2xl font-bold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-gray-900">Abhishek</span>
            <span className="text-blue-500">P</span>
            <span className="text-cyan-500">.</span>
          </motion.div>
          
          <motion.nav 
            className="hidden md:flex gap-8 items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {sections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section)}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                  activeSection.id === section.id ? 'text-blue-500' : 'text-gray-700'
                }`}
              >
                {section.name}
              </button>
            ))}
          </motion.nav>

          <motion.div 
            className="flex gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a href="https://linkedin.com/in/abhishek" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-500 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/abhishek" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-500 transition-colors">
              <Github size={20} />
            </a>
            <a href="mailto:abhishek73692@gmail.com" className="text-gray-700 hover:text-blue-500 transition-colors">
              <Mail size={20} />
            </a>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-200px)]">
          {/* Left side - Hero Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-gray-600 mb-4 text-lg">Hello!__</p>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                I'm <span className="text-blue-500">Abhishek P</span>
                <span className="text-cyan-500">.</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-700">
                <span className="text-cyan-500">Software Developer</span> & Computer Science Student
              </h2>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-lg">
                Aspiring developer seeking entry-level opportunities to build on academic and project experience. Focused on learning and contributing to real-world software development.
              </p>
              <div className="flex gap-4">
                <motion.button
                  className="px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get My Resume
                </motion.button>
              </div>
            </motion.div>

            {/* Rotating Navigation Icons */}
            <div className="mt-16 relative">
              <p className="text-sm text-gray-500 mb-6">Explore sections (hover to rotate)</p>
              <div className="relative w-full max-w-sm h-64">
                {sections.map((section, index) => {
                  const angle = (index / sections.length) * 2 * Math.PI - Math.PI / 2
                  const radius = 100
                  const x = Math.cos(angle) * radius
                  const y = Math.sin(angle) * radius

                  const Icon = section.icon

                  return (
                    <motion.div
                      key={section.id}
                      className="absolute top-1/2 left-1/2 cursor-pointer"
                      style={{
                        x: x - 30,
                        y: y - 30,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.15 }}
                      onClick={() => handleIconClick(section)}
                    >
                      <div
                        ref={(el) => (iconRefs.current[index] = el)}
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                          activeSection.id === section.id
                            ? 'ring-2 ring-offset-2'
                            : ''
                        }`}
                        style={{
                          backgroundColor: section.color,
                          ringColor: section.color,
                        }}
                      >
                        <Icon size={24} className="text-white" />
                      </div>
                      <div className="text-center mt-1 text-xs font-medium text-gray-700 whitespace-nowrap">
                        {section.name}
                      </div>
                    </motion.div>
                  )
                })}

                {/* Center dot */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gray-300" />
              </div>
            </div>
          </div>

          {/* Right side - Content Display */}
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection.id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl w-full max-w-md border border-gray-200"
                initial={{ opacity: 0, x: 100, rotateY: 90 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -90 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: activeSection.color }}
                  >
                    <activeSection.icon size={28} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{activeSection.content.title}</h2>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {activeSection.content.description}
                </p>

                <div className="space-y-3">
                  {activeSection.content.details.map((detail, index) => (
                    <motion.div
                      key={index}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <p className="text-gray-700 text-sm">{detail}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  className="mt-6 w-full py-3 rounded-xl font-semibold text-white transition-all shadow-lg"
                  style={{ backgroundColor: activeSection.color }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn More
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Custom cursor */}
      <motion.div
        className="fixed w-6 h-6 rounded-full border-2 border-blue-500 pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />
    </div>
  )
}

export default App
