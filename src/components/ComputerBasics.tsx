'use client'

import { motion } from 'framer-motion'
import { Monitor, Cpu, HardDrive, Mouse, Keyboard, Smartphone } from 'lucide-react'

export default function ComputerBasics() {
  const computerParts = [
    {
      icon: <Monitor className="h-8 w-8 text-blue-600" />,
      title: "Screen (Monitor)",
      description: "This is like the TV screen of your computer. It shows you what the computer is doing.",
      analogy: "Like a movie screen - it displays pictures and words so you can see what's happening.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Keyboard className="h-8 w-8 text-green-600" />,
      title: "Keyboard",
      description: "This is how you type letters, numbers, and commands to tell the computer what to do.",
      analogy: "Like a typewriter - you press buttons to write messages to the computer.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Mouse className="h-8 w-8 text-purple-600" />,
      title: "Mouse",
      description: "This helps you point and click on things on the screen, like choosing options in a menu.",
      analogy: "Like a magic wand - you point at something and click to select it.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <Cpu className="h-8 w-8 text-red-600" />,
      title: "Brain (CPU)",
      description: "This is the smart part of the computer that thinks and makes decisions.",
      analogy: "Like your brain - it processes information and tells other parts what to do.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <HardDrive className="h-8 w-8 text-orange-600" />,
      title: "Memory (Hard Drive)",
      description: "This is where the computer stores all your files, photos, and programs permanently.",
      analogy: "Like a filing cabinet - it keeps your important documents safe for later.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Smartphone className="h-8 w-8 text-indigo-600" />,
      title: "Programs (Apps)",
      description: "These are the instructions that tell the computer how to do specific jobs.",
      analogy: "Like recipes in a cookbook - each program knows how to do one special task.",
      color: "from-indigo-500 to-indigo-600"
    }
  ]

  return (
    <section id="computer-basics" className="bg-gradient-to-r from-indigo-50 to-blue-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-3 rounded-xl">
              <Monitor className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Computer Basics Made Simple
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Think of a computer like a super-smart kitchen helper. Let's break down each part in simple terms!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {computerParts.map((part, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className={`bg-gradient-to-r ${part.color} p-3 rounded-xl mr-4`}>
                  {part.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {part.title}
                </h3>
              </div>

              <p className="text-gray-600 mb-4 text-lg">
                {part.description}
              </p>

              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Simple Analogy:</h4>
                <p className="text-sm text-blue-700 italic">
                  {part.analogy}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How a Computer Works (Super Simple Version)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👆</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">You Give Instructions</h4>
              <p className="text-gray-600 text-sm">You type or click to tell the computer what to do</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧠</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Computer Thinks</h4>
              <p className="text-gray-600 text-sm">The CPU processes your instructions super fast</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💾</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Computer Remembers</h4>
              <p className="text-gray-600 text-sm">It stores information in its memory</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📺</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Computer Shows Result</h4>
              <p className="text-gray-600 text-sm">You see the answer on the screen</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🎉 Remember: Computers are Just Tools!
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🛠️</div>
              <h4 className="font-semibold text-gray-800 mb-2">Computers Don't Think</h4>
              <p className="text-gray-600">They only follow the instructions you give them, like a very obedient helper</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">📚</div>
              <h4 className="font-semibold text-gray-800 mb-2">You're the Teacher</h4>
              <p className="text-gray-600">You tell the computer what to do, and it learns from your instructions</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('programming')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Programming
          </button>
          <button
            onClick={() => document.getElementById('software')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Software →
          </button>
        </div>
      </div>
    </section>
  )
}