'use client'

import { motion } from 'framer-motion'
import { RotateCcw, ArrowRight, Hash, List, AlertTriangle, CheckCircle } from 'lucide-react'

export default function LoopsBasics() {
  const loopTypes = [
    {
      type: "For Loop",
      icon: <List className="h-6 w-6 text-blue-600" />,
      description: "Repeat for a specific number of times or through items",
      syntax: "for variable in sequence:\n    # code to execute",
      examples: [
        {
          title: "Loop through numbers",
          code: 'for i in range(1, 6):\n    print(f"Count: {i}")\n# Output: Count: 1, 2, 3, 4, 5'
        },
        {
          title: "Loop through list items",
          code: 'fruits = ["apple", "banana", "orange"]\nfor fruit in fruits:\n    print(f"I like {fruit}")'
        },
        {
          title: "Loop with index",
          code: 'names = ["Alice", "Bob", "Charlie"]\nfor index, name in enumerate(names):\n    print(f"{index + 1}. {name}")'
        }
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      type: "While Loop",
      icon: <RotateCcw className="h-6 w-6 text-green-600" />,
      description: "Repeat while a condition is true",
      syntax: "while condition:\n    # code to execute\n    # update condition",
      examples: [
        {
          title: "Count down",
          code: 'count = 5\nwhile count > 0:\n    print(f"Countdown: {count}")\n    count = count - 1\nprint("Blast off!")'
        },
        {
          title: "User input validation",
          code: 'password = ""\nwhile len(password) < 8:\n    password = input("Enter password (min 8 chars): ")\nprint("Password accepted!")'
        },
        {
          title: "Game loop",
          code: 'playing = True\nscore = 0\nwhile playing:\n    answer = input("Continue? (y/n): ")\n    if answer.lower() == "n":\n        playing = False\n    else:\n        score += 10\nprint(f"Final score: {score}")'
        }
      ],
      color: "from-green-500 to-green-600"
    }
  ]

  const loopControl = [
    {
      statement: "break",
      icon: <AlertTriangle className="h-5 w-5 text-red-600" />,
      description: "Exit the loop immediately",
      example: 'for num in range(1, 11):\n    if num == 7:\n        break\n    print(num)\n# Prints: 1, 2, 3, 4, 5, 6'
    },
    {
      statement: "continue",
      icon: <ArrowRight className="h-5 w-5 text-orange-600" />,
      description: "Skip current iteration and continue to next",
      example: 'for num in range(1, 6):\n    if num == 3:\n        continue\n    print(num)\n# Prints: 1, 2, 4, 5'
    },
    {
      statement: "else",
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
      description: "Execute when loop ends normally (no break)",
      example: 'for num in range(1, 6):\n    if num == 10:\n        break\n    print(num)\nelse:\n    print("Loop completed successfully!")'
    }
  ]

  const commonPatterns = [
    {
      pattern: "Sum of numbers",
      code: 'total = 0\nfor num in range(1, 11):\n    total += num\nprint(f"Sum: {total}")  # Output: 55'
    },
    {
      pattern: "Find maximum",
      code: 'numbers = [23, 45, 12, 67, 34]\nmax_num = numbers[0]\nfor num in numbers:\n    if num > max_num:\n        max_num = num\nprint(f"Maximum: {max_num}")'
    },
    {
      pattern: "Count occurrences",
      code: 'text = "hello world"\nvowel_count = 0\nfor char in text:\n    if char.lower() in "aeiou":\n        vowel_count += 1\nprint(f"Vowels: {vowel_count}")'
    }
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Loops & Iteration
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the art of repetition - learn how to automate repetitive tasks with loops
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {loopTypes.map((loop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${loop.color} flex items-center justify-center mb-4`}>
                {loop.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {loop.type}
              </h3>
              <p className="text-gray-600 mb-4">{loop.description}</p>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">Syntax:</h4>
                <pre className="text-sm font-mono text-gray-800 whitespace-pre-line">{loop.syntax}</pre>
              </div>

              <div className="space-y-4">
                {loop.examples.map((example, exIndex) => (
                  <div key={exIndex} className="border-l-4 border-blue-200 pl-4">
                    <h4 className="font-semibold text-gray-700 mb-2">{example.title}:</h4>
                    <pre className="text-xs font-mono text-gray-700 bg-white p-2 rounded whitespace-pre-line">{example.code}</pre>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Loop Control Statements
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {loopControl.map((control, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  {control.icon}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{control.statement}</h4>
                <p className="text-gray-600 text-sm mb-3">{control.description}</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{control.example}</pre>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Common Loop Patterns
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {commonPatterns.map((pattern, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">{pattern.pattern}</h4>
                <pre className="text-xs font-mono text-gray-700 bg-gray-50 p-3 rounded whitespace-pre-line">{pattern.code}</pre>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}