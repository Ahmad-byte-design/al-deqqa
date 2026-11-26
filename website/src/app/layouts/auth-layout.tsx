import { Outlet } from 'react-router'

export function AuthLayout() {
  return (
    <div className="app-shell app-shell--auth">
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
