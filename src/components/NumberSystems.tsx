'use client'

import { motion } from 'framer-motion'
import { Binary, Hash, Octagon, Hexagon, Calculator } from 'lucide-react'

export default function NumberSystems() {
  const numberSystems = [
    {
      icon: <Hash className="h-8 w-8 text-blue-600" />,
      title: "Decimal (Base-10)",
      description: "Our everyday counting system using digits 0-9",
      digits: "0, 1, 2, 3, 4, 5, 6, 7, 8, 9",
      example: "25₁₀ = 2×10¹ + 5×10⁰ = 25",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Binary className="h-8 w-8 text-green-600" />,
      title: "Binary (Base-2)",
      description: "Computer's native language using only 0 and 1",
      digits: "0, 1",
      example: "25₁₀ = 11001₂",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Octagon className="h-8 w-8 text-orange-600" />,
      title: "Octal (Base-8)",
      description: "Groups 3 binary digits, uses digits 0-7",
      digits: "0, 1, 2, 3, 4, 5, 6, 7",
      example: "25₁₀ = 31₈",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Hexagon className="h-8 w-8 text-purple-600" />,
      title: "Hexadecimal (Base-16)",
      description: "Groups 4 binary digits, uses 0-9 and A-F",
      digits: "0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F",
      example: "25₁₀ = 19₁₆",
      color: "from-purple-500 to-purple-600"
    }
  ]

  return (
    <section id="numbers" className="bg-white section-padding">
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
              <Calculator className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Number Systems Deep Dive
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            July 18, 2025 - Understanding how computers count and represent numbers differently
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {numberSystems.map((system, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className={`bg-gradient-to-r ${system.color} p-3 rounded-xl mr-4`}>
                  {system.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {system.title}
                </h3>
              </div>

              <p className="text-gray-600 mb-4">
                {system.description}
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Digits Used:</h4>
                <p className="text-sm text-gray-600 font-mono">
                  {system.digits}
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Example:</h4>
                <p className="text-sm text-blue-700 font-mono">
                  {system.example}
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
          className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Why Different Number Systems?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Computers Think in Binary</h4>
              <p className="text-gray-600 text-sm">Computers only understand 0s and 1s (on/off)</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Grouping Makes It Easier</h4>
              <p className="text-gray-600 text-sm">Octal groups 3 bits, Hex groups 4 bits</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Shorter Representations</h4>
              <p className="text-gray-600 text-sm">Same information in fewer characters</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg mt-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Binary Conversion Example
          </h3>
          <div className="bg-gray-900 text-green-400 p-6 rounded-xl font-mono text-sm">
            <div className="mb-4">
              <span className="text-yellow-400"># Converting 75 (decimal) to binary:</span>
            </div>
            <div className="space-y-1">
              <div>2 │ 75 │ 1</div>
              <div>2 │ 37 │ 1</div>
              <div>2 │ 18 │ 0</div>
              <div>2 │  9 │ 1</div>
              <div>2 │  4 │ 0</div>
              <div>2 │  2 │ 0</div>
              <div>2 │  1 │ 1</div>
              <div>   0</div>
            </div>
            <div className="mt-4 text-blue-400">
              # Result: 75₁₀ = 1001011₂
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://www.rapidtables.com/convert/number/decimal-to-binary.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <span>Try Online Converter</span>
              <span>🔗</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('operators-logic')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Operators
          </button>
          <button
            onClick={() => document.getElementById('os')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Operating Systems →
          </button>
        </div>
      </div>
    </section>
  )
}