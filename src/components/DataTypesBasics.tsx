'use client'

import { motion } from 'framer-motion'
import { Database, Hash, Type, CheckCircle, XCircle, Calculator, ArrowRight } from 'lucide-react'

export default function DataTypesBasics() {
  const dataTypes = [
    {
      type: "Numbers",
      icon: <Hash className="h-6 w-6 text-blue-600" />,
      description: "Whole numbers and decimal values",
      examples: ["45 (integer)", "45.22 (float)", "-123 (negative)"],
      pythonType: "int, float",
      color: "from-blue-500 to-blue-600"
    },
    {
      type: "Strings",
      icon: <Type className="h-6 w-6 text-green-600" />,
      description: "Text and characters",
      examples: ['"Ravi Kumar"', "'Hello World'", '"#623/B, 3rd main"'],
      pythonType: "str",
      color: "from-green-500 to-green-600"
    },
    {
      type: "Booleans",
      icon: <CheckCircle className="h-6 w-6 text-purple-600" />,
      description: "True or False values",
      examples: ["True", "False", "has_visa = True"],
      pythonType: "bool",
      color: "from-purple-500 to-purple-600"
    },
    {
      type: "None Type",
      icon: <XCircle className="h-6 w-6 text-gray-600" />,
      description: "Represents absence of value",
      examples: ["None", "project_assigned = None"],
      pythonType: "NoneType",
      color: "from-gray-500 to-gray-600"
    },
    {
      type: "Complex Numbers",
      icon: <Calculator className="h-6 w-6 text-orange-600" />,
      description: "Numbers with real and imaginary parts",
      examples: ["3+6j", "-22-5j", "19-4j"],
      pythonType: "complex",
      color: "from-orange-500 to-orange-600"
    }
  ]

  const comparisonOperators = [
    { symbol: ">", description: "Greater than", example: "10 > 5 → True" },
    { symbol: ">=", description: "Greater than or equal", example: "5 >= 5 → True" },
    { symbol: "<", description: "Less than", example: "3 < 8 → True" },
    { symbol: "<=", description: "Less than or equal", example: "7 <= 7 → True" },
    { symbol: "==", description: "Equal to", example: '"hello" == "hello" → True' },
    { symbol: "!=", description: "Not equal to", example: "10 != 5 → True" }
  ]

  return (
    <section id="data-types" className="bg-gradient-to-r from-green-50 to-blue-50 section-padding">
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
              <Database className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Data Types & Variables
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            July 21, 2025 - Understanding data, variables, and basic operations in Python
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
            Data vs Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-600">📊 Raw Data</h4>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-gray-700 mb-2">Shankar, 75.5, 2025</p>
                <p className="text-sm text-gray-600">Just facts - no meaning yet</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-green-600">💡 Processed Information</h4>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-gray-700 mb-2">Shankar passed the examination securing 75.5% in 2025</p>
                <p className="text-sm text-gray-600">Meaningful - can make decisions</p>
              </div>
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
            Python Data Types
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataTypes.map((dataType, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className={`bg-gradient-to-r ${dataType.color} p-2 rounded-lg mr-3`}>
                    {dataType.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {dataType.type}
                  </h4>
                </div>

                <p className="text-gray-600 mb-3 text-sm">
                  {dataType.description}
                </p>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <h5 className="font-semibold text-gray-800 mb-2 text-sm">Examples:</h5>
                  {dataType.examples.map((example, exampleIndex) => (
                    <div key={exampleIndex} className="text-xs text-gray-600 font-mono mb-1">
                      {example}
                    </div>
                  ))}
                </div>

                <div className="text-xs text-blue-600 font-semibold">
                  Python Type: {dataType.pythonType}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Variable Naming Rules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-green-600 mb-3">✅ What You CAN Do:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-600">Use letters: name, age, total_score</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-600">Use numbers after letters: score1, item2</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-600">Use underscore: full_name, user_age</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-600">Start with lowercase: myVariable</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-red-600 mb-3">❌ What You CANNOT Do:</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">✗</span>
                  <span className="text-gray-600">Start with number: 1name, 2score</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">✗</span>
                  <span className="text-gray-600">Use special chars: name@, total#</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">✗</span>
                  <span className="text-gray-600">Use Python keywords: for, if, print</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">✗</span>
                  <span className="text-gray-600">Case sensitive: Name ≠ name</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Comparison Operators
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparisonOperators.map((op, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-center mb-2">
                  <span className="text-2xl font-bold text-blue-600">{op.symbol}</span>
                </div>
                <h5 className="font-semibold text-gray-800 mb-1 text-sm">{op.description}</h5>
                <p className="text-xs text-gray-600 font-mono">{op.example}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Basic Programming Flow
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📥</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Input</h4>
              <p className="text-gray-600 text-sm">Get data from user or assign values</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 block">distance = 500</code>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Process</h4>
              <p className="text-gray-600 text-sm">Calculate and manipulate data</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 block">speed = distance / time</code>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💾</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Store</h4>
              <p className="text-gray-600 text-sm">Save results in variables</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 block">result = speed</code>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📤</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Output</h4>
              <p className="text-gray-600 text-sm">Show results to user</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-2 block">print(speed)</code>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('software')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Software
          </button>
          <button
            onClick={() => document.getElementById('operators-logic')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Operators (Jul 22) →
          </button>
        </div>
      </div>
    </section>
  )
}