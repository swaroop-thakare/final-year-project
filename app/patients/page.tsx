"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import PatientsTable from "@/components/patients/patients-table"
import { Button } from "@/components/ui/button"
import { Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PatientsPage() {
  const [showDialog, setShowDialog] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "M",
    phone: "",
  })

  const handleAddPatient = () => {
    if (newPatient.name && newPatient.age && newPatient.phone) {
      setNewPatient({ name: "", age: "", gender: "M", phone: "" })
      setShowDialog(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Patient Management</h1>
            <p className="text-muted-foreground">View and manage all patients in the system</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={() => setShowDialog(true)}>
            <Plus size={18} />
            Add Patient
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button variant="outline">Filter</Button>
          </div>
        </div>

        <PatientsTable />

        {showDialog && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md border-border">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Add New Patient</CardTitle>
                <button onClick={() => setShowDialog(false)} className="text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <Input
                    placeholder="Patient name"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                    className="bg-input border-border"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Age</label>
                    <Input
                      type="number"
                      placeholder="Age"
                      value={newPatient.age}
                      onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                      className="bg-input border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Gender</label>
                    <select
                      value={newPatient.gender}
                      onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}
                      className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
                    >
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <Input
                    placeholder="555-0000"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                    className="bg-input border-border"
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setShowDialog(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90" onClick={handleAddPatient}>
                    Add Patient
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
