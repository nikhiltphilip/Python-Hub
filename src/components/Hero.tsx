'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Zap, BookOpen } from 'lucide-react'

export default function Hero() {
  const scrollToProgramming = () => {
    document.getElementById('programming')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl">
              <BookOpen className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Python</span>
            <br />
            <span className="text-gray-900">Programming</span>
            <br />
            <span className="text-3xl md:text-4xl text-gray-600 font-normal">Fundamentals</span>
          </h1>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto shadow-lg border border-gray-200">
            <p className="text-xl text-gray-700 mb-4">
              <strong className="text-blue-600">July 17-18, 2025</strong>
            </p>
            <p className="text-lg text-gray-600">
              Master the core concepts of programming with Python. Learn about software, binary numbers, 
              computer architecture, and the fundamental building blocks of programming.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={scrollToProgramming}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Zap className="h-5 w-5" />
              <span>Start Learning</span>
            </button>
            <button className="btn-secondary">
              I'm New to Computers
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <button
            onClick={scrollToProgramming}
            className="animate-bounce text-gray-500 hover:text-blue-600 transition-colors"
          >
            <ChevronDown className="h-8 w-8 mx-auto" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}