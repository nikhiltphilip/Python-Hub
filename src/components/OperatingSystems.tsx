'use client'

import { motion } from 'framer-motion'
import { Monitor, Settings, HardDrive, Cpu, Layers, Zap } from 'lucide-react'

export default function OperatingSystems() {
  const osTypes = [
    {
      icon: <Monitor className="h-8 w-8 text-blue-600" />,
      title: "Windows",
      description: "Most popular OS for personal computers",
      features: ["User-friendly interface", "Wide software compatibility", "Great for beginners"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Settings className="h-8 w-8 text-orange-600" />,
      title: "Linux",
      description: "Free, open-source OS used by developers and servers",
      features: ["Highly customizable", "Great for programming", "Completely free"],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <HardDrive className="h-8 w-8 text-gray-600" />,
      title: "macOS",
      description: "Apple's OS for Mac computers",
      features: ["Beautiful design", "Seamless Apple ecosystem", "Excellent for creative work"],
      color: "from-gray-500 to-gray-600"
    }
  ]

  const hardwareVsSoftware = [
    {
      type: "Hardware",
      icon: <Cpu className="h-8 w-8 text-red-600" />,
      description: "Physical parts you can touch",
      examples: ["Computer screen", "Keyboard", "Mouse", "Hard drive", "Circuit boards"],
      analogy: "Like the body of a car - the physical parts you can see and touch"
    },
    {
      type: "Software",
      icon: <Layers className="h-8 w-8 text-blue-600" />,
      description: "Instructions and programs that make hardware work",
      examples: ["Operating System", "Word processor", "Games", "Web browsers"],
      analogy: "Like the driver's instructions - tells the car what to do"
    }
  ]

  return (
    <section id="os" className="bg-gradient-to-r from-gray-50 to-blue-50 section-padding">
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
              <Settings className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Operating Systems & System Architecture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            July 18, 2025 - Understanding what makes your computer work and the different types of operating systems
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What is an Operating System?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">The OS is like a:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">🏠</span>
                  <span className="text-gray-600">House manager - coordinates all activities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">🎼</span>
                  <span className="text-gray-600">Conductor - makes all parts work together</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">🌉</span>
                  <span className="text-gray-600">Bridge - connects hardware and software</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">What it manages:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">💾</span>
                  <span className="text-gray-600">Memory and storage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🖱️</span>
                  <span className="text-gray-600">Input devices (keyboard, mouse)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🖥️</span>
                  <span className="text-gray-600">Output devices (screen, printer)</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Popular Operating Systems
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {osTypes.map((os, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-6">
                  <div className={`bg-gradient-to-r ${os.color} p-3 rounded-xl mr-4`}>
                    {os.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    {os.title}
                  </h4>
                </div>

                <p className="text-gray-600 mb-4 text-lg">
                  {os.description}
                </p>

                <ul className="space-y-2">
                  {os.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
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
            Hardware vs Software
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {hardwareVsSoftware.map((item, index) => (
              <div key={index} className="space-y-4">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl mr-4">
                    {item.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    {item.type}
                  </h4>
                </div>

                <p className="text-gray-600 mb-4">
                  {item.description}
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h5 className="font-semibold text-gray-800 mb-2">Examples:</h5>
                  <ul className="space-y-1">
                    {item.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="flex items-center">
                        <span className="text-blue-500 mr-2">•</span>
                        <span className="text-sm text-gray-600">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                  <h5 className="font-semibold text-blue-800 mb-2">Simple Analogy:</h5>
                  <p className="text-sm text-blue-700 italic">
                    {item.analogy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('numbers')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Number Systems
          </button>
          <button
            onClick={() => document.getElementById('languages-evolution')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Language Evolution →
          </button>
        </div>
      </div>
    </section>
  )
}