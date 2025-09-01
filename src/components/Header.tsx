'use client'

import { useState } from 'react'
import { Menu, X, Code, Binary } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Binary className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold gradient-text">Python Fundamentals</span>
              <div className="text-xs text-gray-500">July 17-22, 2025</div>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#programming" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Start Learning</a>
            <a href="#computer-basics" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Continue</a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md rounded-b-lg">
            <div className="flex flex-col space-y-3">
              <a href="#programming" className="text-gray-700 hover:text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">🏠 Start Learning</a>
              <a href="#computer-basics" className="text-gray-700 hover:text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">📚 Continue Learning</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}