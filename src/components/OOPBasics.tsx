'use client'

import { motion } from 'framer-motion'
import { Box, Layers, Shield } from 'lucide-react'

export default function OOPBasics() {
  const oopConcepts = [
    {
      concept: "What is OOP?",
      icon: <Box className="h-6 w-6 text-blue-600" />,
      description: "Object-Oriented Programming paradigm that uses objects and classes",
      details: [
        "Organizes code around data and behavior",
        "Models real-world entities",
        "Promotes code reusability",
        "Supports encapsulation and abstraction"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      concept: "Classes and Objects",
      icon: <Layers className="h-6 w-6 text-green-600" />,
      description: "Blueprints and instances of those blueprints",
      details: [
        "Class: Blueprint/template",
        "Object: Instance of a class",
        "Attributes: Data stored in objects",
        "Methods: Functions defined in classes"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      concept: "Four Pillars",
      icon: <Shield className="h-6 w-6 text-purple-600" />,
      description: "Core principles of Object-Oriented Programming",
      details: [
        "Encapsulation: Data hiding",
        "Inheritance: Code reusability",
        "Polymorphism: Multiple forms",
        "Abstraction: Hiding complexity"
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const classExamples = [
    {
      title: "Basic Class Definition",
      description: "Creating a simple class with attributes and methods",
      code: 'class Car:\n    """A simple Car class"""\n    \n    def __init__(self, make, model, year):\n        """Constructor method - initializes object attributes"""\n        self.make = make\n        self.model = model\n        self.year = year\n        self.mileage = 0\n    \n    def drive(self, miles):\n        """Method to simulate driving"""\n        self.mileage += miles\n        print(f"Driving {miles} miles. Total mileage: {self.mileage}")\n    \n    def get_info(self):\n        """Method to get car information"""\n        return f"{self.year} {self.make} {self.model}"\n\n# Creating objects (instances)\ncar1 = Car("Toyota", "Camry", 2020)\ncar2 = Car("Honda", "Civic", 2019)\n\nprint(car1.get_info())  # Output: 2020 Toyota Camry\ncar1.drive(100)\nprint(f"Mileage: {car1.mileage}")  # Output: Mileage: 100'
    },
    {
      title: "Class vs Instance Attributes",
      description: "Understanding the difference between class and instance variables",
      code: 'class Dog:\n    # Class attribute (shared by all instances)\n    species = "Canis familiaris"\n    \n    def __init__(self, name, breed):\n        # Instance attributes (unique to each instance)\n        self.name = name\n        self.breed = breed\n        self.tricks = []  # Instance attribute\n    \n    def add_trick(self, trick):\n        self.tricks.append(trick)\n    \n    def get_info(self):\n        return f"{self.name} is a {self.breed}"\n\n# Creating instances\ndog1 = Dog("Buddy", "Golden Retriever")\ndog2 = Dog("Max", "German Shepherd")\n\nprint(Dog.species)     # Output: Canis familiaris\nprint(dog1.species)    # Output: Canis familiaris\nprint(dog2.species)    # Output: Canis familiaris\n\ndog1.add_trick("sit")\ndog2.add_trick("roll over")\n\nprint(dog1.tricks)     # Output: [\'sit\']\nprint(dog2.tricks)     # Output: [\'roll over\']'
    }
  ]

  const inheritanceExamples = [
    {
      title: "Basic Inheritance",
      description: "Creating child classes that inherit from parent classes",
      code: 'class Animal:\n    """Parent class"""\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        return "Some sound"\n    \n    def eat(self):\n        return f"{self.name} is eating"\n\nclass Dog(Animal):\n    """Child class inheriting from Animal"""\n    def speak(self):\n        return "Woof!"\n    \n    def fetch(self):\n        return f"{self.name} is fetching the ball"\n\nclass Cat(Animal):\n    """Another child class"""\n    def speak(self):\n        return "Meow!"\n    \n    def climb(self):\n        return f"{self.name} is climbing"\n\n# Creating instances\ndog = Dog("Buddy")\ncat = Cat("Whiskers")\n\nprint(dog.speak())     # Output: Woof!\nprint(cat.speak())     # Output: Meow!\nprint(dog.eat())       # Output: Buddy is eating\nprint(dog.fetch())     # Output: Buddy is fetching the ball'
    },
    {
      title: "Method Overriding and super()",
      description: "Overriding parent methods and calling parent methods",
      code: 'class Vehicle:\n    def __init__(self, make, model):\n        self.make = make\n        self.model = model\n    \n    def start(self):\n        return f"{self.make} {self.model} is starting"\n    \n    def stop(self):\n        return f"{self.make} {self.model} is stopping"\n\nclass ElectricCar(Vehicle):\n    def __init__(self, make, model, battery_capacity):\n        # Call parent constructor\n        super().__init__(make, model)\n        self.battery_capacity = battery_capacity\n    \n    def start(self):\n        # Override parent method\n        return f"{self.make} {self.model} is starting silently"\n    \n    def charge(self):\n        return f"Charging {self.battery_capacity}kWh battery"\n\n# Creating instance\ntesla = ElectricCar("Tesla", "Model 3", 75)\n\nprint(tesla.start())      # Output: Tesla Model 3 is starting silently\nprint(tesla.stop())       # Output: Tesla Model 3 is stopping\nprint(tesla.charge())     # Output: Charging 75kWh battery'
    }
  ]

  const polymorphismExamples = [
    {
      title: "Polymorphism with Methods",
      description: "Same method name, different implementations",
      code: 'class Shape:\n    def area(self):\n        pass\n    \n    def perimeter(self):\n        pass\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    \n    def area(self):\n        return self.width * self.height\n    \n    def perimeter(self):\n        return 2 * (self.width + self.height)\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        self.radius = radius\n    \n    def area(self):\n        return 3.14159 * self.radius ** 2\n    \n    def perimeter(self):\n        return 2 * 3.14159 * self.radius\n\n# Function that works with any shape\ndef print_shape_info(shape):\n    print(f"Area: {shape.area()}")\n    print(f"Perimeter: {shape.perimeter()}")\n\n# Creating different shapes\nrect = Rectangle(5, 3)\ncircle = Circle(4)\n\nprint("Rectangle:")\nprint_shape_info(rect)\n\nprint("\\nCircle:")\nprint_shape_info(circle)'
    },
    {
      title: "Duck Typing",
      description: "Python's approach to polymorphism",
      code: 'class Dog:\n    def speak(self):\n        return "Woof!"\n\nclass Cat:\n    def speak(self):\n        return "Meow!"\n\nclass Duck:\n    def speak(self):\n        return "Quack!"\n\ndef make_animal_speak(animal):\n    """Works with any object that has a speak() method"""\n    return animal.speak()\n\n# Creating instances\ndog = Dog()\ncat = Cat()\nduck = Duck()\n\nanimals = [dog, cat, duck]\n\nfor animal in animals:\n    print(make_animal_speak(animal))\n\n# Output:\n# Woof!\n# Meow!\n# Quack!'
    }
  ]

  const encapsulationExample = {
    title: "Encapsulation with Private Attributes",
    description: "Hiding internal data and providing controlled access",
    code: 'class BankAccount:\n    def __init__(self, account_number, initial_balance):\n        self.account_number = account_number\n        self.__balance = initial_balance  # Private attribute\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n            print(f"Deposited ${amount}")\n        else:\n            print("Invalid deposit amount")\n    \n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:\n            self.__balance -= amount\n            print(f"Withdrew ${amount}")\n        else:\n            print("Invalid withdrawal amount")\n    \n    def get_balance(self):\n        return self.__balance\n    \n    def __str__(self):\n        return f"Account {self.account_number}: ${self.__balance}"\n\n# Creating account\naccount = BankAccount("12345", 1000)\n\nprint(account)              # Output: Account 12345: $1000\naccount.deposit(500)        # Output: Deposited $500\naccount.withdraw(200)       # Output: Withdrew $200\nprint(account.get_balance()) # Output: 1300\n\n# Trying to access private attribute directly (not recommended)\n# print(account.__balance)  # AttributeError\n# But can be accessed with name mangling\nprint(account._BankAccount__balance)  # Output: 1300'
  }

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
            Object-Oriented Programming (OOP)
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn the fundamentals of OOP including classes, objects, inheritance, and polymorphism
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {oopConcepts.map((concept, index) => (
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
            Classes and Objects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {classExamples.map((example, index) => (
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
            Inheritance
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {inheritanceExamples.map((example, index) => (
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
            Polymorphism
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {polymorphismExamples.map((example, index) => (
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
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h4 className="text-xl font-semibold text-gray-800 mb-3">
            {encapsulationExample.title}
          </h4>
          <p className="text-gray-600 mb-4">{encapsulationExample.description}</p>
          <div className="bg-gray-50 rounded-lg p-4">
            <pre className="text-sm font-mono text-gray-700 whitespace-pre-line">{encapsulationExample.code}</pre>
          </div>
        </motion.div>
      </div>
    </section>
  )
}