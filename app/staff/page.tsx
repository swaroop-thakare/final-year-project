"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import StaffTable from "@/components/staff/staff-table"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export default function StaffPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("All Roles")
  const [newStaffOpen, setNewStaffOpen] = useState(false)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Staff Management</h1>
            <p className="text-muted-foreground">Manage doctors and hospital staff</p>
          </div>
          <Dialog open={newStaffOpen} onOpenChange={setNewStaffOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Plus size={18} />
                Add Staff
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Staff Member</DialogTitle>
                <DialogDescription>Enter staff member information</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Full Name" />
                <Input placeholder="Role/Position" />
                <Input placeholder="Department" />
                <Input type="email" placeholder="Email Address" />
                <Button className="w-full bg-primary">Add Staff</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>All Roles</option>
              <option>Doctor</option>
              <option>Nurse</option>
              <option>Technician</option>
              <option>Administrator</option>
            </select>
          </div>
        </div>

        <StaffTable />
      </div>
    </DashboardLayout>
  )
}
