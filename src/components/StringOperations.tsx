'use client'

import { motion } from 'framer-motion'
import { Type, Scissors, Search, ArrowUp, ArrowDown, Hash, Repeat } from 'lucide-react'

export default function StringOperations() {
  const stringOperations = [
    {
      operation: "Concatenation (+)",
      icon: <Type className="h-6 w-6 text-blue-600" />,
      description: "Joining strings together",
      example: '"Hello" + " " + "World" = "Hello World"',
      code: 'first_name = "John"\nlast_name = "Doe"\nfull_name = first_name + " " + last_name\nprint(full_name)  # Output: John Doe',
      color: "from-blue-500 to-blue-600"
    },
    {
      operation: "Length (len())",
      icon: <Hash className="h-6 w-6 text-green-600" />,
      description: "Count characters in a string",
      example: 'len("Python") = 6',
      code: 'text = "Hello World"\nprint(len(text))  # Output: 11',
      color: "from-green-500 to-green-600"
    },
    {
      operation: "Slicing [start:end]",
      icon: <Scissors className="h-6 w-6 text-purple-600" />,
      description: "Extract part of a string",
      example: '"Python"[0:3] = "Pyt"',
      code: 'word = "Python"\nprint(word[0:3])    # Output: Pyt\nprint(word[2:5])    # Output: tho\nprint(word[:3])     # Output: Pyt\nprint(word[3:])     # Output: hon',
      color: "from-purple-500 to-purple-600"
    },
    {
      operation: "Upper/Lower Case",
      icon: <ArrowUp className="h-6 w-6 text-orange-600" />,
      description: "Change case of letters",
      example: '"hello".upper() = "HELLO"',
      code: 'text = "Hello World"\nprint(text.upper())    # Output: HELLO WORLD\nprint(text.lower())    # Output: hello world\nprint(text.title())    # Output: Hello World',
      color: "from-orange-500 to-orange-600"
    },
    {
      operation: "Find & Replace",
      icon: <Search className="h-6 w-6 text-red-600" />,
      description: "Search and modify strings",
      example: '"Hello World".replace("World", "Python")',
      code: 'text = "I love JavaScript"\nprint(text.find("love"))        # Output: 2\nnew_text = text.replace("JavaScript", "Python")\nprint(new_text)               # Output: I love Python',
      color: "from-red-500 to-red-600"
    },
    {
      operation: "Split & Join",
      icon: <Repeat className="h-6 w-6 text-indigo-600" />,
      description: "Break apart and combine strings",
      example: '"a,b,c".split(",") = ["a", "b", "c"]',
      code: 'csv_data = "John,Doe,30,Engineer"\nparts = csv_data.split(",")\nprint(parts)              # Output: ["John", "Doe", "30", "Engineer"]\n\nwords = ["Hello", "World", "Python"]\nsentence = " ".join(words)\nprint(sentence)           # Output: Hello World Python',
      color: "from-indigo-500 to-indigo-600"
    }
  ]

  const stringMethods = [
    { method: ".strip()", description: "Remove whitespace from start/end", example: '"  hello  ".strip() = "hello"' },
    { method: ".startswith()", description: "Check if string starts with substring", example: '"Python".startswith("Py") = True' },
    { method: ".endswith()", description: "Check if string ends with substring", example: '"Python".endswith("on") = True' },
    { method: ".count()", description: "Count occurrences of substring", example: '"hello world".count("l") = 3' },
    { method: ".index()", description: "Find position of substring", example: '"Python".index("th") = 2' },
    { method: ".isalpha()", description: "Check if all characters are letters", example: '"Python".isalpha() = True' },
    { method: ".isdigit()", description: "Check if all characters are digits", example: '"123".isdigit() = True' }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            String Operations & Methods
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to manipulate and work with text in Python - one of the most powerful features for data processing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {stringOperations.map((operation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${operation.color} flex items-center justify-center mb-4`}>
                {operation.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {operation.operation}
              </h3>
              <p className="text-gray-600 mb-3">{operation.description}</p>
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-sm font-mono text-gray-700">{operation.example}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <pre className="text-xs font-mono text-blue-800 whitespace-pre-line">{operation.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Essential String Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {stringMethods.map((method, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <code className="font-mono text-blue-600 font-semibold">{method.method}</code>
                <div>
                  <p className="text-gray-700 text-sm">{method.description}</p>
                  <p className="text-xs text-gray-500 font-mono mt-1">{method.example}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}