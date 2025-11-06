"use client"

import { useState } from "react"
import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Calendar, Plus, CheckCircle2, AlertCircle } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - frontend only
const appointments = [
  {
    id: 1,
    patient: "John Doe",
    time: "10:00 AM",
    type: "Follow-up Consultation",
    room: "Clinic-101",
    status: "confirmed",
    duration: "30 min",
    notes: "Post-stroke recovery check",
  },
  {
    id: 2,
    patient: "Jane Smith",
    time: "10:30 AM",
    type: "Initial Consultation",
    room: "Clinic-102",
    status: "confirmed",
    duration: "45 min",
    notes: "New patient evaluation",
  },
  {
    id: 3,
    patient: "Mike Johnson",
    time: "2:00 PM",
    type: "Post-op Check",
    room: "Clinic-103",
    status: "confirmed",
    duration: "20 min",
    notes: "Surgery follow-up",
  },
  {
    id: 4,
    patient: "Emma Davis",
    time: "3:30 PM",
    type: "Routine Check",
    room: "Clinic-104",
    status: "pending",
    duration: "30 min",
    notes: "Regular monitoring",
  },
  {
    id: 5,
    patient: "Robert Wilson",
    time: "4:00 PM",
    type: "Consultation",
    room: "Clinic-105",
    status: "confirmed",
    duration: "40 min",
    notes: "Cardiac review",
  },
]

const weeklyAppointments = [
  { day: "Mon", count: 8 },
  { day: "Tue", count: 12 },
  { day: "Wed", count: 10 },
  { day: "Thu", count: 14 },
  { day: "Fri", count: 9 },
  { day: "Sat", count: 5 },
  { day: "Sun", count: 2 },
]

export default function DoctorAppointmentsPage() {
  const todayCount = appointments.length
  const weekCount = weeklyAppointments.reduce((sum, d) => sum + d.count, 0)
  const pendingCount = appointments.filter((a) => a.status === "pending").length
  const monthlyCount = 89

  return (
    <DoctorLayout>
      <div className="space-y-6 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Appointments</h1>
            <p className="text-muted-foreground mt-1">Manage your daily schedule and appointments</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" />
            Schedule New
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-3xl font-bold">{todayCount}</p>
              <p className="text-sm text-muted-foreground">Today</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">📆</span>
              </div>
              <p className="text-3xl font-bold">{weekCount}</p>
              <p className="text-sm text-muted-foreground">This Week</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⏳</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{pendingCount}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{monthlyCount}</p>
              <p className="text-sm text-muted-foreground">Monthly</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Weekly Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyAppointments}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointments Tabs */}
        <Tabs defaultValue="today" className="w-full">
          <TabsList className="bg-white">
            <TabsTrigger value="today">Today ({todayCount})</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-3 mt-4">
            {appointments.map((apt) => (
              <Card key={apt.id} className="bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {apt.patient.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold">{apt.patient}</p>
                          <p className="text-sm text-muted-foreground">{apt.type}</p>
                        </div>
                      </div>
                      <div className="ml-13 flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {apt.time} ({apt.duration})
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {apt.room}
                        </div>
                      </div>
                      {apt.notes && (
                        <p className="text-xs text-muted-foreground mt-2 ml-13">{apt.notes}</p>
                      )}
                    </div>
                    <Badge variant={apt.status === "confirmed" ? "default" : "secondary"} className="capitalize">
                      {apt.status}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">Start</Button>
                    <Button size="sm" variant="outline">Reschedule</Button>
                    <Button size="sm" variant="outline">Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-3 mt-4">
            <Card className="bg-white shadow-sm">
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-center py-8">No upcoming appointments</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-3 mt-4">
            <Card className="bg-white shadow-sm">
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-center py-8">No completed appointments</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DoctorLayout>
  )
}
