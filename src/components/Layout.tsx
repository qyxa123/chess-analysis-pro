import React from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Chess.com 风格的顶部导航 */}
      <nav className="bg-green-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-green-700 font-bold text-lg">♔</span>
                </div>
                <h1 className="text-xl font-bold text-white">Chess Analysis Pro</h1>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === '/'
                    ? 'bg-green-800 text-white'
                    : 'text-green-100 hover:text-white hover:bg-green-600'
                }`}
              >
                导入对局
              </Link>
              <Link
                to="/library"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === '/library'
                    ? 'bg-green-800 text-white'
                    : 'text-green-100 hover:text-white hover:bg-green-600'
                }`}
              >
                对局库
              </Link>
              <Link
                to="/analysis"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === '/analysis'
                    ? 'bg-green-800 text-white'
                    : 'text-green-100 hover:text-white hover:bg-green-600'
                }`}
              >
                自助分析
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* 主内容区域 */}
      <main className="max-w-full mx-auto">
        {children}
      </main>
    </div>
  )
}

export default Layout