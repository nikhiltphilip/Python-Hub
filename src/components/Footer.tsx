import { Github, Heart, Calendar } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold">Python Fundamentals</span>
            </div>
            <p className="text-gray-400 mb-4">
              Master the core concepts of programming with Python - July 17-22, 2025 Sessions
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>📅</span>
              <span>July 17-22, 2025</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Topics Covered</h4>
            <ul className="space-y-2 text-gray-400">
              <li>• Software Fundamentals</li>
              <li>• Data Types & Variables</li>
              <li>• Operators & Decision Making</li>
              <li>• Number Systems</li>
              <li>• Computer Architecture</li>
              <li>• Operating Systems</li>
              <li>• Programming Languages</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <div className="space-y-3">
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
                <span>Source Code</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <span>📚</span>
                <span>Study Materials</span>
              </a>
            </div>
            <p className="text-gray-400 mt-6 text-sm">
              Made with <Heart className="h-4 w-4 inline text-red-500" /> for Python learners
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Python Programming Fundamentals | July 17-22, 2025 Learning Sessions
          </p>
        </div>
      </div>
    </footer>
  )
}