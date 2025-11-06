"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Phone, Mail, Plus, TrendingUp, User, Heart, Activity } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - frontend only
const patients = [
  {
    id: "P-001",
    name: "John Doe",
    age: 65,
    gender: "M",
    status: "Active",
    condition: "Post-stroke Recovery",
    room: "ICU-102",
    phone: "+1 555-0101",
    email: "john.doe@email.com",
    admissionDate: "Nov 5, 2024",
    vitals: { bp: "140/90", hr: 78, temp: "36.8°C" },
  },
  {
    id: "P-002",
    name: "Jane Smith",
    age: 52,
    gender: "F",
    status: "Monitoring",
    condition: "Sepsis Treatment",
    room: "ICU-105",
    phone: "+1 555-0102",
    email: "jane.smith@email.com",
    admissionDate: "Nov 6, 2024",
    vitals: { bp: "135/85", hr: 95, temp: "38.2°C" },
  },
  {
    id: "P-003",
    name: "Mike Johnson",
    age: 48,
    gender: "M",
    status: "Stable",
    condition: "Post-operative Care",
    room: "WARD-301",
    phone: "+1 555-0103",
    email: "mike.j@email.com",
    admissionDate: "Nov 4, 2024",
    vitals: { bp: "120/80", hr: 72, temp: "36.5°C" },
  },
  {
    id: "P-004",
    name: "Emma Davis",
    age: 71,
    gender: "F",
    status: "Active",
    condition: "Cardiac Monitoring",
    room: "ICU-103",
    phone: "+1 555-0104",
    email: "emma.d@email.com",
    admissionDate: "Nov 7, 2024",
    vitals: { bp: "150/95", hr: 88, temp: "37.1°C" },
  },
  {
    id: "P-005",
    name: "Robert Wilson",
    age: 58,
    gender: "M",
    status: "Stable",
    condition: "Pneumonia Recovery",
    room: "WARD-205",
    phone: "+1 555-0105",
    email: "robert.w@email.com",
    admissionDate: "Nov 3, 2024",
    vitals: { bp: "125/82", hr: 75, temp: "36.9°C" },
  },
]

const patientTrendData = [
  { day: "Mon", patients: 8 },
  { day: "Tue", patients: 10 },
  { day: "Wed", patients: 12 },
  { day: "Thu", patients: 11 },
  { day: "Fri", patients: 13 },
  { day: "Sat", patients: 9 },
  { day: "Sun", patients: 10 },
]

export default function DoctorPatientsPage() {
  const totalPatients = patients.length
  const activeCases = patients.filter((p) => p.status === "Active").length
  const monitoring = patients.filter((p) => p.status === "Monitoring").length
  const stable = patients.filter((p) => p.status === "Stable").length

  return (
    <DoctorLayout>
      <div className="space-y-6 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Patients</h1>
            <p className="text-muted-foreground mt-1">Manage and monitor your assigned patients</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" />
            Add Patient
          </Button>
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
                <Activity className="w-5 h-5 text-red-600" />
                <span className="text-2xl">🚨</span>
              </div>
              <p className="text-3xl font-bold text-red-600">{activeCases}</p>
              <p className="text-sm text-muted-foreground">Active Cases</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Heart className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">💓</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{monitoring}</p>
              <p className="text-sm text-muted-foreground">Monitoring</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{stable}</p>
              <p className="text-sm text-muted-foreground">Stable</p>
            </CardContent>
          </Card>
        </div>

        {/* Patient Trend Chart */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Patient Trend (This Week)</CardTitle>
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
            <Input placeholder="Search patients by name, ID, or condition..." className="pl-10 bg-white" />
          </div>
        </div>

        {/* Patient List */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Patient List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {patient.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold">{patient.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {patient.age}yr {patient.gender} • {patient.room} • ID: {patient.id}
                          </p>
                        </div>
                      </div>
                      <div className="ml-13 space-y-1">
                        <p className="text-sm font-medium">{patient.condition}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>BP: {patient.vitals.bp}</span>
                          <span>HR: {patient.vitals.hr} bpm</span>
                          <span>Temp: {patient.vitals.temp}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Admitted: {patient.admissionDate}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        patient.status === "Active"
                          ? "destructive"
                          : patient.status === "Monitoring"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {patient.status}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="gap-1">
                      <Phone className="w-3 h-3" />
                      Call
                    </Button>
                    <Button size="sm" variant="ghost" className="gap-1">
                      <Mail className="w-3 h-3" />
                      Message
                    </Button>
                    <Button size="sm" className="ml-auto">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}
