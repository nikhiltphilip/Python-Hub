'use client'

import { motion } from 'framer-motion'
import { Lock, Database, ArrowRight, Shield, Zap } from 'lucide-react'

export default function TuplesBasics() {
  const tupleCharacteristics = [
    {
      trait: "Immutable",
      icon: <Lock className="h-6 w-6 text-red-600" />,
      description: "Cannot be modified after creation",
      example: 'coordinates = (10, 20)\ncoordinates[0] = 15  # ERROR!',
      color: "from-red-500 to-red-600"
    },
    {
      trait: "Ordered",
      icon: <ArrowRight className="h-6 w-6 text-blue-600" />,
      description: "Elements maintain their position",
      example: 'colors = ("red", "green", "blue")\nprint(colors[1])  # Output: green',
      color: "from-blue-500 to-blue-600"
    },
    {
      trait: "Heterogeneous",
      icon: <Database className="h-6 w-6 text-purple-600" />,
      description: "Can contain different data types",
      example: 'person = ("John", 25, True, 75.5)',
      color: "from-purple-500 to-purple-600"
    }
  ]

  const tupleOperations = [
    {
      operation: "Creating Tuples",
      examples: [
        'empty_tuple = ()',
        'single_item = (42,)  # Note the comma!',
        'coordinates = (10, 20)',
        'rgb = ("red", "green", "blue")',
        'person = ("Alice", 30, "Engineer")'
      ]
    },
    {
      operation: "Accessing Elements",
      examples: [
        'fruits = ("apple", "banana", "cherry")',
        'print(fruits[0])     # Output: apple',
        'print(fruits[1:3])   # Output: ("banana", "cherry")',
        'print(fruits[-1])    # Output: cherry (last element)'
      ]
    },
    {
      operation: "Tuple Unpacking",
      examples: [
        'point = (10, 20)',
        'x, y = point        # x=10, y=20',
        'name, age, job = ("Bob", 25, "Designer")',
        'first, *rest = (1, 2, 3, 4)  # first=1, rest=[2,3,4]'
      ]
    }
  ]

  const tupleMethods = [
    { method: ".count(item)", description: "Count occurrences of item", example: '(1,2,3,2).count(2) → 2' },
    { method: ".index(item)", description: "Find index of first occurrence", example: '(1,2,3).index(2) → 1' }
  ]

  const practicalUses = [
    {
      title: "Coordinates & Points",
      description: "Store x,y coordinates that shouldn't change",
      code: 'def distance(point1, point2):\n    x1, y1 = point1\n    x2, y2 = point2\n    return ((x2-x1)**2 + (y2-y1)**2)**0.5\n\nhome = (0, 0)\nstore = (3, 4)\nprint(distance(home, store))  # Output: 5.0'
    },
    {
      title: "RGB Color Values",
      description: "Store color values that shouldn't be modified",
      code: 'def mix_colors(color1, color2):\n    r1, g1, b1 = color1\n    r2, g2, b2 = color2\n    return ((r1+r2)//2, (g1+g2)//2, (b1+b2)//2)\n\nred = (255, 0, 0)\nblue = (0, 0, 255)\npurple = mix_colors(red, blue)\nprint(purple)  # Output: (127, 0, 127)'
    },
    {
      title: "Function Return Values",
      description: "Return multiple values from functions",
      code: `def get_user_info():
    return ("Alice", 28, "Engineer")

def calculate_stats(numbers):
    return (min(numbers), max(numbers), sum(numbers)/len(numbers))

name, age, job = get_user_info()
print(f"{name} is {age} years old and works as {job}")

stats = calculate_stats([1, 2, 3, 4, 5])
print(f"Min: {stats[0]}, Max: {stats[1]}, Avg: {stats[2]:.1f}")`
    },
    {
      title: "Dictionary Keys",
      description: "Use tuples as immutable dictionary keys",
      code: 'locations = {}\nlocations[(40.7128, -74.0060)] = "New York"\nlocations[(34.0522, -118.2437)] = "Los Angeles"\n\n# Find city by coordinates\ncoords = (40.7128, -74.0060)\nprint(f"City: {locations[coords]}")'
    }
  ]

  const tupleVsList = [
    {
      aspect: "Mutability",
      tuple: "Immutable (cannot change)",
      list: "Mutable (can modify)",
      useCase: "Use tuple for data that shouldn't change"
    },
    {
      aspect: "Performance",
      tuple: "Faster (smaller memory footprint)",
      list: "Slower (more memory overhead)",
      useCase: "Use tuple for better performance"
    },
    {
      aspect: "Methods",
      tuple: "Limited methods (count, index)",
      list: "Many methods (append, remove, sort)",
      useCase: "Use list when you need to modify data"
    },
    {
      aspect: "Usage",
      tuple: "Fixed data, return values, coordinates",
      list: "Dynamic collections, queues, stacks",
      useCase: "Choose based on your data's nature"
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
            Tuples - Immutable Sequences
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn about Python's immutable sequences - perfect for data that should never change
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {tupleCharacteristics.map((trait, index) => (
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
            Tuple Operations
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {tupleOperations.map((operation, index) => (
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
            Tuple Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {tupleMethods.map((method, index) => (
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Tuple vs List Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-blue-50">
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">Aspect</th>
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">Tuple</th>
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">List</th>
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">When to Use</th>
                </tr>
              </thead>
              <tbody>
                {tupleVsList.map((comparison, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="border border-gray-300 p-4 font-semibold text-gray-800">{comparison.aspect}</td>
                    <td className="border border-gray-300 p-4 text-gray-700">{comparison.tuple}</td>
                    <td className="border border-gray-300 p-4 text-gray-700">{comparison.list}</td>
                    <td className="border border-gray-300 p-4 text-sm text-gray-600">{comparison.useCase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {practicalUses.map((use, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                {use.title}
              </h4>
              <p className="text-gray-600 mb-4">{use.description}</p>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{use.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}