import { NavLink } from "react-router-dom"
import { cn } from "../lib/utils"
import { LayoutDashboard, Calendar, Users, Key, Zap, Settings as SettingsIcon } from "lucide-react"

const navItems = [
  { name: "Dashboard", to: "/", icon: LayoutDashboard },
  { name: "Events", to: "/events", icon: Calendar },
  { name: "Guests", to: "/guests", icon: Users },
  { name: "Credentials", to: "/credentials", icon: Key },
  { name: "Automations", to: "/automations", icon: Zap },
  { name: "Settings", to: "/settings", icon: SettingsIcon },
]

export function NavigationRail() {
  return (
    <nav className="flex w-64 flex-col border-r-2 border-carbon-gray bg-white h-screen">
      <div className="flex h-16 items-center border-b-2 border-carbon-gray px-6">
        <span className="text-xl font-bold uppercase tracking-widest text-black">
          SmartLife
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors hover:bg-carbon-gray hover:text-white",
                    isActive ? "bg-black text-white" : "text-black"
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}