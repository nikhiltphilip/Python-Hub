'use client'

import { motion } from 'framer-motion'
import { Lightbulb, ChefHat, Map, Code2 } from 'lucide-react'

export default function WhatIsProgramming() {
  const analogies = [
    {
      icon: <ChefHat className="h-8 w-8 text-orange-600" />,
      title: "Cooking Recipe",
      description: "Just like a cooking recipe tells you step-by-step what to do (chop onions, add spices, stir), programming tells the computer step-by-step what to do.",
      example: "Recipe: 'Add 2 cups flour, mix with water' → Program: 'Take number A, add number B'"
    },
    {
      icon: <Map className="h-8 w-8 text-green-600" />,
      title: "GPS Directions",
      description: "Like GPS giving you turn-by-turn directions to reach your destination, programming gives computers instructions to solve problems.",
      example: "GPS: 'Turn left, go 2 miles, turn right' → Program: 'Check if number > 10, then add 5'"
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-yellow-600" />,
      title: "Smart Light Switch",
      description: "Imagine a light that turns on automatically when it gets dark. Programming makes devices smart by giving them decision-making abilities.",
      example: "Light Switch: 'If dark, turn on' → Program: 'If score > 80, show 'Pass''"
    }
  ]

  return (
    <section id="programming" className="bg-gradient-to-r from-purple-50 to-pink-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl shadow-xl">
              <Code2 className="h-10 w-10 text-white drop-shadow-lg" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What is Programming?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Think of programming as teaching a computer to follow instructions, just like teaching a child to follow a recipe!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {analogies.map((analogy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl mr-4">
                  {analogy.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {analogy.title}
                </h3>
              </div>

              <p className="text-gray-600 mb-4 text-lg">
                {analogy.description}
              </p>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Example:</h4>
                <p className="text-sm text-purple-700 italic">
                  {analogy.example}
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
            Programming in Simple Words
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">What You Tell the Computer:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-600">Take this information</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-600">Do this step</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-600">Make this decision</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-600">Show the result</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">What the Computer Does:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🤖</span>
                  <span className="text-gray-600">Follows your instructions exactly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🤖</span>
                  <span className="text-gray-600">Never gets tired or makes mistakes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🤖</span>
                  <span className="text-gray-600">Works super fast (millions of steps per second)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">🤖</span>
                  <span className="text-gray-600">Remembers everything you tell it</span>
                </li>
              </ul>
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
            Review This Section
          </button>
          <button
            onClick={() => document.getElementById('computer-basics')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Computer Basics →
          </button>
        </div>
      </div>
    </section>
  )
}