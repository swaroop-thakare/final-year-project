"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, Users, Clock, AlertCircle } from "lucide-react"

export default function AdminStaffPage() {
  const shifts = [
    {
      shift: "Morning (8 AM - 4 PM)",
      doctors: { scheduled: 24, required: 25, status: "warning" },
      nurses: { scheduled: 45, required: 50, status: "critical" },
      alert: "Add 2 nurses due to high load",
    },
    {
      shift: "Evening (4 PM - 12 AM)",
      doctors: { scheduled: 18, required: 18, status: "normal" },
      nurses: { scheduled: 35, required: 40, status: "warning" },
      alert: "",
    },
    {
      shift: "Night (12 AM - 8 AM)",
      doctors: { scheduled: 12, required: 12, status: "normal" },
      nurses: { scheduled: 25, required: 25, status: "normal" },
      alert: "",
    },
  ]

  const staffMembers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Cardiologist",
      department: "Cardiology",
      shift: "Morning",
      status: "On Duty",
      hours: "8:00 AM - 4:00 PM",
    },
    {
      id: 2,
      name: "Nurse Lisa Chen",
      role: "ICU Nurse",
      department: "ICU",
      shift: "Morning",
      status: "On Duty",
      hours: "8:00 AM - 4:00 PM",
    },
    {
      id: 3,
      name: "Dr. Michael Ahmed",
      role: "Neurologist",
      department: "Neurology",
      shift: "Evening",
      status: "Scheduled",
      hours: "4:00 PM - 12:00 AM",
    },
    {
      id: 4,
      name: "Nurse David Brown",
      role: "General Nurse",
      department: "General Ward",
      shift: "Night",
      status: "Scheduled",
      hours: "12:00 AM - 8:00 AM",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Staff Scheduling</h1>
            <p className="text-muted-foreground mt-1">Manage staff schedules and assignments</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <Plus className="w-4 h-4" />
            Add Staff
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Users className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl">👥</span>
              </div>
              <p className="text-3xl font-bold">156</p>
              <p className="text-sm text-muted-foreground">Total Staff</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">⚕️</span>
              </div>
              <p className="text-3xl font-bold">54</p>
              <p className="text-sm text-muted-foreground">Doctors</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">💉</span>
              </div>
              <p className="text-3xl font-bold">102</p>
              <p className="text-sm text-muted-foreground">Nurses</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl">⏰</span>
              </div>
              <p className="text-3xl font-bold">87</p>
              <p className="text-sm text-muted-foreground">On Duty Now</p>
            </CardContent>
          </Card>
        </div>

        {/* Shift Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Shift Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {shifts.map((shift, idx) => (
              <div key={idx} className="border border-border rounded-lg p-4">
                <p className="font-semibold mb-3">{shift.shift}</p>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Doctors</p>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">
                        {shift.doctors.scheduled}/{shift.doctors.required}
                      </p>
                      <Badge
                        variant={
                          shift.doctors.status === "critical"
                            ? "destructive"
                            : shift.doctors.status === "warning"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {shift.doctors.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Nurses</p>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">
                        {shift.nurses.scheduled}/{shift.nurses.required}
                      </p>
                      <Badge
                        variant={
                          shift.nurses.status === "critical"
                            ? "destructive"
                            : shift.nurses.status === "warning"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {shift.nurses.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                {shift.alert && (
                  <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 p-2 rounded">
                    <AlertCircle className="w-4 h-4" />
                    {shift.alert}
                  </div>
                )}
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline">
                    View Schedule
                  </Button>
                  <Button size="sm" variant="outline">
                    Assign Staff
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Staff List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Staff Members</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search staff..." className="pl-10 w-64" />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Role</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Department</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Shift</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Hours</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {staffMembers.map((staff) => (
                    <tr key={staff.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium">{staff.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{staff.role}</td>
                      <td className="py-3 px-4">{staff.department}</td>
                      <td className="py-3 px-4">{staff.shift}</td>
                      <td className="py-3 px-4 text-muted-foreground">{staff.hours}</td>
                      <td className="py-3 px-4">
                        <Badge variant={staff.status === "On Duty" ? "default" : "secondary"}>
                          {staff.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="ghost">
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

