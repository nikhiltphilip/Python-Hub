'use client'

import { motion } from 'framer-motion'
import { FunctionSquare, ArrowRight, RotateCcw, Code, Calculator, FileText } from 'lucide-react'

export default function FunctionsBasics() {
  const functionTypes = [
    {
      type: "Built-in Functions",
      icon: <Code className="h-6 w-6 text-blue-600" />,
      description: "Pre-defined functions that come with Python",
      examples: [
        'print("Hello World")',
        'len([1, 2, 3])  # Output: 3',
        'max([5, 2, 8])  # Output: 8',
        'type("hello")   # Output: <class \'str\'>'
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      type: "User-defined Functions",
      icon: <FunctionSquare className="h-6 w-6 text-green-600" />,
      description: "Functions you create to organize your code",
      examples: [
        'def greet(name):\n    return f"Hello {name}!"',
        'def calculate_area(length, width):\n    return length * width',
        'def is_even(number):\n    return number % 2 == 0'
      ],
      color: "from-green-500 to-green-600"
    },
    {
      type: "Recursive Functions",
      icon: <RotateCcw className="h-6 w-6 text-purple-600" />,
      description: "Functions that call themselves",
      examples: [
        'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n-1)',
        'def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)'
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const functionComponents = [
    {
      component: "Function Definition",
      syntax: "def function_name(parameters):\n    # function body\n    return value",
      example: `def calculate_tax(price, tax_rate=0.08):
    """Calculate tax for a given price"""
    tax = price * tax_rate
    return tax

# Usage
tax_amount = calculate_tax(100, 0.1)
print(f"Tax: $" + str(tax_amount))  # Output: Tax: $10.0`
    },
    {
      component: "Parameters & Arguments",
      syntax: `# Required parameters
def greet(name):
    return f"Hello {name}!"

# Default parameters
def power(base, exponent=2):
    return base ** exponent

# Variable arguments
def sum_all(*numbers):
    return sum(numbers)`,
      example: `# Different ways to call functions
print(greet("Alice"))           # Hello Alice!
print(power(3, 4))              # 81
print(power(5))                 # 25 (uses default exponent=2)
print(sum_all(1, 2, 3, 4, 5))  # 15`
    },
    {
      component: "Return Statement",
      syntax: `def function_name(parameters):
    # calculations
    return result
    # code after return is not executed`,
      example: `def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "F"

print(get_grade(85))  # Output: B`
    }
  ]

  const practicalExamples = [
    {
      title: "Temperature Converter",
      description: "Convert between Celsius and Fahrenheit",
      code: `def celsius_to_fahrenheit(celsius):
    """Convert Celsius to Fahrenheit"""
    return (celsius * 9/5) + 32

def fahrenheit_to_celsius(fahrenheit):
    """Convert Fahrenheit to Celsius"""
    return (fahrenheit - 32) * 5/9

# Usage
temp_c = 25
temp_f = celsius_to_fahrenheit(temp_c)
print(f"{temp_c}°C = {temp_f:.1f}°F")

# Convert back
back_to_c = fahrenheit_to_celsius(temp_f)
print(f"{temp_f:.1f}°F = {back_to_c:.1f}°C")`
    },
    {
      title: "Password Validator",
      description: "Check if a password meets security requirements",
      code: `def is_valid_password(password):
    """Check if password meets requirements"""
    if len(password) < 8:
        return False, "Password too short"
    
    has_upper = any(char.isupper() for char in password)
    has_lower = any(char.islower() for char in password)
    has_digit = any(char.isdigit() for char in password)
    
    if not (has_upper and has_lower and has_digit):
        return False, "Must contain upper, lower, and digit"
    
    return True, "Password is valid"

# Test passwords
passwords = ["weak", "Strong123", "password", "MyPass1"]
for pwd in passwords:
    valid, message = is_valid_password(pwd)
    print(f"{pwd}: {message}")`
    },
    {
      title: "Math Calculator",
      description: "Simple calculator with multiple operations",
      code: `def add(x, y):
    return x + y

def subtract(x, y):
    return x - y

def multiply(x, y):
    return x * y

def divide(x, y):
    if y == 0:
        return "Error: Division by zero"
    return x / y

def calculator(operation, x, y):
    """Simple calculator function"""
    operations = {
        "add": add,
        "subtract": subtract,
        "multiply": multiply,
        "divide": divide
    }
    
    if operation in operations:
        return operations[operation](x, y)
    else:
        return "Invalid operation"

# Usage
print(calculator("add", 10, 5))       # 15
print(calculator("multiply", 4, 3))   # 12
print(calculator("divide", 15, 3))    # 5.0`
    },
    {
      title: "Text Analyzer",
      description: "Analyze text for various statistics",
      code: `def analyze_text(text):
    """Analyze text and return statistics"""
    words = text.split()
    sentences = text.split(".")
    
    # Count characters
    char_count = len(text)
    word_count = len(words)
    sentence_count = len([s for s in sentences if s.strip()])
    
    # Average word length
    avg_word_length = sum(len(word) for word in words) / word_count
    
    return {
        "characters": char_count,
        "words": word_count,
        "sentences": sentence_count,
        "avg_word_length": round(avg_word_length, 1)
    }

# Analyze sample text
sample_text = "Python is a powerful programming language. It is easy to learn and use."
stats = analyze_text(sample_text)

print("Text Analysis:")
for key, value in stats.items():
    print(f"{key.capitalize()}: {value}")`
    }
  ]

  const scopeConcepts = [
    {
      concept: "Local Scope",
      description: "Variables defined inside a function",
      example: `def my_function():
    x = 10  # Local variable
    print(x)

my_function()  # Output: 10
print(x)       # Error: x is not defined`
    },
    {
      concept: "Global Scope",
      description: "Variables defined outside functions",
      example: `global_var = "I am global"

def my_function():
    print(global_var)  # Can access global

my_function()  # Output: I am global`
    },
    {
      concept: "Nonlocal Scope",
      description: "Access variables from enclosing functions",
      example: `def outer():
    x = "outer"
    
    def inner():
        nonlocal x
        x = "modified"
        print(f"Inner: {x}")
    
    inner()
    print(f"Outer: {x}")

outer()
# Output: Inner: modified
# Output: Outer: modified`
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
            Functions - Code Organization
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the art of creating reusable code blocks - the building blocks of professional Python programming
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {functionTypes.map((func, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${func.color} flex items-center justify-center mb-4`}>
                {func.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {func.type}
              </h3>
              <p className="text-gray-600 mb-4">{func.description}</p>
              <div className="space-y-2">
                {func.examples.map((example, exIndex) => (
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
            Function Components
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {functionComponents.map((component, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-3">{component.component}</h4>
                <div className="bg-gray-50 rounded-lg p-4 mb-3">
                  <h5 className="font-medium text-gray-700 mb-2">Syntax:</h5>
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{component.syntax}</pre>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h5 className="font-medium text-blue-800 mb-2">Example:</h5>
                  <pre className="text-xs font-mono text-blue-900 whitespace-pre-line">{component.example}</pre>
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
            Variable Scope
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {scopeConcepts.map((scope, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">{scope.concept}</h4>
                <p className="text-gray-600 text-sm mb-3">{scope.description}</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{scope.example}</pre>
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