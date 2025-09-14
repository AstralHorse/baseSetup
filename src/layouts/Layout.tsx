import { type FC } from 'react'
import { Link, Outlet, useLocation } from 'react-router'

export const Layout: FC = () => {
  const location = useLocation()
  
  const isActiveRoute = (path: string) => {
    return location.pathname === path || (path === '/' && location.pathname === '/')
  }
  
  const navLinks = [
    { path: '/', label: 'Dashboard' },
    { path: '/profile', label: 'Profile' },
    { path: '/reports', label: 'Reports' },
    { path: '/settings', label: 'Settings' },
  ]

  return (
    <div className="app-layout min-h-screen bg-gray-50">
      <header className="app-header bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">BestLoyalty</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActiveRoute(path)
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="app-main flex-1">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer bg-white border-t">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2025 BestLoyalty. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
