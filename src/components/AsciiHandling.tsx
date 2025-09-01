'use client'

import { motion } from 'framer-motion'
import { Hash, ArrowRight, Type, Calculator, Zap } from 'lucide-react'

export default function AsciiHandling() {
  const asciiBasics = [
    {
      concept: "ASCII Values",
      icon: <Hash className="h-6 w-6 text-blue-600" />,
      description: "Every character has a numeric code (0-127)",
      examples: [
        { char: "'A'", value: 65 },
        { char: "'a'", value: 97 },
        { char: "'0'", value: 48 },
        { char: "' '", value: 32 }
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      concept: "Character Conversion",
      icon: <ArrowRight className="h-6 w-6 text-green-600" />,
      description: "Convert between characters and their ASCII values",
      functions: [
        { func: "ord()", description: "Character to ASCII", example: "ord('A') = 65" },
        { func: "chr()", description: "ASCII to Character", example: "chr(65) = 'A'" }
      ],
      color: "from-green-500 to-green-600"
    }
  ]

  const asciiApplications = [
    {
      title: "Caesar Cipher",
      description: "Simple encryption by shifting characters",
      code: 'def caesar_cipher(text, shift):\n    result = ""\n    for char in text:\n        if char.isalpha():\n            base = ord("A") if char.isupper() else ord("a")\n            result += chr((ord(char) - base + shift) % 26 + base)\n        else:\n            result += char\n    return result\n\nprint(caesar_cipher("HELLO", 3))  # Output: KHOOR'
    },
    {
      title: "Character Classification",
      description: "Check character types using ASCII ranges",
      code: 'def is_uppercase(char):\n    return 65 <= ord(char) <= 90\n\ndef is_lowercase(char):\n    return 97 <= ord(char) <= 122\n\ndef is_digit(char):\n    return 48 <= ord(char) <= 57\n\nprint(is_uppercase("A"))  # True\nprint(is_lowercase("z"))  # True\nprint(is_digit("5"))      # True'
    },
    {
      title: "String to ASCII Art",
      description: "Convert text to ASCII values",
      code: 'def text_to_ascii(text):\n    ascii_values = []\n    for char in text:\n        ascii_values.append(ord(char))\n    return ascii_values\n\ndef ascii_to_text(ascii_list):\n    text = ""\n    for value in ascii_list:\n        text += chr(value)\n    return text\n\nmessage = "Hi!"\nascii_codes = text_to_ascii(message)\nprint(ascii_codes)  # [72, 105, 33]\nprint(ascii_to_text(ascii_codes))  # Hi!'
    }
  ]

  const asciiTable = [
    { range: "0-31", category: "Control Characters", examples: "NULL, TAB, ENTER" },
    { range: "32-47", category: "Punctuation", examples: "Space, !, \", #" },
    { range: "48-57", category: "Digits", examples: "0-9" },
    { range: "58-64", category: "More Punctuation", examples: ":, ;, <, =" },
    { range: "65-90", category: "Uppercase Letters", examples: "A-Z" },
    { range: "91-96", category: "More Punctuation", examples: "[, \\, ], ^, _" },
    { range: "97-122", category: "Lowercase Letters", examples: "a-z" },
    { range: "123-127", category: "More Punctuation", examples: "{, |, }, ~, DEL" }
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
            ASCII Character Handling
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understand how computers represent text - the foundation of character encoding and text processing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {asciiBasics.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${concept.color} flex items-center justify-center mb-4`}>
                {concept.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {concept.concept}
              </h3>
              <p className="text-gray-600 mb-4">{concept.description}</p>

              {concept.examples && (
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {concept.examples.map((example, exIndex) => (
                    <div key={exIndex} className="bg-gray-50 rounded-lg p-3 text-center">
                      <div className="font-mono text-lg text-blue-600">{example.char}</div>
                      <div className="text-sm text-gray-600">ASCII: {example.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {concept.functions && (
                <div className="space-y-3">
                  {concept.functions.map((func, funcIndex) => (
                    <div key={funcIndex} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <code className="font-mono text-blue-600 font-semibold">{func.func}</code>
                      <span className="text-sm text-gray-600">{func.description}</span>
                      <code className="font-mono text-sm text-gray-700">{func.example}</code>
                    </div>
                  ))}
                </div>
              )}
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
            ASCII Table Overview
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-green-50">
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">ASCII Range</th>
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">Category</th>
                  <th className="border border-gray-300 p-4 text-left font-bold text-gray-800">Examples</th>
                </tr>
              </thead>
              <tbody>
                {asciiTable.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="border border-gray-300 p-4 font-mono font-semibold text-blue-600">{row.range}</td>
                    <td className="border border-gray-300 p-4 font-semibold text-gray-800">{row.category}</td>
                    <td className="border border-gray-300 p-4 text-sm text-gray-600">{row.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {asciiApplications.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                {app.title}
              </h4>
              <p className="text-gray-600 mb-4">{app.description}</p>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{app.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}