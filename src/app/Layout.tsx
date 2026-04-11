import { Outlet } from "react-router-dom"
import { NavigationRail } from "../components/NavigationRail"

export default function Layout() {
  return (
    <div className="flex min-h-screen w-full bg-gray-50 text-black font-sans">
      <NavigationRail />
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <div className="mx-auto max-w-7xl h-full">
          <Outlet />
        </div>
      </main>
    </div>
  )
}