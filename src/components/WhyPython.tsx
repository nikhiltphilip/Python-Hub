'use client'

import { motion } from 'framer-motion'
import { Heart, Zap, BookOpen, Users, Smile, Star } from 'lucide-react'

export default function WhyPython() {
  const reasons = [
    {
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      title: "Easy to Read",
      description: "Python code looks like plain English, making it super easy to understand and learn.",
      example: "Instead of: print('Hello!') → You write: print('Hello!')",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: "Quick to Learn",
      description: "You can start writing useful programs in just a few days, not months like other languages.",
      example: "Write your first 'Hello World' program in 1 minute!",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Huge Community",
      description: "Millions of people use Python, so there's always someone to help when you get stuck.",
      example: "Free tutorials, forums, and friendly programmers everywhere!",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Smile className="h-8 w-8 text-purple-600" />,
      title: "Fun & Powerful",
      description: "Python can do amazing things: build websites, analyze data, create games, and even control robots!",
      example: "From simple calculator to complex AI applications",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "Beginner Friendly",
      description: "Designed specifically for people who are new to programming. No scary technical jargon!",
      example: "Clear error messages that actually help you fix problems",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <Star className="h-8 w-8 text-indigo-600" />,
      title: "Used Everywhere",
      description: "Python powers Instagram, Netflix, Google, and millions of other websites and apps.",
      example: "The same language used by big companies and beginners!",
      color: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <section id="why-python" className="bg-white section-padding">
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
              <Heart className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Python is Perfect for Beginners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Imagine learning to drive with an automatic car instead of a manual - that's Python for programming!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className={`bg-gradient-to-r ${reason.color} p-3 rounded-xl mr-4`}>
                  {reason.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {reason.title}
                </h3>
              </div>

              <p className="text-gray-600 mb-4 text-lg">
                {reason.description}
              </p>

              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Example:</h4>
                <p className="text-sm text-blue-700 italic">
                  {reason.example}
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
          className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Python vs Other Languages
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-md">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Language</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Difficulty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time to Learn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fun Factor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-green-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">🐍</span>
                      <span className="font-medium text-gray-900">Python</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-green-600 font-semibold">Very Easy</td>
                  <td className="px-6 py-4 whitespace-nowrap text-green-600 font-semibold">1-2 Weeks</td>
                  <td className="px-6 py-4 whitespace-nowrap text-green-600 font-semibold">⭐⭐⭐⭐⭐</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">☕</span>
                      <span className="font-medium text-gray-900">Java</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-orange-600">Medium</td>
                  <td className="px-6 py-4 whitespace-nowrap text-orange-600">2-3 Months</td>
                  <td className="px-6 py-4 whitespace-nowrap text-orange-600">⭐⭐⭐</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">⚡</span>
                      <span className="font-medium text-gray-900">JavaScript</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-yellow-600">Medium-Hard</td>
                  <td className="px-6 py-4 whitespace-nowrap text-yellow-600">1-2 Months</td>
                  <td className="px-6 py-4 whitespace-nowrap text-yellow-600">⭐⭐⭐⭐</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">⚙️</span>
                      <span className="font-medium text-gray-900">C++</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-red-600">Very Hard</td>
                  <td className="px-6 py-4 whitespace-nowrap text-red-600">6+ Months</td>
                  <td className="px-6 py-4 whitespace-nowrap text-red-600">⭐⭐</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('languages-evolution')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Languages
          </button>
          <button
            onClick={() => document.getElementById('programming')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            🎉 Complete! Start Over
          </button>
        </div>
      </div>
    </section>
  )
}