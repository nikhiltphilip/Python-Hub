'use client'

import { motion } from 'framer-motion'
import { Package, Import, FileCode, Settings, Calculator, Shuffle } from 'lucide-react'

export default function ModulesBasics() {
  const moduleTypes = [
    {
      type: "Built-in Modules",
      icon: <Package className="h-6 w-6 text-blue-600" />,
      description: "Modules that come pre-installed with Python",
      examples: [
        'import math\nprint(math.pi)  # 3.14159',
        'import random\nprint(random.randint(1, 10))',
        'import datetime\nnow = datetime.datetime.now()'
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      type: "Third-party Modules",
      icon: <Settings className="h-6 w-6 text-green-600" />,
      description: "Modules created by the Python community",
      examples: [
        'import requests\nresponse = requests.get("https://api.example.com")',
        'import pandas as pd\ndf = pd.read_csv("data.csv")',
        'import numpy as np\narray = np.array([1, 2, 3])'
      ],
      color: "from-green-500 to-green-600"
    },
    {
      type: "Custom Modules",
      icon: <FileCode className="h-6 w-6 text-purple-600" />,
      description: "Modules you create for your own projects",
      examples: [
        `# mymodule.py
def greet(name):
    return f"Hello {name}!"`,
        `# main.py
import mymodule
print(mymodule.greet("Alice"))`
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const importMethods = [
    {
      method: "import module_name",
      description: "Import entire module",
      example: 'import math\nresult = math.sqrt(16)\nprint(result)  # Output: 4.0',
      usage: "Use when you need multiple functions from a module"
    },
    {
      method: "from module import function",
      description: "Import specific function",
      example: 'from math import sqrt\nresult = sqrt(16)\nprint(result)  # Output: 4.0',
      usage: "Use when you only need specific functions"
    },
    {
      method: "from module import *",
      description: "Import everything (not recommended)",
      example: 'from math import *\nresult = sqrt(16) + pi\nprint(result)  # Output: 7.14159',
      usage: "Avoid using this - can cause naming conflicts"
    },
    {
      method: "import module as alias",
      description: "Import with custom name",
      example: 'import numpy as np\nimport pandas as pd\narray = np.array([1, 2, 3])\ndf = pd.DataFrame(data)',
      usage: "Use for modules with long names or to avoid conflicts"
    }
  ]

  const standardModules = [
    {
      module: "math",
      description: "Mathematical functions and constants",
      functions: ["sqrt()", "pi", "sin()", "cos()", "log()"],
      example: 'import math\nprint(math.sqrt(25))    # 5.0\nprint(math.pi)         # 3.14159\nprint(math.sin(math.pi/2))  # 1.0'
    },
    {
      module: "random",
      description: "Generate random numbers and choices",
      functions: ["randint()", "choice()", "shuffle()", "random()"],
      example: 'import random\nprint(random.randint(1, 10))     # Random int 1-10\nprint(random.choice(["A", "B", "C"]))  # Random choice\nnumbers = [1, 2, 3, 4, 5]\nrandom.shuffle(numbers)\nprint(numbers)  # Shuffled list'
    },
    {
      module: "datetime",
      description: "Work with dates and times",
      functions: ["datetime.now()", "date.today()", "timedelta()"],
      example: 'import datetime\nnow = datetime.datetime.now()\nprint(now)  # Current date and time\ntoday = datetime.date.today()\nprint(today)  # Current date\nyesterday = today - datetime.timedelta(days=1)\nprint(yesterday)  # Yesterday\'s date'
    },
    {
      module: "os",
      description: "Interact with operating system",
      functions: ["getcwd()", "listdir()", "mkdir()", "path.exists()"],
      example: 'import os\nprint(os.getcwd())           # Current directory\nfiles = os.listdir(".")\nprint(files)                 # List files\nif not os.path.exists("new_folder"):\n    os.mkdir("new_folder")'
    }
  ]

  const creatingModules = [
    {
      step: "Create Module File",
      description: "Create a .py file with your functions",
      code: '# calculator.py\ndef add(x, y):\n    """Add two numbers"""\n    return x + y\n\ndef subtract(x, y):\n    """Subtract two numbers"""\n    return x - y\n\ndef multiply(x, y):\n    """Multiply two numbers"""\n    return x * y\n\ndef divide(x, y):\n    """Divide two numbers"""\n    if y == 0:\n        raise ValueError("Cannot divide by zero")\n    return x / y\n\n# Module-level variable\nPI = 3.14159'
    },
    {
      step: "Import and Use",
      description: "Import your module in other files",
      code: `# main.py
import calculator

result1 = calculator.add(10, 5)
print(f"10 + 5 = {result1}")

result2 = calculator.multiply(4, 3)
print(f"4 × 3 = {result2}")

print(f"PI = {calculator.PI}")`
    },
    {
      step: "Advanced Import",
      description: "Import specific functions or use aliases",
      code: `# main.py
from calculator import add, multiply as mul
import calculator as calc

# Use imported functions directly
result1 = add(10, 5)
print(f"10 + 5 = {result1}")

# Use aliased function
result2 = mul(4, 3)
print(f"4 × 3 = {result2}")

# Use module alias
result3 = calc.divide(15, 3)
print(f"15 ÷ 3 = {result3}")`
    }
  ]

  const practicalExamples = [
    {
      title: "Math Utilities Module",
      description: "Create a module for mathematical operations",
      code: '# math_utils.py\ndef is_prime(n):\n    """Check if a number is prime"""\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\ndef fibonacci(n):\n    """Generate nth Fibonacci number"""\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\ndef factorial(n):\n    """Calculate factorial"""\n    if n <= 1:\n        return 1\n    return n * factorial(n-1)\n\n# main.py\nfrom math_utils import is_prime, fibonacci, factorial\n\nprint(is_prime(17))      # True\nprint(fibonacci(8))      # 21\nprint(factorial(5))      # 120'
    },
    {
      title: "Data Processing Module",
      description: "Module for processing lists and data",
      code: `# data_processor.py
def find_max(numbers):
    """Find maximum value in list"""
    if not numbers:
        return None
    return max(numbers)

def find_min(numbers):
    """Find minimum value in list"""
    if not numbers:
        return None
    return min(numbers)

def calculate_average(numbers):
    """Calculate average of numbers"""
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

def remove_duplicates(items):
    """Remove duplicates from list"""
    return list(set(items))

# main.py
import data_processor as dp

numbers = [1, 5, 2, 8, 3, 8, 1]
print(f"Max: {dp.find_max(numbers)}")
print(f"Min: {dp.find_min(numbers)}")
print(f"Average: {dp.calculate_average(numbers):.1f}")
print(f"Unique: {dp.remove_duplicates(numbers)}")`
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
            Modules - Code Organization
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to organize your code into reusable modules - the foundation of scalable Python applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {moduleTypes.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center mb-4`}>
                {module.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {module.type}
              </h3>
              <p className="text-gray-600 mb-4">{module.description}</p>
              <div className="space-y-2">
                {module.examples.map((example, exIndex) => (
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
            Import Methods
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {importMethods.map((method, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{method.method}</h4>
                <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <code className="text-sm font-mono text-gray-700">{method.example}</code>
                </div>
                <p className="text-xs text-blue-600 italic">{method.usage}</p>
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
            Essential Standard Modules
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {standardModules.map((module, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{module.module}</h4>
                <p className="text-gray-600 text-sm mb-3">{module.description}</p>
                <div className="mb-3">
                  <h5 className="font-medium text-gray-700 text-sm mb-1">Key Functions:</h5>
                  <div className="flex flex-wrap gap-1">
                    {module.functions.map((func, funcIndex) => (
                      <span key={funcIndex} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {func}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{module.example}</pre>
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
            Creating Custom Modules
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {creatingModules.map((step, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-3">{step.step}</h4>
                <p className="text-gray-600 text-sm mb-3">{step.description}</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{step.code}</pre>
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
              <p className="text-gray-600 mb-4">{example.description}</p>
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