import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"
import Layout from "./app/Layout"

const Dashboard = lazy(() => import("./modules/Dashboard"))
const Events = lazy(() => import("./modules/Events"))
const Guests = lazy(() => import("./modules/Guests"))
const Credentials = lazy(() => import("./modules/Credentials"))
const Automations = lazy(() => import("./modules/Automations"))
const Settings = lazy(() => import("./modules/Settings"))

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-black border-t-transparent"></div>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="events" element={<Events />} />
          <Route path="guests" element={<Guests />} />
          <Route path="credentials" element={<Credentials />} />
          <Route path="automations" element={<Automations />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
