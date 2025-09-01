'use client'

import { motion } from 'framer-motion'
import { FileText, File, Save, FolderOpen, FileType, Database } from 'lucide-react'

export default function FileHandling() {
  const fileOperations = [
    {
      operation: "Reading Files",
      icon: <FolderOpen className="h-6 w-6 text-blue-600" />,
      description: "Open and read content from files",
      methods: [
        {
          method: ".read()",
          description: "Read entire file content",
          example: 'with open("file.txt", "r") as file:\n    content = file.read()\n    print(content)'
        },
        {
          method: ".readline()",
          description: "Read one line at a time",
          example: 'with open("file.txt", "r") as file:\n    line = file.readline()\n    print(line.strip())'
        },
        {
          method: ".readlines()",
          description: "Read all lines into a list",
          example: 'with open("file.txt", "r") as file:\n    lines = file.readlines()\n    for line in lines:\n        print(line.strip())'
        }
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      operation: "Writing Files",
      icon: <Save className="h-6 w-6 text-green-600" />,
      description: "Create and write content to files",
      methods: [
        {
          method: ".write()",
          description: "Write string to file",
          example: 'with open("output.txt", "w") as file:\n    file.write("Hello World!\\n")\n    file.write("This is a new line.")'
        },
        {
          method: ".writelines()",
          description: "Write list of strings",
          example: 'lines = ["Line 1\\n", "Line 2\\n", "Line 3\\n"]\nwith open("output.txt", "w") as file:\n    file.writelines(lines)'
        }
      ],
      color: "from-green-500 to-green-600"
    },
    {
      operation: "File Modes",
      icon: <FileType className="h-6 w-6 text-purple-600" />,
      description: "Different ways to open files",
      modes: [
        { mode: '"r"', description: "Read (default) - file must exist", example: 'open("file.txt", "r")' },
        { mode: '"w"', description: "Write - creates/overwrites file", example: 'open("file.txt", "w")' },
        { mode: '"a"', description: "Append - adds to end of file", example: 'open("file.txt", "a")' },
        { mode: '"r+"', description: "Read and write", example: 'open("file.txt", "r+")' },
        { mode: '"w+"', description: "Read and write (overwrites)", example: 'open("file.txt", "w+")' },
        { mode: '"a+"', description: "Read and append", example: 'open("file.txt", "a+")' }
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const fileTypes = [
    {
      type: "Text Files",
      icon: <FileText className="h-5 w-5 text-blue-600" />,
      description: "Plain text files (.txt, .py, .html, etc.)",
      example: '# Reading text file\nwith open("story.txt", "r", encoding="utf-8") as file:\n    content = file.read()\n    print(content)\n\n# Writing text file\nwith open("output.txt", "w", encoding="utf-8") as file:\n    file.write("Hello, World!\\n")\n    file.write("This is a text file.")'
    },
    {
      type: "CSV Files",
      icon: <Database className="h-5 w-5 text-green-600" />,
      description: "Comma-separated values (.csv)",
      example: 'import csv\n\n# Reading CSV\nwith open("data.csv", "r") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)\n\n# Writing CSV\nwith open("output.csv", "w", newline="") as file:\n    writer = csv.writer(file)\n    writer.writerow(["Name", "Age", "City"])\n    writer.writerow(["Alice", 25, "NYC"])'
    },
    {
      type: "JSON Files",
      icon: <File className="h-5 w-5 text-purple-600" />,
      description: "JavaScript Object Notation (.json)",
      example: 'import json\n\ndata = {\n    "name": "Alice",\n    "age": 25,\n    "city": "New York"\n}\n\n# Writing JSON\nwith open("data.json", "w") as file:\n    json.dump(data, file, indent=2)\n\n# Reading JSON\nwith open("data.json", "r") as file:\n    loaded_data = json.load(file)\n    print(loaded_data["name"])'
    }
  ]

  const practicalExamples = [
    {
      title: "Student Grade Manager",
      description: "Read student data from file and calculate grades",
      code: '# grades.txt content:\n# Alice,95,87,92\n# Bob,78,85,88\n# Charlie,92,90,85\n\ndef calculate_average(grades):\n    return sum(grades) / len(grades)\n\ndef get_letter_grade(avg):\n    if avg >= 90: return "A"\n    elif avg >= 80: return "B"\n    elif avg >= 70: return "C"\n    else: return "F"\n\n# Read and process grades\nstudents = []\nwith open("grades.txt", "r") as file:\n    for line in file:\n        if line.strip():\n            parts = line.strip().split(",")\n            name = parts[0]\n            grades = [int(g) for g in parts[1:]]\n            avg = calculate_average(grades)\n            letter = get_letter_grade(avg)\n            students.append((name, avg, letter))\n\n# Display results\nfor name, avg, letter in students:\n    print(f"{name}: {avg:.1f} ({letter})")'
    },
    {
      title: "Word Frequency Analyzer",
      description: "Analyze text file and count word frequencies",
      code: 'from collections import Counter\nimport string\n\ndef clean_word(word):\n    """Remove punctuation and convert to lowercase"""\n    return word.strip(string.punctuation).lower()\n\ndef analyze_text_file(filename):\n    """Analyze word frequency in text file"""\n    word_count = Counter()\n    \n    with open(filename, "r", encoding="utf-8") as file:\n        for line in file:\n            words = line.split()\n            for word in words:\n                clean = clean_word(word)\n                if clean:  # Skip empty strings\n                    word_count[clean] += 1\n    \n    return word_count\n\n# Analyze file\nfilename = "sample_text.txt"\nfrequencies = analyze_text_file(filename)\n\n# Display top 10 most common words\nprint("Top 10 most common words:")\nfor word, count in frequencies.most_common(10):\n    print(f"{word}: {count}")'
    },
    {
      title: "Configuration File Manager",
      description: "Read and write configuration settings",
      code: 'def load_config(filename):\n    """Load configuration from file"""\n    config = {}\n    try:\n        with open(filename, "r") as file:\n            for line in file:\n                if line.strip() and not line.startswith("#"):\n                    key, value = line.strip().split("=", 1)\n                    # Try to convert to appropriate type\n                    if value.isdigit():\n                        config[key.strip()] = int(value)\n                    elif value.lower() in ("true", "false"):\n                        config[key.strip()] = value.lower() == "true"\n                    else:\n                        config[key.strip()] = value.strip()\n    except FileNotFoundError:\n        print(f"Config file {filename} not found")\n    return config\n\ndef save_config(filename, config):\n    """Save configuration to file"""\n    with open(filename, "w") as file:\n        file.write("# Configuration file\\n")\n        for key, value in config.items():\n            file.write(f"{key}={value}\\n")\n\n# Usage\nconfig = load_config("settings.txt")\nprint("Current config:", config)\n\n# Modify and save\nconfig["theme"] = "dark"\nconfig["font_size"] = 14\nsave_config("settings.txt", config)\nprint("Configuration saved!")'
    },
    {
      title: "Log File Processor",
      description: "Process and analyze log files",
      code: `import re
from datetime import datetime

def parse_log_line(line):
    """Parse a single log line"""
    # Example log format: [2023-08-15 10:30:45] INFO: User login successful
    pattern = r"\\[([^\\]]+)\\]\\s+(\\w+):\\s+(.+)"
    match = re.match(pattern, line)
    if match:
        timestamp_str, level, message = match.groups()
        timestamp = datetime.strptime(timestamp_str, "%Y-%m-%d %H:%M:%S")
        return {
            "timestamp": timestamp,
            "level": level,
            "message": message
        }
    return None

def analyze_log_file(filename):
    """Analyze log file for patterns"""
    error_count = 0
    warning_count = 0
    info_count = 0
    
    with open(filename, "r") as file:
        for line in file:
            parsed = parse_log_line(line)
            if parsed:
                level = parsed["level"]
                if level == "ERROR":
                    error_count += 1
                elif level == "WARNING":
                    warning_count += 1
                elif level == "INFO":
                    info_count += 1
    
    return {
        "errors": error_count,
        "warnings": warning_count,
        "info": info_count
    }

# Analyze log file
stats = analyze_log_file("application.log")
print("Log Analysis:")
print(f"Errors: {stats['errors']}")
print(f"Warnings: {stats['warnings']}")
print(f"Info messages: {stats['info']}")`
    }
  ]

  const bestPractices = [
    {
      practice: "Use 'with' statement",
      description: "Automatically handles file closing",
      good: 'with open("file.txt", "r") as file:\n    content = file.read()',
      bad: 'file = open("file.txt", "r")\ncontent = file.read()\nfile.close()  # Easy to forget!'
    },
    {
      practice: "Specify encoding",
      description: "Handle text encoding properly",
      good: 'with open("file.txt", "r", encoding="utf-8") as file:\n    content = file.read()',
      bad: 'with open("file.txt", "r") as file:\n    content = file.read()  # May cause encoding issues'
    },
    {
      practice: "Handle exceptions",
      description: "Handle file operation errors",
      good: 'try:\n    with open("file.txt", "r") as file:\n        content = file.read()\nexcept FileNotFoundError:\n    print("File not found")\nexcept PermissionError:\n    print("Permission denied")',
      bad: 'with open("file.txt", "r") as file:\n    content = file.read()  # Crashes on error'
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
            File Handling - Data Persistence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to read from and write to files - essential for data storage and processing in real applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {fileOperations.map((operation, index) => (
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

              {operation.methods && (
                <div className="space-y-3">
                  {operation.methods.map((method, methodIndex) => (
                    <div key={methodIndex} className="border-l-4 border-blue-200 pl-3">
                      <code className="font-mono text-blue-600 font-semibold">{method.method}</code>
                      <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                      <div className="bg-gray-50 rounded-lg p-2 mt-2">
                        <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{method.example}</pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {operation.modes && (
                <div className="space-y-2">
                  {operation.modes.map((mode, modeIndex) => (
                    <div key={modeIndex} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <code className="font-mono text-purple-600 font-semibold">{mode.mode}</code>
                      <span className="text-sm text-gray-600 flex-1 mx-3">{mode.description}</span>
                      <code className="font-mono text-xs text-gray-500">{mode.example}</code>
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
            Working with Different File Types
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {fileTypes.map((fileType, index) => (
              <div key={index}>
                <div className="flex items-center mb-3">
                  {fileType.icon}
                  <h4 className="font-semibold text-gray-800 ml-2">{fileType.type}</h4>
                </div>
                <p className="text-gray-600 text-sm mb-3">{fileType.description}</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{fileType.example}</pre>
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
            Best Practices for File Handling
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {bestPractices.map((practice, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-2">{practice.practice}</h4>
                <p className="text-gray-600 text-sm mb-3">{practice.description}</p>
                <div className="mb-3">
                  <h5 className="text-green-700 font-medium text-sm mb-1">✅ Good:</h5>
                  <div className="bg-green-50 rounded-lg p-2">
                    <pre className="text-xs font-mono text-green-800 whitespace-pre-line">{practice.good}</pre>
                  </div>
                </div>
                <div>
                  <h5 className="text-red-700 font-medium text-sm mb-1">❌ Bad:</h5>
                  <div className="bg-red-50 rounded-lg p-2">
                    <pre className="text-xs font-mono text-red-800 whitespace-pre-line">{practice.bad}</pre>
                  </div>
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