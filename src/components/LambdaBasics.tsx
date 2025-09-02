'use client'

import { motion } from 'framer-motion'
import { Zap, Code, Calculator } from 'lucide-react'

export default function LambdaBasics() {
  const lambdaConcepts = [
    {
      concept: "What is Lambda?",
      icon: <Zap className="h-6 w-6 text-yellow-600" />,
      description: "Anonymous functions that can be defined in a single line",
      details: [
        "No function name required",
        "Can take multiple arguments",
        "Returns a single expression",
        "Often used with higher-order functions"
      ],
      color: "from-yellow-500 to-yellow-600"
    },
    {
      concept: "Lambda Syntax",
      icon: <Code className="h-6 w-6 text-blue-600" />,
      description: "Basic syntax for creating lambda functions",
      details: [
        "lambda arguments: expression",
        "Arguments separated by commas",
        "Expression is evaluated and returned",
        "No explicit return statement"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      concept: "Use Cases",
      icon: <Calculator className="h-6 w-6 text-green-600" />,
      description: "Common scenarios where lambda functions are useful",
      details: [
        "Sorting with custom keys",
        "Filtering data",
        "Mapping transformations",
        "Simple calculations"
      ],
      color: "from-green-500 to-green-600"
    }
  ]

  const lambdaExamples = [
    {
      title: "Basic Lambda Function",
      description: "Simple lambda that squares a number",
      code: `# Traditional function
def square(x):
    return x ** 2

# Equivalent lambda
square_lambda = lambda x: x ** 2

print(square(5))          # Output: 25
print(square_lambda(5))   # Output: 25`
    },
    {
      title: "Multiple Arguments",
      description: "Lambda with multiple parameters",
      code: `# Add two numbers
add = lambda x, y: x + y
print(add(3, 4))  # Output: 7

# Calculate area
area = lambda length, width: length * width
print(area(5, 3))  # Output: 15`
    },
    {
      title: "Lambda with Conditionals",
      description: "Using conditional expressions in lambda",
      code: `# Check if number is even
is_even = lambda x: "Even" if x % 2 == 0 else "Odd"
print(is_even(4))  # Output: Even
print(is_even(7))  # Output: Odd

# Get maximum of two numbers
maximum = lambda x, y: x if x > y else y
print(maximum(10, 20))  # Output: 20`
    }
  ]

  const practicalExamples = [
    {
      title: "Sorting with Lambda",
      description: "Use lambda as key function for sorting",
      code: `# List of tuples
students = [
    ("Alice", 85),
    ("Bob", 92),
    ("Charlie", 78)
]

# Sort by grade (second element)
sorted_students = sorted(students, key=lambda x: x[1])
print(sorted_students)
# Output: [('Charlie', 78), ('Alice', 85), ('Bob', 92)]

# Sort by name (first element)
sorted_by_name = sorted(students, key=lambda x: x[0])
print(sorted_by_name)
# Output: [('Alice', 85), ('Bob', 92), ('Charlie', 78)]`
    },
    {
      title: "Filtering with Lambda",
      description: "Use lambda with filter() function",
      code: `numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Filter even numbers
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)  # Output: [2, 4, 6, 8, 10]

# Filter numbers greater than 5
greater_than_5 = list(filter(lambda x: x > 5, numbers))
print(greater_than_5)  # Output: [6, 7, 8, 9, 10]`
    },
    {
      title: "Mapping with Lambda",
      description: "Transform data using lambda with map()",
      code: `numbers = [1, 2, 3, 4, 5]

# Square each number
squares = list(map(lambda x: x ** 2, numbers))
print(squares)  # Output: [1, 4, 9, 16, 25]

# Convert to strings
strings = list(map(lambda x: str(x), numbers))
print(strings)  # Output: ['1', '2', '3', '4', '5']

# Add 10 to each number
plus_ten = list(map(lambda x: x + 10, numbers))
print(plus_ten)  # Output: [11, 12, 13, 14, 15]`
    },
    {
      title: "Lambda in List Comprehensions",
      description: "Combining lambda with other Python features",
      code: `# Using lambda in list comprehension
numbers = [1, 2, 3, 4, 5, 6]

# Filter and transform in one step
result = [x**2 for x in numbers if (lambda y: y % 2 == 0)(x)]
print(result)  # Output: [4, 16, 36]

# More practical example
words = ["apple", "banana", "cherry", "date"]

# Get words longer than 5 characters
long_words = list(filter(lambda w: len(w) > 5, words))
print(long_words)  # Output: ['banana', 'cherry']`
    }
  ]

  const lambdaVsDef = [
    {
      aspect: "Syntax",
      traditional: "def function_name(parameters):\n    return expression",
      lambda: "lambda parameters: expression",
      note: "Lambda is more concise for simple functions"
    },
    {
      aspect: "Statements",
      traditional: "Can contain multiple statements",
      lambda: "Single expression only",
      note: "Use def for complex logic"
    },
    {
      aspect: "Name",
      traditional: "Has a function name",
      lambda: "Anonymous (no name)",
      note: "Lambda functions are nameless"
    },
    {
      aspect: "Usage",
      traditional: "Can be called by name",
      lambda: "Used where function is needed",
      note: "Lambda often used as arguments"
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
            Lambda Functions - Anonymous Functions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the art of creating concise, single-expression functions without names
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {lambdaConcepts.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${concept.color} flex items-center justify-center mb-4`}>
                {concept.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {concept.concept}
              </h3>
              <p className="text-gray-600 mb-4">{concept.description}</p>
              <ul className="space-y-2">
                {concept.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
                    {detail}
                  </li>
                ))}
              </ul>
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
            Lambda Function Examples
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {lambdaExamples.map((example, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-3">{example.title}</h4>
                <p className="text-gray-600 text-sm mb-3">{example.description}</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{example.code}</pre>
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
            Lambda vs def Functions
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 font-semibold">Aspect</th>
                  <th className="text-left py-2 px-4 font-semibold">Traditional def</th>
                  <th className="text-left py-2 px-4 font-semibold">Lambda</th>
                  <th className="text-left py-2 px-4 font-semibold">Note</th>
                </tr>
              </thead>
              <tbody>
                {lambdaVsDef.map((comparison, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4 font-medium">{comparison.aspect}</td>
                    <td className="py-3 px-4 text-gray-700">{comparison.traditional}</td>
                    <td className="py-3 px-4 text-gray-700">{comparison.lambda}</td>
                    <td className="py-3 px-4 text-gray-600">{comparison.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              <p className="text-gray-600 mb-4">{example.description}</p>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm font-mono text-gray-700 whitespace-pre-line">{example.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}