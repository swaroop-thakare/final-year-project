"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Phone, Mail, User, Activity, Heart, Clock, CheckCircle2, AlertTriangle } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - frontend only
const patients = [
  {
    id: "300",
    name: "John Doe",
    age: 65,
    gender: "M",
    room: "101",
    status: "stable",
    condition: "Post-stroke Recovery",
    admissionDate: "Nov 5, 2024",
    assignedDoctor: "Dr. Sarah Johnson",
    vitals: { bp: "120/80", hr: 78, temp: "36.8°C", spo2: "98%" },
    nextCheck: "11:30 AM",
    lastCheck: "10:30 AM",
  },
  {
    id: "301",
    name: "Jane Smith",
    age: 52,
    gender: "F",
    room: "102",
    status: "warning",
    condition: "Sepsis Treatment",
    admissionDate: "Nov 6, 2024",
    assignedDoctor: "Dr. Michael Chen",
    vitals: { bp: "140/90", hr: 95, temp: "38.5°C", spo2: "95%" },
    nextCheck: "11:00 AM (OVERDUE)",
    lastCheck: "10:00 AM",
  },
  {
    id: "302",
    name: "David Brown",
    age: 48,
    gender: "M",
    room: "103",
    status: "stable",
    condition: "Post-operative Care",
    admissionDate: "Nov 4, 2024",
    assignedDoctor: "Dr. Lisa Wang",
    vitals: { bp: "125/82", hr: 72, temp: "36.5°C", spo2: "99%" },
    nextCheck: "11:30 AM",
    lastCheck: "10:30 AM",
  },
  {
    id: "303",
    name: "Sarah Miller",
    age: 45,
    gender: "F",
    room: "104",
    status: "stable",
    condition: "General Monitoring",
    admissionDate: "Nov 3, 2024",
    assignedDoctor: "Dr. James Wilson",
    vitals: { bp: "118/75", hr: 70, temp: "36.7°C", spo2: "98%" },
    nextCheck: "11:30 AM",
    lastCheck: "10:30 AM",
  },
  {
    id: "304",
    name: "Mike Johnson",
    age: 58,
    gender: "M",
    room: "ICU-102",
    status: "critical",
    condition: "Sepsis Risk",
    admissionDate: "Nov 7, 2024",
    assignedDoctor: "Dr. Sarah Johnson",
    vitals: { bp: "155/100", hr: 112, temp: "38.2°C", spo2: "89%" },
    nextCheck: "Monitor closely",
    lastCheck: "10:45 AM",
  },
]

const patientTrendData = [
  { day: "Mon", patients: 4 },
  { day: "Tue", patients: 5 },
  { day: "Wed", patients: 5 },
  { day: "Thu", patients: 6 },
  { day: "Fri", patients: 5 },
  { day: "Sat", patients: 4 },
  { day: "Sun", patients: 4 },
]

export default function NursePatientsPage() {
  const totalPatients = patients.length
  const stableCount = patients.filter((p) => p.status === "stable").length
  const warningCount = patients.filter((p) => p.status === "warning").length
  const criticalCount = patients.filter((p) => p.status === "critical").length

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Patients</h1>
            <p className="text-muted-foreground mt-1">Manage and monitor your assigned patients</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">Assign New Patient</Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <User className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">👥</span>
              </div>
              <p className="text-3xl font-bold">{totalPatients}</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{stableCount}</p>
              <p className="text-sm text-muted-foreground">Stable</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⚠️</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{warningCount}</p>
              <p className="text-sm text-muted-foreground">Warning</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Activity className="w-5 h-5 text-red-600" />
                <span className="text-2xl">🚨</span>
              </div>
              <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
              <p className="text-sm text-muted-foreground">Critical</p>
            </CardContent>
          </Card>
        </div>

        {/* Patient Trend Chart */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Patient Assignment Trend (This Week)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={patientTrendData}>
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
                <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search patients by name, ID, or room..." className="pl-10 bg-white" />
          </div>
        </div>

        {/* Patient List */}
        <div className="space-y-3">
          {patients.map((patient) => (
            <Card
              key={patient.id}
              className={`bg-white shadow-sm hover:shadow-md transition-shadow ${
                patient.status === "critical"
                  ? "border-red-200 bg-red-50/30"
                  : patient.status === "warning"
                    ? "border-orange-200 bg-orange-50/30"
                    : ""
              }`}
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {patient.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">
                          {patient.name} (Patient #{patient.id})
                        </h3>
                        <Badge
                          variant={
                            patient.status === "critical"
                              ? "destructive"
                              : patient.status === "warning"
                                ? "secondary"
                                : "outline"
                          }
                          className="capitalize"
                        >
                          {patient.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <span>
                          {patient.age}yr {patient.gender} • Room {patient.room}
                        </span>
                        <span>•</span>
                        <span>{patient.condition}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {patient.assignedDoctor}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Admitted: {patient.admissionDate}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vitals */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Blood Pressure</p>
                    <p className="font-semibold">{patient.vitals.bp}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Heart Rate</p>
                    <p className="font-semibold">{patient.vitals.hr} bpm</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                    <p className="font-semibold">{patient.vitals.temp}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">SpO2</p>
                    <p className="font-semibold">{patient.vitals.spo2}</p>
                  </div>
                </div>

                {/* Check Times */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Last Check: {patient.lastCheck}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      Next: {patient.nextCheck}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-gray-200">
                  <Button size="sm" variant={patient.status === "warning" || patient.status === "critical" ? "default" : "outline"}>
                    {patient.status === "warning" || patient.status === "critical" ? "Log Vitals Now" : "Log Vitals"}
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Phone className="w-3 h-3" />
                    Call
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Mail className="w-3 h-3" />
                    Message
                  </Button>
                  <Button size="sm" variant="outline" className="ml-auto">
                    View Full Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </NurseLayout>
  )
}

