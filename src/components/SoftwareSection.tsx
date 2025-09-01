'use client'

import { motion } from 'framer-motion'
import { Code, Settings, Monitor, Layers } from 'lucide-react'

export default function SoftwareSection() {
  const softwareTypes = [
    {
      icon: <Settings className="h-8 w-8 text-blue-600" />,
      title: "System Software",
      description: "Manages computer hardware and provides platform for application software",
      examples: ["Operating Systems (Windows, Linux, macOS)", "Device Drivers", "Utilities"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Monitor className="h-8 w-8 text-green-600" />,
      title: "Application Software",
      description: "Solves specific user problems and performs useful tasks",
      examples: ["Word Processors", "Web Browsers", "Games", "Business Applications"],
      color: "from-green-500 to-green-600"
    }
  ]

  return (
    <section id="software" className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl">
              <Code className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What is Software?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Software is a program that performs specified tasks using step-by-step instructions that computers can execute
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {softwareTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className={`bg-gradient-to-r ${type.color} p-3 rounded-xl mr-4`}>
                  {type.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {type.title}
                </h3>
              </div>
              
              <p className="text-gray-600 mb-6 text-lg">
                {type.description}
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Examples:</h4>
                <ul className="space-y-2">
                  {type.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-center">
                      <span className="text-blue-500 mr-3">•</span>
                      <span className="text-gray-700">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Software Development Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">📝</div>
              <h4 className="font-semibold text-gray-800 mb-2">Planning</h4>
              <p className="text-gray-600 text-sm">Define requirements and create specifications</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">⚙️</div>
              <h4 className="font-semibold text-gray-800 mb-2">Development</h4>
              <p className="text-gray-600 text-sm">Write code and implement features</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">🧪</div>
              <h4 className="font-semibold text-gray-800 mb-2">Testing</h4>
              <p className="text-gray-600 text-sm">Verify functionality and fix bugs</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('computer-basics')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Computer Basics
          </button>
          <button
            onClick={() => document.getElementById('data-types')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Data Types (Jul 21) →
          </button>
        </div>
      </div>
    </section>
  )
}