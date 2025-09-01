'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Shield, CheckCircle, XCircle, FileX, Calculator } from 'lucide-react'

export default function ErrorHandling() {
  const exceptionTypes = [
    {
      exception: "ValueError",
      icon: <XCircle className="h-6 w-6 text-red-600" />,
      description: "Raised when operation receives argument with wrong value",
      examples: [
        'int("abc")  # Cannot convert string to int',
        'float("hello")  # Invalid literal for float()',
        'list("string")[10]  # Index out of range'
      ],
      color: "from-red-500 to-red-600"
    },
    {
      exception: "TypeError",
      icon: <AlertTriangle className="h-6 w-6 text-orange-600" />,
      description: "Raised when operation is applied to wrong type",
      examples: [
        'len(5)  # len() expects sequence, got int',
        '"hello" + 5  # Cannot concatenate str and int',
        'max("hello")  # max() expects iterable of numbers'
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      exception: "FileNotFoundError",
      icon: <FileX className="h-6 w-6 text-blue-600" />,
      description: "Raised when trying to access non-existent file",
      examples: [
        'open("nonexistent.txt")  # File doesn\'t exist',
        'with open("missing.csv", "r") as f: pass'
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      exception: "ZeroDivisionError",
      icon: <Calculator className="h-6 w-6 text-purple-600" />,
      description: "Raised when dividing by zero",
      examples: [
        '10 / 0  # Division by zero',
        '5 % 0  # Modulo by zero',
        'x = 0; y = 10 / x  # Indirect division by zero'
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const tryExceptPatterns = [
    {
      pattern: "Basic try-except",
      description: "Catch any exception",
      code: `try:
    result = 10 / 0
except:
    print("An error occurred")
    result = 0

print(f"Result: {result}")`
    },
    {
      pattern: "Specific exception handling",
      description: "Catch specific types of exceptions",
      code: `try:
    number = int(input("Enter a number: "))
    result = 100 / number
except ValueError:
    print("Please enter a valid number")
except ZeroDivisionError:
    print("Cannot divide by zero")
except Exception as e:
    print(f"An unexpected error: {e}")`
    },
    {
      pattern: "try-except-else-finally",
      description: "Complete error handling structure",
      code: `def divide_numbers(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Cannot divide by zero")
        return None
    except TypeError:
        print("Both arguments must be numbers")
        return None
    else:
        print("Division successful")
        return result
    finally:
        print("Division operation completed")

# Test the function
divide_numbers(10, 2)   # Success
divide_numbers(10, 0)   # ZeroDivisionError
divide_numbers(10, "a") # TypeError`
    },
    {
      pattern: "Raising exceptions",
      description: "Manually raise exceptions when needed",
      code: `def validate_age(age):
    if not isinstance(age, int):
        raise TypeError("Age must be an integer")
    if age < 0:
        raise ValueError("Age cannot be negative")
    if age > 150:
        raise ValueError("Age seems unrealistic")
    return True

# Test validation
try:
    validate_age(25)      # Valid
    validate_age(-5)      # ValueError
    validate_age("25")    # TypeError
except (ValueError, TypeError) as e:
    print(f"Validation error: {e}")`
    }
  ]

  const customExceptions = [
    {
      title: "Creating Custom Exceptions",
      description: "Define your own exception classes for specific error conditions",
      code: `class InsufficientFundsError(Exception):
    """Raised when account has insufficient funds"""
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Insufficient funds: balance $" + str(balance) + ", needed $" + str(amount))

class InvalidAmountError(Exception):
    """Raised when transaction amount is invalid"""
    pass

def withdraw(account_balance, amount):
    if amount <= 0:
        raise InvalidAmountError("Withdrawal amount must be positive")
    if amount > account_balance:
        raise InsufficientFundsError(account_balance, amount)
    return account_balance - amount

# Test custom exceptions
try:
    withdraw(100, 150)  # InsufficientFundsError
except InsufficientFundsError as e:
    print(f"Transaction failed: {e}")

try:
    withdraw(100, -50)  # InvalidAmountError
except InvalidAmountError as e:
    print(f"Invalid amount: {e}")`
    },
    {
      title: "Exception Hierarchy",
      description: "Understanding Python's exception class hierarchy",
      code: `# Python exception hierarchy
# BaseException
# ├── Exception
# │   ├── ValueError
# │   ├── TypeError
# │   ├── FileNotFoundError
# │   └── Custom exceptions
# ├── KeyboardInterrupt
# └── SystemExit

# Catching multiple related exceptions
try:
    # Some operation that might fail
    pass
except (ValueError, TypeError) as e:
    print(f"Input error: {e}")
except FileNotFoundError as e:
    print(f"File error: {e}")
except Exception as e:
    print(f"Unexpected error: {e}")

# Using exception attributes
try:
    int("abc")
except ValueError as e:
    print(f"Error type: {type(e).__name__}")
    print(f"Error message: {e}")
    print(f"Error args: {e.args}")`
    }
  ]

  const practicalExamples = [
    {
      title: "Safe File Processor",
      description: "Handle file operations with proper error handling",
      code: `def read_file_safely(filename):
    """Read file with comprehensive error handling"""
    try:
        with open(filename, "r", encoding="utf-8") as file:
            content = file.read()
            return content, None
    except FileNotFoundError:
        return None, "File not found"
    except PermissionError:
        return None, "Permission denied"
    except UnicodeDecodeError:
        return None, "File encoding error"
    except Exception as e:
        return None, f"Unexpected error: {e}"

def process_file(filename):
    """Process file with error recovery"""
    content, error = read_file_safely(filename)
    
    if error:
        print(f"Error reading file: {error}")
        return False
    
    try:
        # Process the content
        lines = content.split("\\n")
        word_count = sum(len(line.split()) for line in lines)
        print(f"File processed successfully: {word_count} words")
        return True
    except Exception as e:
        print(f"Error processing content: {e}")
        return False

# Test with different scenarios
process_file("existing_file.txt")   # Success
process_file("nonexistent.txt")      # File not found
process_file("/root/secret.txt")     # Permission denied`
    },
    {
      title: "Calculator with Error Handling",
      description: "Build a robust calculator that handles all edge cases",
      code: `def safe_divide(a, b):
    """Divide with error handling"""
    try:
        return a / b
    except ZeroDivisionError:
        return "Error: Division by zero"
    except (TypeError, ValueError):
        return "Error: Invalid input types"

def calculator():
    """Interactive calculator with error handling"""
    operations = {
        "+": lambda x, y: x + y,
        "-": lambda x, y: x - y,
        "*": lambda x, y: x * y,
        "/": safe_divide
    }
    
    while True:
        try:
            # Get user input
            expression = input("Enter calculation (or 'quit'): ").strip()
            
            if expression.lower() == "quit":
                break
            
            # Parse expression
            if len(expression.split()) != 3:
                print("Format: number operator number")
                continue
            
            num1_str, op, num2_str = expression.split()
            
            # Convert to numbers
            num1 = float(num1_str)
            num2 = float(num2_str)
            
            # Perform calculation
            if op not in operations:
                print("Supported operators: +, -, *, /")
                continue
            
            result = operations[op](num1, num2)
            
            if isinstance(result, str):  # Error message
                print(result)
            else:
                print(f"Result: {result}")
            
        except ValueError:
            print("Error: Please enter valid numbers")
        except KeyboardInterrupt:
            print("\\nCalculator terminated")
            break
        except Exception as e:
            print(f"Unexpected error: {e}")

# Run calculator
calculator()`
    },
    {
      title: "Data Validator",
      description: "Validate user input data with comprehensive error handling",
      code: `class ValidationError(Exception):
    """Custom exception for validation errors"""
    pass

def validate_user_data(user_data):
    """Validate user registration data"""
    errors = []
    
    # Validate name
    if not user_data.get("name"):
        errors.append("Name is required")
    elif not isinstance(user_data["name"], str):
        errors.append("Name must be a string")
    elif len(user_data["name"]) < 2:
        errors.append("Name must be at least 2 characters")
    
    # Validate age
    try:
        age = int(user_data.get("age", 0))
        if age < 0:
            errors.append("Age cannot be negative")
        elif age > 150:
            errors.append("Age seems unrealistic")
    except (ValueError, TypeError):
        errors.append("Age must be a valid number")
    
    # Validate email
    email = user_data.get("email", "")
    if not email:
        errors.append("Email is required")
    elif "@" not in email or "." not in email:
        errors.append("Invalid email format")
    
    if errors:
        raise ValidationError("; ".join(errors))
    
    return True

# Test validation
valid_user = {
    "name": "Alice Johnson",
    "age": 25,
    "email": "alice@example.com"
}

invalid_user = {
    "name": "",
    "age": "not_a_number",
    "email": "invalid-email"
}

try:
    validate_user_data(valid_user)
    print("Valid user data")
except ValidationError as e:
    print(f"Validation failed: {e}")

try:
    validate_user_data(invalid_user)
    print("Valid user data")
except ValidationError as e:
    print(f"Validation failed: {e}")`
    },
    {
      title: "Network Request Handler",
      description: "Handle network requests with proper error handling and retries",
      code: `import time

class NetworkError(Exception):
    """Custom exception for network errors"""
    pass

def make_request(url, max_retries=3, delay=1):
    """Make HTTP request with retry logic"""
    for attempt in range(max_retries):
        try:
            # Simulate network request
            if attempt < 2:  # Fail first two attempts
                raise ConnectionError("Connection failed")
            
            # Simulate successful response
            return f"Response from {url}"
            
        except ConnectionError as e:
            if attempt == max_retries - 1:
                raise NetworkError(f"Failed after {max_retries} attempts: {e}")
            
            print(f"Attempt {attempt + 1} failed, retrying in {delay}s...")
            time.sleep(delay)
            delay *= 2  # Exponential backoff
            
        except Exception as e:
            raise NetworkError(f"Unexpected network error: {e}")

def fetch_data(url):
    """Fetch data with comprehensive error handling"""
    try:
        response = make_request(url)
        print(f"Success: {response}")
        return response
    except NetworkError as e:
        print(f"Network error: {e}")
        return None
    except KeyboardInterrupt:
        print("Request cancelled by user")
        return None
    except Exception as e:
        print(f"Unexpected error: {e}")
        return None

# Test the network handler
result = fetch_data("https://api.example.com/data")
if result:
    print("Data fetched successfully")
else:
    print("Failed to fetch data")`
    }
  ]

  const bestPractices = [
    {
      tip: "Be specific with exception types",
      good: 'try:\n    result = int(user_input)\nexcept ValueError:\n    print("Please enter a number")',
      bad: 'try:\n    result = int(user_input)\nexcept:\n    print("An error occurred")'
    },
    {
      tip: "Use finally for cleanup",
      good: 'file = None\ntry:\n    file = open("data.txt")\n    # process file\nfinally:\n    if file:\n        file.close()',
      bad: 'file = open("data.txt")\n# process file\nfile.close()  # May not execute if error occurs'
    },
    {
      tip: "Don't catch Exception broadly",
      good: 'except (ValueError, TypeError) as e:\n    handle_input_error(e)',
      bad: 'except Exception as e:\n    pass  # Silently ignores all errors'
    },
    {
      tip: "Provide meaningful error messages",
      good: 'raise ValueError("Age must be between 0 and 150")',
      bad: 'raise ValueError("Invalid value")'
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
            Error Handling & Exceptions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the art of handling errors gracefully - write robust Python programs that don't crash unexpectedly
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {exceptionTypes.map((exception, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${exception.color} flex items-center justify-center mb-4`}>
                {exception.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {exception.exception}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">{exception.description}</p>
              <div className="space-y-2">
                {exception.examples.map((example, exIndex) => (
                  <div key={exIndex} className="bg-gray-50 rounded-lg p-2">
                    <code className="text-xs font-mono text-gray-700">{example}</code>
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
            Try-Except Patterns
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {tryExceptPatterns.map((pattern, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-2">{pattern.pattern}</h4>
                <p className="text-gray-600 text-sm mb-3">{pattern.description}</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{pattern.code}</pre>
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
            Custom Exceptions & Advanced Concepts
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {customExceptions.map((custom, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-2">{custom.title}</h4>
                <p className="text-gray-600 text-sm mb-3">{custom.description}</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{custom.code}</pre>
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
            Best Practices for Error Handling
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {bestPractices.map((practice, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-2">{practice.tip}</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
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