'use client'

import { motion } from 'framer-motion'
import { Database, Link, Code } from 'lucide-react'

export default function MySQLBasics() {
  const mysqlConcepts = [
    {
      concept: "What is MySQL?",
      icon: <Database className="h-6 w-6 text-blue-600" />,
      description: "Open-source relational database management system",
      details: [
        "Stores data in tables with rows and columns",
        "Uses SQL for data manipulation",
        "Supports ACID transactions",
        "Widely used for web applications"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      concept: "Database Connection",
      icon: <Link className="h-6 w-6 text-green-600" />,
      description: "Establishing connection to MySQL server",
      details: [
        "Host, port, username, password",
        "Database name selection",
        "Connection pooling",
        "Error handling"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      concept: "SQL Operations",
      icon: <Code className="h-6 w-6 text-purple-600" />,
      description: "Basic CRUD operations with MySQL",
      details: [
        "CREATE - Insert new records",
        "READ - Select data",
        "UPDATE - Modify existing data",
        "DELETE - Remove records"
      ],
      color: "from-purple-500 to-purple-600"
    }
  ]

  const connectionExample = {
    title: "Connecting to MySQL",
    description: "Basic connection setup using mysql-connector-python",
    code: `import mysql.connector
from mysql.connector import Error

def create_connection():
    """
    Create a database connection to MySQL server
    
    Returns:
        connection: MySQL connection object or None
    """
    connection = None
    try:
        connection = mysql.connector.connect(
            host='localhost',
            user='your_username',
            password='your_password',
            database='your_database'
        )
        print("Connection to MySQL DB successful")
    except Error as e:
        print(f"The error '{e}' occurred")
    
    return connection

# Usage
connection = create_connection()`
  }

  const crudExamples = [
    {
      operation: "CREATE (INSERT)",
      description: "Add new records to a table",
      code: `def insert_user(connection, name, email, age):
    """
    Insert a new user into the users table
    """
    cursor = connection.cursor()
    sql = "INSERT INTO users (name, email, age) VALUES (%s, %s, %s)"
    values = (name, email, age)
    
    try:
        cursor.execute(sql, values)
        connection.commit()
        print("User inserted successfully")
        return cursor.lastrowid
    except Error as e:
        print(f"Error inserting user: {e}")
        return None
    finally:
        cursor.close()

# Usage
user_id = insert_user(connection, "John Doe", "john@example.com", 25)`
    },
    {
      operation: "READ (SELECT)",
      description: "Retrieve data from the database",
      code: `def get_users(connection):
    """
    Get all users from the database
    """
    cursor = connection.cursor(dictionary=True)
    sql = "SELECT id, name, email, age FROM users"
    
    try:
        cursor.execute(sql)
        users = cursor.fetchall()
        return users
    except Error as e:
        print(f"Error reading users: {e}")
        return []
    finally:
        cursor.close()

# Usage
users = get_users(connection)
for user in users:
    print(f"ID: {user['id']}, Name: {user['name']}, Email: {user['email']}")`
    },
    {
      operation: "UPDATE",
      description: "Modify existing records",
      code: `def update_user_email(connection, user_id, new_email):
    """
    Update user's email address
    """
    cursor = connection.cursor()
    sql = "UPDATE users SET email = %s WHERE id = %s"
    values = (new_email, user_id)
    
    try:
        cursor.execute(sql, values)
        connection.commit()
        print("User email updated successfully")
        return cursor.rowcount
    except Error as e:
        print(f"Error updating user: {e}")
        return 0
    finally:
        cursor.close()

# Usage
rows_affected = update_user_email(connection, 1, "newemail@example.com")`
    },
    {
      operation: "DELETE",
      description: "Remove records from the database",
      code: `def delete_user(connection, user_id):
    """
    Delete a user from the database
    """
    cursor = connection.cursor()
    sql = "DELETE FROM users WHERE id = %s"
    values = (user_id,)
    
    try:
        cursor.execute(sql, values)
        connection.commit()
        print("User deleted successfully")
        return cursor.rowcount
    except Error as e:
        print(f"Error deleting user: {e}")
        return 0
    finally:
        cursor.close()

# Usage
rows_affected = delete_user(connection, 1)`
    }
  ]

  const bestPractices = [
    {
      practice: "Use Prepared Statements",
      description: "Prevent SQL injection attacks",
      example: "cursor.execute('SELECT * FROM users WHERE id = %s', (user_id,))"
    },
    {
      practice: "Handle Exceptions",
      description: "Proper error handling for database operations",
      example: "try:\n    cursor.execute(sql)\nexcept Error as e:\n    print(f'Error: {e}')"
    },
    {
      practice: "Close Connections",
      description: "Always close database connections",
      example: "connection.close()\ncursor.close()"
    },
    {
      practice: "Use Connection Pooling",
      description: "Improve performance with connection reuse",
      example: "from mysql.connector import pooling\npool = pooling.MySQLConnectionPool(...)"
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
            MySQL Database Connectivity
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to connect to and interact with MySQL databases using Python
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {mysqlConcepts.map((concept, index) => (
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
          <h4 className="text-xl font-semibold text-gray-800 mb-3">
            {connectionExample.title}
          </h4>
          <p className="text-gray-600 mb-4">{connectionExample.description}</p>
          <div className="bg-gray-50 rounded-lg p-4">
            <pre className="text-sm font-mono text-gray-700 whitespace-pre-line">{connectionExample.code}</pre>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            CRUD Operations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {crudExamples.map((example, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-800 mb-3">{example.operation}</h4>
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
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Best Practices
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {bestPractices.map((practice, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{practice.practice}</h4>
                <p className="text-gray-600 text-sm mb-3">{practice.description}</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <pre className="text-xs font-mono text-gray-700 whitespace-pre-line">{practice.example}</pre>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}