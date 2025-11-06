"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { AlertTriangle, CheckCircle2, Clock, Activity, HeartPulse, TrendingUp } from "lucide-react"

// Mock data - frontend only
const summaryStats = [
  {
    title: "Critical Alerts",
    value: "1",
    description: "Requires immediate attention",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    title: "Action Items",
    value: "3",
    description: "Pending tasks",
    icon: Activity,
    color: "text-orange-600",
  },
  {
    title: "Assigned Patients",
    value: "5",
    description: "Under your care",
    icon: HeartPulse,
    color: "text-blue-600",
  },
  {
    title: "Medications Due",
    value: "8",
    description: "Next 4 hours",
    icon: Clock,
    color: "text-purple-600",
  },
]

const vitalsTrendData = [
  { hour: "08:00", avgHR: 75, avgBP: 120 },
  { hour: "09:00", avgHR: 78, avgBP: 122 },
  { hour: "10:00", avgHR: 80, avgBP: 125 },
  { hour: "11:00", avgHR: 82, avgBP: 128 },
]

const criticalAlert = {
  patientId: "304",
  room: "ICU",
  name: "Mike Johnson",
  condition: "SEPSIS RISK",
  indicators: [
    { label: "HR", value: "112 bpm", status: "critical", trend: "↑ elevated" },
    { label: "Temp", value: "38.5°C", status: "critical", trend: "↑ fever" },
    { label: "SpO2", value: "89%", status: "critical", trend: "↓ low" },
    { label: "BP", value: "155/100", status: "critical", trend: "↑ elevated" },
    { label: "RR", value: "28", status: "critical", trend: "↑ tachypnea" },
  ],
}

const patients = [
  { id: "300", room: "101", name: "John Doe", status: "stable", vitals: "Normal", nextCheck: "11:30 AM" },
  {
    id: "301",
    room: "102",
    name: "Jane Smith",
    status: "warning",
    vitals: "Fever: 38.5°C",
    nextCheck: "11:00 AM (OVERDUE)",
  },
  { id: "302", room: "103", name: "David Brown", status: "stable", vitals: "Good", nextCheck: "11:30 AM" },
  { id: "303", room: "104", name: "Sarah Miller", status: "stable", vitals: "Good", nextCheck: "11:30 AM" },
]

const medications = [
  { time: "11:00 AM", med: "Insulin Injection", patient: "Room 101 (John Doe)" },
  { time: "12:00 PM", med: "Antibiotics IV", patient: "Room 102 (Jane Smith)" },
  { time: "2:00 PM", med: "Pain Medication", patient: "Room 103 (David Brown)" },
]

export default function NurseDashboard() {
  return (
    <NurseLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Good Morning, Nurse Lisa!</h1>
          <p className="text-muted-foreground mt-1">Shift: 08:00 AM - 04:00 PM (7h remaining) | Assigned Patients: 5</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
                  <p className="text-xs text-muted-foreground mt-2">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Critical Alert */}
        <Alert className="bg-red-50 border-red-200">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>CRITICAL ALERT:</strong> Patient #{criticalAlert.patientId} ({criticalAlert.room}) -{" "}
            {criticalAlert.condition}
          </AlertDescription>
        </Alert>

        <Card className="border-red-200 bg-red-50/30">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>
                Patient #{criticalAlert.patientId}: {criticalAlert.name} ({criticalAlert.room})
              </span>
              <Badge variant="destructive">CRITICAL</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {criticalAlert.indicators.map((indicator, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-red-200">
                  <p className="text-xs text-muted-foreground">{indicator.label}</p>
                  <p className="text-lg font-bold text-red-600">{indicator.value}</p>
                  <p className="text-xs text-red-600">{indicator.trend}</p>
                </div>
              ))}
            </div>

            <Alert className="bg-white border-red-200">
              <AlertDescription>
                AI Assessment: "Sepsis protocol criteria met (3/4). Call doctor immediately for qSOFA assessment."
              </AlertDescription>
            </Alert>

            <div className="flex gap-2">
              <Button className="bg-red-600 hover:bg-red-700 text-white">Alert Doctor Now</Button>
              <Button variant="outline">Start Sepsis Protocol</Button>
            </div>
          </CardContent>
        </Card>

        {/* Charts and Lists Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vitals Trend */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Average Vitals Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={vitalsTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="hour" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line type="monotone" dataKey="avgHR" stroke="#3b82f6" strokeWidth={2} dot={false} name="Avg HR" />
                  <Line type="monotone" dataKey="avgBP" stroke="#ef4444" strokeWidth={2} dot={false} name="Avg BP" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Assigned Patients */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Assigned Patients (5 Total)</CardTitle>
                <Button variant="link" className="text-xs h-auto p-0">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className={`border rounded-lg p-3 ${
                    patient.status === "warning"
                      ? "border-orange-200 bg-orange-50/30"
                      : "border-gray-200 hover:bg-gray-50"
                  } transition-colors cursor-pointer`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">
                        Patient #{patient.id} (Room {patient.room}) - {patient.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{patient.vitals}</p>
                    </div>
                    {patient.status === "stable" && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                    {patient.status === "warning" && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    Next: {patient.nextCheck}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant={patient.status === "warning" ? "default" : "outline"} className={patient.status === "warning" ? "bg-orange-600 hover:bg-orange-700 text-white" : ""}>
                      {patient.status === "warning" ? "Log Vitals Now" : "Quick Vitals"}
                    </Button>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Medication Schedule */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Medication Schedule (Today)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {medications.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <p className="font-semibold text-sm">
                      {item.time} - {item.med}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.patient}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Mark Done
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </NurseLayout>
  )
}
