'use client'

import { motion } from 'framer-motion'
import { Database, Key, Search, Plus, Minus, Zap, BookOpen } from 'lucide-react'

export default function DictionariesBasics() {
  const dictCharacteristics = [
    {
      trait: "Key-Value Pairs",
      icon: <Key className="h-6 w-6 text-blue-600" />,
      description: "Each value is associated with a unique key",
      example: 'student = {"name": "Alice", "age": 25, "grade": "A"}',
      color: "from-blue-500 to-blue-600"
    },
    {
      trait: "Mutable",
      icon: <Zap className="h-6 w-6 text-green-600" />,
      description: "Can add, modify, and remove key-value pairs",
      example: 'person["age"] = 26  # Modify existing\nperson["city"] = "NYC"  # Add new',
      color: "from-green-500 to-green-600"
    },
    {
      trait: "Unordered",
      icon: <Database className="h-6 w-6 text-purple-600" />,
      description: "No guaranteed order (Python 3.7+ maintains insertion order)",
      example: 'dict1 = {"a": 1, "b": 2}\ndict2 = {"b": 2, "a": 1}\n# Same content, different order possible',
      color: "from-purple-500 to-purple-600"
    }
  ]

  const dictOperations = [
    {
      operation: "Creating Dictionaries",
      examples: [
        'empty_dict = {}',
        'person = {"name": "John", "age": 30}',
        'using_dict = dict(name="Jane", age=25)',
        'from_pairs = dict([("x", 1), ("y", 2)])'
      ]
    },
    {
      operation: "Accessing Values",
      examples: [
        'student = {"name": "Bob", "grade": "A", "age": 20}',
        'print(student["name"])     # Output: Bob',
        'print(student.get("grade")) # Output: A',
        'print(student.get("city", "Unknown"))  # Output: Unknown'
      ]
    },
    {
      operation: "Modifying Dictionaries",
      examples: [
        'person = {"name": "Alice", "age": 25}',
        'person["age"] = 26        # Update value',
        'person["city"] = "NYC"    # Add new key-value',
        'del person["age"]         # Remove key-value',
        'person.clear()            # Remove all items'
      ]
    }
  ]

  const dictMethods = [
    { method: ".get(key, default)", description: "Get value safely with default", example: '{"a":1}.get("b", 0) → 0' },
    { method: ".keys()", description: "Get all keys", example: '{"a":1,"b":2}.keys() → ["a", "b"]' },
    { method: ".values()", description: "Get all values", example: '{"a":1,"b":2}.values() → [1, 2]' },
    { method: ".items()", description: "Get all key-value pairs", example: '{"a":1,"b":2}.items() → [("a",1), ("b",2)]' },
    { method: ".update(other)", description: "Merge with another dictionary", example: '{"a":1}.update({"b":2}) → {"a":1,"b":2}' },
    { method: ".pop(key, default)", description: "Remove and return value", example: '{"a":1,"b":2}.pop("a") → 1' }
  ]

  const practicalExamples = [
    {
      title: "Student Grade Book",
      code: 'grades = {\n    "Alice": 95,\n    "Bob": 87,\n    "Charlie": 92,\n    "Diana": 88\n}\n\n# Add new student\ngrades["Eve"] = 90\n\n# Update grade\ngrades["Bob"] = 89\n\n# Calculate average\ntotal = sum(grades.values())\naverage = total / len(grades)\nprint(f"Average grade: {average:.1f}")'
    },
    {
      title: "Word Frequency Counter",
      description: "Count occurrences of each word in text",
      code: 'def count_words(text):\n    words = text.lower().split()\n    frequency = {}\n    \n    for word in words:\n        if word in frequency:\n            frequency[word] += 1\n        else:\n            frequency[word] = 1\n    \n    return frequency\n\ntext = "the cat sat on the mat"\nresult = count_words(text)\nprint(result)\n# Output: {"the": 2, "cat": 1, "sat": 1, "on": 1, "mat": 1}'
    },
    {
      title: "Phone Book Application",
      code: 'phone_book = {\n    "Alice": "555-0101",\n    "Bob": "555-0102",\n    "Charlie": "555-0103"\n}\n\n# Look up number\ndef get_number(name):\n    return phone_book.get(name, "Not found")\n\n# Add new contact\nphone_book["Diana"] = "555-0104"\n\n# List all contacts\nfor name, number in phone_book.items():\n    print(f"{name}: {number}")'
    },
    {
      title: "Configuration Settings",
      code: 'config = {\n    "database": {\n        "host": "localhost",\n        "port": 5432,\n        "name": "mydb"\n    },\n    "api": {\n        "url": "https://api.example.com",\n        "timeout": 30,\n        "retries": 3\n    },\n    "features": {\n        "dark_mode": True,\n        "notifications": False\n    }\n}\n\n# Access nested values\ndb_host = config["database"]["host"]\ntimeout = config["api"]["timeout"]\n\nprint(f"Database: {db_host}:" + str(config["database"]["port"]))\nprint(f"API timeout: {timeout} seconds")'
    }
  ]

  const dictIteration = [
    {
      pattern: "Iterate over keys",
      code: 'person = {"name": "Alice", "age": 25, "city": "NYC"}\nfor key in person:\n    print(f"{key}: {person[key]}")\n\n# Or more explicitly:\nfor key in person.keys():\n    print(f"{key}: {person[key]}")'
    },
    {
      pattern: "Iterate over values",
      code: 'grades = {"Alice": 95, "Bob": 87, "Charlie": 92}\nfor grade in grades.values():\n    print(f"Grade: {grade}")\n\n# Calculate sum\ntotal = sum(grades.values())\nprint(f"Total: {total}")'
    },
    {
      pattern: "Iterate over key-value pairs",
      code: 'student = {"name": "Alice", "age": 25, "grade": "A"}\nfor key, value in student.items():\n    print(f"{key}: {value}")\n\n# Unpacking also works:\nfor item in student.items():\n    key, value = item\n    print(f"{key} -> {value}")'
    }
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
            Dictionaries - Key-Value Pairs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master Python's most powerful data structure - fast lookups and flexible data organization
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {dictCharacteristics.map((trait, index) => (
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
            Dictionary Operations
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {dictOperations.map((operation, index) => (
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
            Essential Dictionary Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {dictMethods.map((method, index) => (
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
            Dictionary Iteration Patterns
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {dictIteration.map((pattern, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">{pattern.pattern}</h4>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{pattern.code}</pre>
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