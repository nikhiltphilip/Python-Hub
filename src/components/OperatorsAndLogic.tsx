'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, XCircle, Calculator, GitBranch, AlertTriangle } from 'lucide-react'

export default function OperatorsAndLogic() {
  const relationalOperators = [
    { symbol: "&gt;", name: "Greater than", example: "10 &gt; 5 = True", description: "Checks if left value is bigger" },
    { symbol: "&gt;=", name: "Greater than or equal", example: "5 &gt;= 5 = True", description: "Checks if left value is bigger or equal" },
    { symbol: "&lt;", name: "Less than", example: "3 &lt; 8 = True", description: "Checks if left value is smaller" },
    { symbol: "&lt;=", name: "Less than or equal", example: "7 &lt;= 7 = True", description: "Checks if left value is smaller or equal" },
    { symbol: "==", name: "Equal to", example: "&quot;hello&quot; == &quot;hello&quot; = True", description: "Checks if values are exactly the same" },
    { symbol: "!=", name: "Not equal to", example: "10 != 5 = True", description: "Checks if values are different" }
  ]

  const logicalOperators = [
    {
      operator: "and",
      description: "Both conditions must be True",
      example: "age > 18 and has_id → Must be adult AND have ID",
      truthTable: [
        { a: "True", b: "True", result: "True" },
        { a: "True", b: "False", result: "False" },
        { a: "False", b: "True", result: "False" },
        { a: "False", b: "False", result: "False" }
      ]
    },
    {
      operator: "or",
      description: "At least one condition must be True",
      example: "has_card or has_cash = Can pay with card OR cash",
      truthTable: [
        { a: "True", b: "True", result: "True" },
        { a: "True", b: "False", result: "True" },
        { a: "False", b: "True", result: "True" },
        { a: "False", b: "False", result: "False" }
      ]
    },
    {
      operator: "not",
      description: "Reverses the condition",
      example: "not hungry = Changes True to False, False to True",
      truthTable: [
        { a: "True", b: "-", result: "False" },
        { a: "False", b: "-", result: "True" }
      ]
    }
  ]

  const operatorPrecedence = [
    { level: 1, operators: "()", description: "Parentheses (grouping)" },
    { level: 2, operators: "**", description: "Exponentiation (power)" },
    { level: 3, operators: "* / // %", description: "Multiplication, Division, Floor division, Modulus" },
    { level: 4, operators: "+ -", description: "Addition, Subtraction" },
    { level: 5, operators: "&gt; &gt;= &lt; &lt;= == !=", description: "Comparison operators" },
    { level: 6, operators: "not", description: "Logical NOT" },
    { level: 7, operators: "and", description: "Logical AND" },
    { level: 8, operators: "or", description: "Logical OR" }
  ]

  return (
    <section id="operators-logic" className="bg-gradient-to-r from-indigo-50 to-purple-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-xl">
              <GitBranch className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Operators & Decision Making
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            July 22, 2025 - Understanding comparison operators, logical operations, and how computers make decisions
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
            How Computers Make Decisions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-blue-600 mb-3">Real Life Example:</h4>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-gray-700 mb-3">
                  <strong>Shirt Shopping Decision:</strong>
                </p>
                <div className="space-y-2 text-sm">
                  <p>Shirt price = ₹2000</p>
                  <p>Money in purse = ₹3000</p>
                  <p><strong>Question:</strong> Can I buy the shirt?</p>
                  <p><strong>Logic:</strong> 3000 &gt; 2000?</p>
                  <p><strong>Answer:</strong> True (Yes, I can buy!)</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-green-600 mb-3">In Programming:</h4>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm">
                  <p>shirt_price = 2000</p>
                  <p>money = 3000</p>
                  <p>can_buy = money &gt; shirt_price</p>
                  <p>print(can_buy)  # True</p>
                </div>
                <p className="text-gray-700 text-sm mt-3">
                  Computer compares values and gives True/False answer
                </p>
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
            Comparison (Relational) Operators
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relationalOperators.map((op, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="text-center mb-4">
                  <span className="text-3xl font-bold text-blue-600 bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    {op.symbol}
                  </span>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {op.name}
                  </h4>
                </div>

                <p className="text-gray-600 mb-3 text-sm text-center">
                  {op.description}
                </p>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700 font-mono text-center">
                    {op.example}
                  </p>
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
            Logical Operators
          </h3>
          <div className="space-y-8">
            {logicalOperators.map((logic, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                <div className="flex items-center mb-4">
                  <span className="text-2xl font-bold text-purple-600 bg-purple-100 rounded-lg px-3 py-1 mr-3">
                    {logic.operator}
                  </span>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {logic.description}
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Example:</h5>
                    <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded">
                      {logic.example}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Truth Table:</h5>
                    <div className="bg-gray-50 rounded p-3">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-1">A</th>
                            <th className="text-left py-1">B</th>
                            <th className="text-left py-1">Result</th>
                          </tr>
                        </thead>
                        <tbody>
                          {logic.truthTable.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              <td className="py-1">{row.a}</td>
                              <td className="py-1">{row.b}</td>
                              <td className="py-1 font-semibold text-purple-600">{row.result}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Operator Precedence (Order of Operations)
          </h3>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="space-y-3">
              {operatorPrecedence.map((level, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="bg-orange-100 text-orange-800 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    {level.level}
                  </div>
                  <div className="bg-gray-100 rounded-lg px-3 py-2 font-mono text-sm font-semibold">
                    {level.operators}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 text-sm">{level.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-gray-900 text-green-400 p-6 rounded-xl font-mono text-sm">
            <p className="text-yellow-400 mb-2"># Example: Complex calculation with precedence</p>
            <p>result = 2 + 5 ** 3 - 17 // 3 + 24 % 4 * 1000 &gt; 178 - 90 * 2</p>
            <p className="text-blue-400 mt-2"># Step by step evaluation:</p>
            <p className="text-gray-400"># 1. 5 ** 3 = 125 (exponentiation first)</p>
            <p className="text-gray-400"># 2. 17 // 3 = 5 (floor division)</p>
            <p className="text-gray-400"># 3. 24 % 4 = 0 (modulus)</p>
            <p className="text-gray-400"># 4. 90 * 2 = 180 (multiplication)</p>
            <p className="text-gray-400"># 5. 2 + 125 - 5 + 0 * 1000 = 122 (left to right)</p>
            <p className="text-gray-400"># 6. 178 - 180 = -2 (subtraction)</p>
            <p className="text-blue-400"># Final: 122 &gt; -2 = True</p>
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
            Input, Processing, and Output
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📥</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Input</h4>
              <p className="text-gray-600 text-sm mb-3">Getting data from user</p>
              <div className="bg-gray-900 text-green-400 p-3 rounded text-xs font-mono">
                length = float(input(&apos;Enter length: &apos;))<br/>
                breadth = float(input(&apos;Enter breadth: &apos;))
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Processing</h4>
              <p className="text-gray-600 text-sm mb-3">Calculating results</p>
              <div className="bg-gray-900 text-green-400 p-3 rounded text-xs font-mono">
                area = length * breadth<br/>
                perimeter = 2 * (length + breadth)
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📤</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Output</h4>
              <p className="text-gray-600 text-sm mb-3">Showing results</p>
              <div className="bg-gray-900 text-green-400 p-3 rounded text-xs font-mono">
                print(f&apos;Area: &#123;area&#125;&apos;)<br/>
                print(f&apos;Perimeter: &#123;perimeter&#125;&apos;)
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="mt-12 text-center">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => document.getElementById('data-types')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            ← Previous: Data Types
          </button>
          <button
            onClick={() => document.getElementById('numbers')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Next: Number Systems →
          </button>
        </div>
      </div>
    </section>
  )
}