import { Outlet } from 'react-router'

export function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        {/* Add your header content here */}
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        {/* Add your footer content here */}
      </footer>
    </div>
  )
}
