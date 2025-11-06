import DashboardLayout from "@/components/layout/dashboard-layout"
import RecordsList from "@/components/records/records-list"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function MedicalRecordsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Medical Records</h1>
            <p className="text-muted-foreground">Access and manage patient medical history</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus size={18} />
            Add Record
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex gap-4 items-center">
            <input
              type="text"
              placeholder="Search records..."
              className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select className="px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Records</option>
              <option>Lab Results</option>
              <option>X-Ray</option>
              <option>Prescription</option>
            </select>
          </div>
        </div>

        <RecordsList />
      </div>
    </DashboardLayout>
  )
}
