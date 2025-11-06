"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, AlertTriangle, Clock, User, Stethoscope } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

// Mock data - frontend only
const cases = [
  {
    id: "HC-001",
    patient: "John Doe",
    age: "65M",
    diagnosis: "Ischemic Stroke",
    severity: "urgent",
    status: "active",
    assignedDoctor: "Dr. Sarah",
    admissionDate: "Nov 5, 2024",
    room: "ICU-102",
    vitals: "BP: 160/100, HR: 110",
  },
  {
    id: "HC-002",
    patient: "Jane Smith",
    age: "52F",
    diagnosis: "Sepsis Protocol",
    severity: "warning",
    status: "monitoring",
    assignedDoctor: "Dr. Ahmed",
    admissionDate: "Nov 6, 2024",
    room: "ICU-105",
    vitals: "Temp: 38.5°C, WBC: 15.2",
  },
  {
    id: "HC-003",
    patient: "Mike Johnson",
    age: "48M",
    diagnosis: "Post-op Care",
    severity: "info",
    status: "stable",
    assignedDoctor: "Dr. Lisa",
    admissionDate: "Nov 4, 2024",
    room: "WARD-301",
    vitals: "Stable",
  },
  {
    id: "HC-004",
    patient: "Emma Davis",
    age: "71F",
    diagnosis: "Heart Attack",
    severity: "urgent",
    status: "active",
    assignedDoctor: "Dr. James",
    admissionDate: "Nov 7, 2024",
    room: "ICU-103",
    vitals: "BP: 180/110, HR: 95",
  },
  {
    id: "HC-005",
    patient: "Robert Wilson",
    age: "58M",
    diagnosis: "Pneumonia",
    severity: "warning",
    status: "improving",
    assignedDoctor: "Dr. Sarah",
    admissionDate: "Nov 3, 2024",
    room: "WARD-205",
    vitals: "SpO2: 94%, Temp: 37.8°C",
  },
  {
    id: "HC-006",
    patient: "Sarah Brown",
    age: "45F",
    diagnosis: "Appendicitis",
    severity: "info",
    status: "stable",
    assignedDoctor: "Dr. Michael",
    admissionDate: "Nov 6, 2024",
    room: "WARD-208",
    vitals: "Stable",
  },
]

const caseTrendData = [
  { day: "Mon", urgent: 3, warning: 5, stable: 8 },
  { day: "Tue", urgent: 2, warning: 6, stable: 9 },
  { day: "Wed", urgent: 4, warning: 4, stable: 10 },
  { day: "Thu", urgent: 3, warning: 7, stable: 8 },
  { day: "Fri", urgent: 5, warning: 5, stable: 9 },
  { day: "Sat", urgent: 2, warning: 3, stable: 7 },
  { day: "Sun", urgent: 3, warning: 4, stable: 6 },
]

const departmentCases = [
  { dept: "ICU", cases: 8, urgent: 3 },
  { dept: "Cardiology", cases: 12, urgent: 2 },
  { dept: "Neurology", cases: 6, urgent: 1 },
  { dept: "General", cases: 16, urgent: 2 },
]

export default function HospitalCasesPage() {
  const urgentCount = cases.filter((c) => c.severity === "urgent").length
  const warningCount = cases.filter((c) => c.severity === "warning").length
  const stableCount = cases.filter((c) => c.severity === "info").length

  return (
    <DoctorLayout>
      <div className="space-y-6 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Hospital Cases</h1>
            <p className="text-muted-foreground mt-1">All active cases across departments</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">New Case</Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-2xl">🚨</span>
              </div>
              <p className="text-3xl font-bold text-red-600">{urgentCount}</p>
              <p className="text-sm text-muted-foreground">Urgent Cases</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⚠️</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{warningCount}</p>
              <p className="text-sm text-muted-foreground">Monitoring</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Stethoscope className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-blue-600">{stableCount}</p>
              <p className="text-sm text-muted-foreground">Stable</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <User className="w-5 h-5 text-green-600" />
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{cases.length}</p>
              <p className="text-sm text-muted-foreground">Total Active</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Cases Trend (This Week)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={caseTrendData}>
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
                  <Bar dataKey="urgent" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="warning" stackId="a" fill="#f97316" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="stable" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Cases by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departmentCases}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="dept" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="cases" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="urgent" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search cases, patients, diagnosis..." className="pl-10 bg-white" />
          </div>
          <Button variant="outline" size="icon" className="bg-white">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Cases Table */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Active Cases</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Case ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Patient</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Diagnosis</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Severity</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Room</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Doctor</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((caseItem) => (
                    <tr key={caseItem.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 font-semibold text-primary">{caseItem.id}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{caseItem.patient}</p>
                          <p className="text-xs text-muted-foreground">{caseItem.age}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{caseItem.diagnosis}</p>
                          <p className="text-xs text-muted-foreground">{caseItem.vitals}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            caseItem.severity === "urgent"
                              ? "destructive"
                              : caseItem.severity === "warning"
                                ? "secondary"
                                : "outline"
                          }
                          className="capitalize"
                        >
                          {caseItem.severity}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="capitalize">
                          {caseItem.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{caseItem.room}</td>
                      <td className="py-3 px-4">{caseItem.assignedDoctor}</td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                          View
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
    </DoctorLayout>
  )
}
