'use client'

import { motion } from 'framer-motion'
import { Cpu, Settings, Code2, Zap, Database, Globe } from 'lucide-react'

export default function LanguageEvolution() {
  const languageLevels = [
    {
      level: "Machine Language",
      icon: <Cpu className="h-6 w-6 text-red-600" />,
      description: "Pure binary code (0s and 1s) that computers understand directly",
      example: "10110000 01100001",
      difficulty: "Very Hard",
      speed: "Very Fast",
      year: "1940s"
    },
    {
      level: "Assembly Language",
      icon: <Settings className="h-6 w-6 text-orange-600" />,
      description: "Mnemonics and symbols representing machine instructions",
      example: "MOV AX, 61H",
      difficulty: "Hard",
      speed: "Fast",
      year: "1950s"
    },
    {
      level: "Low-Level Languages",
      icon: <Code2 className="h-6 w-6 text-yellow-600" />,
      description: "Close to machine language with some abstractions",
      example: "C, C++",
      difficulty: "Moderate",
      speed: "Fast",
      year: "1970s"
    },
    {
      level: "High-Level Languages",
      icon: <Zap className="h-6 w-6 text-green-600" />,
      description: "English-like syntax with high-level abstractions",
      example: "Python, Java, JavaScript",
      difficulty: "Easy",
      speed: "Moderate",
      year: "1990s-Present"
    }
  ]

  const webStack = [
    {
      layer: "Frontend",
      icon: <Globe className="h-6 w-6 text-blue-600" />,
      description: "What users see and interact with",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Angular"],
      color: "from-blue-500 to-blue-600"
    },
    {
      layer: "Backend",
      icon: <Settings className="h-6 w-6 text-green-600" />,
      description: "Server-side logic and processing",
      technologies: ["Python (Django/Flask)", "Java (Spring)", "Node.js", "PHP"],
      color: "from-green-500 to-green-600"
    },
    {
      layer: "Database",
      icon: <Database className="h-6 w-6 text-purple-600" />,
      description: "Where data is stored and managed",
      technologies: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
      color: "from-purple-500 to-purple-600"
    }
  ]

  return (
    <section id="languages-evolution" className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-3 rounded-xl">
              <Code2 className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Programming Languages Evolution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            July 18, 2025 - From machine code to modern languages: understanding how programming has evolved
          </p>
        </motion.div>

        <div className="space-y-8 mb-12">
          {languageLevels.map((level, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl mr-4">
                    {level.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {level.level}
                    </h3>
                    <div className="text-sm text-gray-500 mt-1">
                      {level.year}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                    level.difficulty === 'Very Hard' ? 'bg-red-100 text-red-800' :
                    level.difficulty === 'Hard' ? 'bg-orange-100 text-orange-800' :
                    level.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {level.difficulty} to Code
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    level.speed === 'Very Fast' ? 'bg-purple-100 text-purple-800' :
                    level.speed === 'Fast' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {level.speed} Execution
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 text-lg">
                {level.description}
              </p>

              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Example:</h4>
                <code className="text-sm text-gray-700 font-mono bg-white px-3 py-2 rounded border">
                  {level.example}
                </code>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Modern Web Development Stack
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {webStack.map((layer, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className={`bg-gradient-to-r ${layer.color} p-2 rounded-lg mr-3`}>
                    {layer.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {layer.layer}
                  </h4>
                </div>
                <p className="text-gray-600 mb-3 text-sm">
                  {layer.description}
                </p>
                <div className="space-y-1">
                  {layer.technologies.map((tech, techIndex) => (
                    <div key={techIndex} className="text-xs bg-gray-100 rounded px-2 py-1 inline-block mr-1 mb-1">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Popular Development Stacks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-600">MERN Stack (JavaScript)</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="text-green-600 mr-2">M</span>
                    <span className="text-sm">MongoDB (Database)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-600 mr-2">E</span>
                    <span className="text-sm">Express.js (Backend)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-600 mr-2">R</span>
                    <span className="text-sm">React (Frontend)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-green-600 mr-2">N</span>
                    <span className="text-sm">Node.js (Runtime)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-purple-600">Python Web Stack</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="text-blue-600 mr-2">🐍</span>
                    <span className="text-sm">Python (Language)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-600 mr-2">🎨</span>
                    <span className="text-sm">Django/Flask (Framework)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-600 mr-2">💾</span>
                    <span className="text-sm">PostgreSQL/MySQL (Database)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-600 mr-2">🌐</span>
                    <span className="text-sm">HTML/CSS/JavaScript (Frontend)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('os')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Operating Systems
          </button>
          <button
            onClick={() => document.getElementById('why-python')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Why Python? →
          </button>
        </div>
      </div>
    </section>
  )
}