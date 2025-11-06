"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import AppointmentsCalendar from "@/components/appointments/appointments-calendar"
import AppointmentsList from "@/components/appointments/appointments-list"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export default function AppointmentsPage() {
  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Appointments & Scheduling</h1>
            <p className="text-muted-foreground">Manage all patient appointments</p>
          </div>
          <Dialog open={newAppointmentOpen} onOpenChange={setNewAppointmentOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Plus size={18} />
                Schedule Appointment
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule New Appointment</DialogTitle>
                <DialogDescription>Create a new patient appointment</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Patient Name" />
                <Input placeholder="Doctor Name" />
                <Input type="time" placeholder="Time" />
                <Input placeholder="Room Number" />
                <Button className="w-full bg-primary">Schedule</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AppointmentsList />
          </div>
          <div>
            <AppointmentsCalendar />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
