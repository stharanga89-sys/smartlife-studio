import { Panel, Button, Input } from "../ui"

export default function Settings() {
  return (
    <Panel className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <Button>Save Changes</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium">Organization Name</label>
            <Input defaultValue="Acme Corp" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Support Email</label>
            <Input defaultValue="support@acme.com" className="mt-1" />
          </div>
        </div>
      </div>
    </Panel>
  )
}