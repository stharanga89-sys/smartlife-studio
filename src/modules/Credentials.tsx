import { Panel, Button, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Badge } from "../ui"
import { mockCredentials } from "../services/mockData"

export default function Credentials() {
  return (
    <Panel className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Credentials</h1>
        <Button>Issue Credential</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Guest ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockCredentials.map((cred) => (
            <TableRow key={cred.id}>
              <TableCell className="font-medium">{cred.guestId}</TableCell>
              <TableCell className="uppercase">{cred.type}</TableCell>
              <TableCell>
                <Badge variant={cred.status === 'issued' ? 'success' : 'outline'}>
                  {cred.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm">Revoke</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  )
}