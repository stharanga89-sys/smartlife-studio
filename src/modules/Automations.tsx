import { Panel, Button, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Badge } from "../ui"
import { mockAutomations } from "../services/mockData"

export default function Automations() {
  return (
    <Panel className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Automations</h1>
        <Button>Create Automation</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Trigger</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockAutomations.map((auto) => (
            <TableRow key={auto.id}>
              <TableCell className="font-medium">{auto.name}</TableCell>
              <TableCell>{auto.trigger}</TableCell>
              <TableCell>{auto.action}</TableCell>
              <TableCell>
                <Badge variant={auto.status === 'active' ? 'blue' : 'outline'}>
                  {auto.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm">Configure</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  )
}