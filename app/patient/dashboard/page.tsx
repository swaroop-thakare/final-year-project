"use client"

import { useState } from "react"
import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { CheckCircle2, Heart, Activity, Droplet, Thermometer, TrendingUp, Calendar, Clock } from "lucide-react"

// Mock data - all frontend only
const healthSnapshot = [
  { label: "Heart Rate", value: "72 bpm", status: "normal", trend: "↓ Improving", icon: Heart },
  { label: "SpO2", value: "98%", status: "normal", trend: "→ Stable", icon: Droplet },
  { label: "Blood Pressure", value: "120/80", status: "normal", trend: "→ Stable", icon: Activity },
  { label: "Temperature", value: "36.8°C", status: "normal", trend: "→ Normal", icon: Thermometer },
]

const healthTrendData = [
  { day: "Mon", hr: 75, bp: 125 },
  { day: "Tue", hr: 74, bp: 123 },
  { day: "Wed", hr: 73, bp: 122 },
  { day: "Thu", hr: 72, bp: 120 },
  { day: "Fri", hr: 72, bp: 120 },
  { day: "Sat", hr: 71, bp: 119 },
  { day: "Sun", hr: 72, bp: 120 },
]

const medications = [
  { time: "09:00 AM", name: "Aspirin 100mg", status: "taken" },
  { time: "01:00 PM", name: "Atorvastatin 20mg", status: "due", dueIn: "30 minutes" },
  { time: "08:00 PM", name: "Metformin 500mg", status: "later" },
]

const appointments = [
  {
    date: "Nov 8 (2 days)",
    time: "2:00 PM",
    type: "Cardiology Checkup",
    doctor: "Dr. Sarah Johnson",
    location: "Memorial Hospital",
  },
  {
    date: "Nov 15 (9 days)",
    time: "10:00 AM",
    type: "Lab Work (Fasting)",
    doctor: "Blood test for monitoring",
    location: "",
  },
]

export default function PatientDashboard() {
  return (
    <PatientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, John!</h1>
          <p className="text-muted-foreground mt-1">You're doing great! Keep up recovery.</p>
        </div>

        {/* Health Snapshot */}
        <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
          <CardHeader>
            <CardTitle>Today's Health Snapshot</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {healthSnapshot.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-teal-600" />
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </div>
                    <p className="text-lg font-bold">{item.value}</p>
                    <p className="text-xs text-teal-600 mt-1">{item.trend}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Charts and Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Health Trend */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Health Trend (Last 7 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={healthTrendData}>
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
                  <Line type="monotone" dataKey="hr" stroke="#3b82f6" strokeWidth={2} dot={false} name="Heart Rate" />
                  <Line type="monotone" dataKey="bp" stroke="#10b981" strokeWidth={2} dot={false} name="BP" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Medications */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Medication Reminders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {medications.map((med, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">
                      {med.time} - {med.name}
                    </p>
                    {med.status === "taken" && <p className="text-xs text-green-600">Taken</p>}
                    {med.status === "due" && <p className="text-xs text-orange-600">Due in {med.dueIn}</p>}
                    {med.status === "later" && <p className="text-xs text-muted-foreground">Later Today</p>}
                  </div>
                  {med.status !== "taken" && (
                    <Button
                      size="sm"
                      variant={med.status === "due" ? "default" : "outline"}
                      className={med.status === "due" ? "bg-teal-600 hover:bg-teal-700 text-white" : ""}
                    >
                      {med.status === "due" ? "Mark Taken" : "Details"}
                    </Button>
                  )}
                  {med.status === "taken" && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                </div>
              ))}
              <div className="text-xs text-muted-foreground pt-2 border-t border-gray-200">
                Adherence This Week: <strong>23/24 doses (96%)</strong>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Appointments */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Upcoming Appointments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {appointments.map((apt, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold">{apt.date}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.time} - {apt.type}
                      </p>
                    </div>
                    <Badge>Upcoming</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{apt.doctor}</p>
                  {apt.location && <p className="text-sm text-muted-foreground mb-2">{apt.location}</p>}
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">Confirm</Button>
                    <Button size="sm" variant="outline">
                      Reschedule
                    </Button>
                    {apt.location && (
                      <Button size="sm" variant="outline">
                        Get Directions
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Health Insights */}
          <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
            <CardHeader>
              <CardTitle>AI Health Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <p className="font-semibold mb-2 text-sm">Blood Pressure Trend: Slightly elevated this week</p>
                  <p className="text-xs text-muted-foreground">+5 mmHg increase</p>
                  <Button variant="link" className="p-0 mt-1 text-xs h-auto">
                    Reduce salt intake 25%
                  </Button>
                </div>
                <div>
                  <p className="font-semibold mb-2 text-sm">Excellent Medication Adherence</p>
                  <p className="text-xs text-muted-foreground">96% this week</p>
                  <p className="text-xs text-teal-600">Keep up with your routine!</p>
                </div>
                <div>
                  <p className="font-semibold mb-2 text-sm">Increase Daily Activity</p>
                  <Progress value={82} className="h-2 mt-2" />
                  <p className="text-xs text-muted-foreground mt-2">Current: 8,234 | Target: 10,000 steps</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PatientLayout>
  )
}
