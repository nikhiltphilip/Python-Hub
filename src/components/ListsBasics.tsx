'use client'

import { motion } from 'framer-motion'
import { List, Plus, Minus, Search, Shuffle, ArrowUp, ArrowDown } from 'lucide-react'

export default function ListsBasics() {
  const listOperations = [
    {
      operation: "Creating Lists",
      icon: <Plus className="h-6 w-6 text-blue-600" />,
      description: "How to create and initialize lists",
      examples: [
        'empty_list = []',
        'numbers = [1, 2, 3, 4, 5]',
        'fruits = ["apple", "banana", "orange"]',
        'mixed = [1, "hello", True, 3.14]'
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      operation: "Accessing Elements",
      icon: <Search className="h-6 w-6 text-green-600" />,
      description: "Get elements by index (starts from 0)",
      examples: [
        'fruits = ["apple", "banana", "orange"]',
        'print(fruits[0])    # Output: apple',
        'print(fruits[1])    # Output: banana',
        'print(fruits[-1])   # Output: orange (last element)'
      ],
      color: "from-green-500 to-green-600"
    },
    {
      operation: "Modifying Lists",
      icon: <Shuffle className="h-6 w-6 text-purple-600" />,
      description: "Change, add, or remove elements",
      examples: [
        'fruits[1] = "grape"    # Change element',
        'fruits.append("mango") # Add to end',
        'fruits.insert(1, "kiwi") # Insert at position',
        'fruits.remove("apple") # Remove by value'
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const listMethods = [
    { method: ".append(item)", description: "Add item to end of list", example: '[1,2].append(3) → [1,2,3]' },
    { method: ".insert(index, item)", description: "Insert item at specific position", example: '[1,3].insert(1,2) → [1,2,3]' },
    { method: ".remove(item)", description: "Remove first occurrence of item", example: '[1,2,3,2].remove(2) → [1,3,2]' },
    { method: ".pop(index)", description: "Remove and return item at index", example: '[1,2,3].pop(1) → 2, list becomes [1,3]' },
    { method: ".index(item)", description: "Find index of first occurrence", example: '[1,2,3].index(2) → 1' },
    { method: ".count(item)", description: "Count occurrences of item", example: '[1,2,2,3].count(2) → 2' },
    { method: ".sort()", description: "Sort list in ascending order", example: '[3,1,2].sort() → [1,2,3]' },
    { method: ".reverse()", description: "Reverse the list order", example: '[1,2,3].reverse() → [3,2,1]' }
  ]

  const listSlicing = [
    {
      slice: "list[start:end]",
      description: "Get elements from start to end-1",
      example: 'numbers = [0,1,2,3,4,5]\nnumbers[1:4] → [1,2,3]'
    },
    {
      slice: "list[start:]",
      description: "From start to end of list",
      example: 'numbers[2:] → [2,3,4,5]'
    },
    {
      slice: "list[:end]",
      description: "From beginning to end-1",
      example: 'numbers[:3] → [0,1,2]'
    },
    {
      slice: "list[::step]",
      description: "Every step-th element",
      example: 'numbers[::2] → [0,2,4]'
    }
  ]

  const practicalExamples = [
    {
      title: "Shopping List Manager",
      code: 'shopping_list = ["milk", "bread", "eggs"]\n\n# Add items\nshopping_list.append("butter")\nshopping_list.insert(1, "cheese")\n\n# Remove items\nshopping_list.remove("bread")\ncompleted_item = shopping_list.pop(0)\n\nprint(f"Completed: {completed_item}")\nprint(f"Remaining: {shopping_list}")'
    },
    {
      title: "Grade Calculator",
      code: 'grades = [85, 92, 78, 96, 88]\n\n# Calculate average\ntotal = 0\nfor grade in grades:\n    total += grade\naverage = total / len(grades)\n\n# Find highest and lowest\nhighest = max(grades)\nlowest = min(grades)\n\nprint(f"Average: {average:.1f}")\nprint(f"Highest: {highest}, Lowest: {lowest}")'
    },
    {
      title: "List Comprehension",
      description: "Create new lists from existing ones",
      code: '# Create list of squares\nnumbers = [1, 2, 3, 4, 5]\nsquares = [x**2 for x in numbers]\nprint(squares)  # [1, 4, 9, 16, 25]\n\n# Filter even numbers\nevens = [x for x in numbers if x % 2 == 0]\nprint(evens)    # [2, 4]'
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
            Lists - Mutable Sequences
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master Python's most versatile data structure - ordered, changeable collections that can hold any type of data
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {listOperations.map((operation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${operation.color} flex items-center justify-center mb-4`}>
                {operation.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {operation.operation}
              </h3>
              <p className="text-gray-600 mb-4">{operation.description}</p>
              <div className="space-y-2">
                {operation.examples.map((example, exIndex) => (
                  <div key={exIndex} className="bg-gray-50 rounded-lg p-3">
                    <code className="text-sm font-mono text-gray-700">{example}</code>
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
            Essential List Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {listMethods.map((method, index) => (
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
            List Slicing
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {listSlicing.map((slice, index) => (
              <div key={index} className="border-l-4 border-blue-200 pl-4">
                <code className="font-mono text-blue-600 font-semibold">{slice.slice}</code>
                <p className="text-gray-700 text-sm mt-1">{slice.description}</p>
                <div className="bg-gray-50 rounded-lg p-3 mt-2">
                  <code className="text-sm font-mono text-gray-700">{slice.example}</code>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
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