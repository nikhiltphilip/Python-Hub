'use client'

import { motion } from 'framer-motion'
import { Shuffle, Plus, Minus, Search, Zap, Target } from 'lucide-react'

export default function SetsBasics() {
  const setCharacteristics = [
    {
      trait: "Unique Elements",
      icon: <Target className="h-6 w-6 text-blue-600" />,
      description: "Automatically removes duplicates",
      example: 'numbers = {1, 2, 2, 3, 3, 3}\nprint(numbers)  # Output: {1, 2, 3}',
      color: "from-blue-500 to-blue-600"
    },
    {
      trait: "Unordered",
      icon: <Shuffle className="h-6 w-6 text-green-600" />,
      description: "No index-based access",
      example: 'fruits = {"apple", "banana", "cherry"}\nprint(fruits[0])  # ERROR! No indexing',
      color: "from-green-500 to-green-600"
    },
    {
      trait: "Mutable",
      icon: <Zap className="h-6 w-6 text-purple-600" />,
      description: "Can add and remove elements",
      example: 'colors = {"red", "blue"}\ncolors.add("green")\ncolors.remove("red")\nprint(colors)  # Output: {"blue", "green"}',
      color: "from-purple-500 to-purple-600"
    }
  ]

  const setOperations = [
    {
      operation: "Creating Sets",
      examples: [
        'empty_set = set()  # Not {} (that\'s a dict)',
        'numbers = {1, 2, 3, 4, 5}',
        'fruits = {"apple", "banana", "orange"}',
        'from_list = set([1, 2, 2, 3, 3, 3])  # {1, 2, 3}'
      ]
    },
    {
      operation: "Adding Elements",
      examples: [
        'fruits = {"apple", "banana"}',
        'fruits.add("cherry")',
        'fruits.update(["orange", "grape"])',
        'print(fruits)  # {"apple", "banana", "cherry", "orange", "grape"}'
      ]
    },
    {
      operation: "Removing Elements",
      examples: [
        'numbers = {1, 2, 3, 4, 5}',
        'numbers.remove(3)     # Error if not found',
        'numbers.discard(10)   # No error if not found',
        'removed = numbers.pop()  # Remove random element',
        'numbers.clear()       # Remove all elements'
      ]
    }
  ]

  const setMethods = [
    { method: ".add(item)", description: "Add single element", example: '{1,2}.add(3) → {1,2,3}' },
    { method: ".update(iterable)", description: "Add multiple elements", example: '{1,2}.update([3,4]) → {1,2,3,4}' },
    { method: ".remove(item)", description: "Remove element (error if not found)", example: '{1,2,3}.remove(2) → {1,3}' },
    { method: ".discard(item)", description: "Remove element (no error if not found)", example: '{1,2,3}.discard(4) → {1,2,3}' },
    { method: ".pop()", description: "Remove and return random element", example: '{1,2,3}.pop() → removes random element' },
    { method: ".clear()", description: "Remove all elements", example: '{1,2,3}.clear() → set()' }
  ]

  const mathematicalSets = [
    {
      operation: "Union (| or .union())",
      description: "Combine all elements from both sets",
      example: '{1,2,3} | {3,4,5} = {1,2,3,4,5}',
      code: 'set1 = {1, 2, 3}\nset2 = {3, 4, 5}\nunion = set1 | set2\nprint(union)  # {1, 2, 3, 4, 5}'
    },
    {
      operation: "Intersection (& or .intersection())",
      description: "Elements present in both sets",
      example: '{1,2,3} & {2,3,4} = {2,3}',
      code: 'set1 = {1, 2, 3}\nset2 = {2, 3, 4}\nintersection = set1 & set2\nprint(intersection)  # {2, 3}'
    },
    {
      operation: "Difference (- or .difference())",
      description: "Elements in first set but not in second",
      example: '{1,2,3} - {2,3,4} = {1}',
      code: 'set1 = {1, 2, 3}\nset2 = {2, 3, 4}\ndifference = set1 - set2\nprint(difference)  # {1}'
    },
    {
      operation: "Symmetric Difference (^ or .symmetric_difference())",
      description: "Elements in either set but not in both",
      example: '{1,2,3} ^ {2,3,4} = {1,4}',
      code: 'set1 = {1, 2, 3}\nset2 = {2, 3, 4}\nsym_diff = set1 ^ set2\nprint(sym_diff)  # {1, 4}'
    }
  ]

  const practicalExamples = [
    {
      title: "Remove Duplicates from List",
      code: 'numbers = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]\nunique_numbers = list(set(numbers))\nprint(unique_numbers)  # [1, 2, 3, 4] (order may vary)'
    },
    {
      title: "Find Common Elements",
      description: "Find students who like both subjects",
      code: 'math_lovers = {"Alice", "Bob", "Charlie", "Diana"}\nscience_lovers = {"Bob", "Charlie", "Eve", "Frank"}\n\nboth_subjects = math_lovers & science_lovers\nprint(f"Like both: {both_subjects}")  # {"Bob", "Charlie"}\n\nonly_math = math_lovers - science_lovers\nprint(f"Only math: {only_math}")      # {"Alice", "Diana"}'
    },
    {
      title: "Check Membership Efficiently",
      code: 'banned_users = {"spammer123", "troll456", "bot789"}\n\nusername = "spammer123"\nif username in banned_users:\n    print("Access denied!")\nelse:\n    print("Welcome!")'
    },
    {
      title: "Word Frequency Analysis",
      code: 'text = "the quick brown fox jumps over the lazy dog"\nwords = text.split()\nunique_words = set(words)\n\nprint(f"Total words: {len(words)}")\nprint(f"Unique words: {len(unique_words)}")\nprint(f"Duplicates found: {len(words) - len(unique_words)}")'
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
            Sets - Unordered Unique Collections
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover Python's mathematical sets - perfect for unique elements and fast membership testing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {setCharacteristics.map((trait, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${trait.color} flex items-center justify-center mb-4`}>
                {trait.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {trait.trait}
              </h3>
              <p className="text-gray-600 mb-4">{trait.description}</p>
              <div className="bg-gray-50 rounded-lg p-3">
                <code className="text-sm font-mono text-gray-700">{trait.example}</code>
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
            Set Operations
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {setOperations.map((operation, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-3">{operation.operation}</h4>
                <div className="space-y-2">
                  {operation.examples.map((example, exIndex) => (
                    <div key={exIndex} className="bg-gray-50 rounded-lg p-3">
                      <code className="text-sm font-mono text-gray-700">{example}</code>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Essential Set Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {setMethods.map((method, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <code className="font-mono text-blue-600 font-semibold text-sm">{method.method}</code>
                <div className="flex-1">
                  <p className="text-gray-700 text-sm">{method.description}</p>
                  <p className="text-xs text-gray-500 font-mono mt-1">{method.example}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Mathematical Set Operations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {mathematicalSets.map((operation, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{operation.operation}</h4>
                <p className="text-gray-600 text-sm mb-3">{operation.description}</p>
                <div className="bg-blue-50 rounded-lg p-3 mb-3">
                  <code className="text-sm font-mono text-blue-800">{operation.example}</code>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{operation.code}</pre>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {practicalExamples.map((example, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                {example.title}
              </h4>
              {example.description && (
                <p className="text-gray-600 mb-4">{example.description}</p>
              )}
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{example.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}