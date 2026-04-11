import { Panel } from "../ui"

export default function Dashboard() {
  return (
    <Panel className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Placeholder cards */}
        <div className="border-2 border-carbon-gray p-6">
          <h3 className="font-semibold text-gray-500">Total Events</h3>
          <p className="mt-2 text-3xl font-bold">12</p>
        </div>
        <div className="border-2 border-carbon-gray p-6">
          <h3 className="font-semibold text-gray-500">Active Guests</h3>
          <p className="mt-2 text-3xl font-bold">1,204</p>
        </div>
        <div className="border-2 border-carbon-gray p-6">
          <h3 className="font-semibold text-gray-500">Credentials Issued</h3>
          <p className="mt-2 text-3xl font-bold">856</p>
        </div>
        <div className="border-2 border-carbon-gray p-6">
          <h3 className="font-semibold text-gray-500">Active Automations</h3>
          <p className="mt-2 text-3xl font-bold">3</p>
        </div>
      </div>
    </Panel>
  )
}