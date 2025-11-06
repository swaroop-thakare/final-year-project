"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Bed, Activity, AlertCircle, Clock, FileText } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Real-world hospital metrics - all frontend only
const summaryStats = [
  {
    title: "Total Patients",
    value: "1,247",
    trend: "+3.78%",
    trendUp: true,
    description: "45 new admissions today",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Bed Occupancy",
    value: "86.2%",
    trend: "+2.14%",
    trendUp: true,
    description: "842/976 beds occupied",
    icon: Bed,
    color: "text-teal-600",
  },
  {
    title: "Today's Revenue",
    value: "$287,450",
    trend: "+5.2%",
    trendUp: true,
    description: "Above monthly average",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Avg Wait Time",
    value: "18 min",
    trend: "-12%",
    trendUp: false,
    description: "Improved efficiency",
    icon: Clock,
    color: "text-purple-600",
  },
]

const patientAgeData = [
  { day: "Mon", pediatric: 45, adult: 180, geriatric: 95 },
  { day: "Tue", pediatric: 52, adult: 195, geriatric: 102 },
  { day: "Wed", pediatric: 48, adult: 210, geriatric: 108 },
  { day: "Thu", pediatric: 55, adult: 225, geriatric: 115 },
  { day: "Fri", pediatric: 60, adult: 240, geriatric: 125 },
  { day: "Sat", pediatric: 58, adult: 235, geriatric: 130 },
  { day: "Sun", pediatric: 62, adult: 250, geriatric: 135 },
]

const revenueData = [
  { day: "Mon", revenue: 245000, expenses: 185000, net: 60000 },
  { day: "Tue", revenue: 268000, expenses: 192000, net: 76000 },
  { day: "Wed", revenue: 275000, expenses: 198000, net: 77000 },
  { day: "Thu", revenue: 287450, expenses: 205000, net: 82450 },
  { day: "Fri", revenue: 295000, expenses: 210000, net: 85000 },
  { day: "Sat", revenue: 265000, expenses: 195000, net: 70000 },
  { day: "Sun", revenue: 248000, expenses: 188000, net: 60000 },
]

const departmentData = [
  { name: "Emergency Department", value: 28, color: "#ef4444", patients: 245 },
  { name: "Cardiology", value: 22, color: "#3b82f6", patients: 192 },
  { name: "Orthopedics", value: 18, color: "#10b981", patients: 158 },
  { name: "General Surgery", value: 15, color: "#f59e0b", patients: 131 },
  { name: "ICU/CCU", value: 12, color: "#8b5cf6", patients: 105 },
  { name: "Other Departments", value: 5, color: "#6b7280", patients: 44 },
]

const doctorsSchedule = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiology",
    status: "Available",
    time: "09:00 AM - 05:00 PM",
    patients: 12,
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Emergency Medicine",
    status: "In Surgery",
    time: "08:00 AM - 04:00 PM",
    patients: 8,
    avatar: "MC",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrics",
    status: "Available",
    time: "10:00 AM - 06:00 PM",
    patients: 15,
    avatar: "ER",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Orthopedics",
    status: "Consulting",
    time: "08:00 AM - 03:00 PM",
    patients: 10,
    avatar: "JW",
  },
  {
    id: 5,
    name: "Dr. Lisa Anderson",
    specialty: "Internal Medicine",
    status: "Available",
    time: "09:00 AM - 05:00 PM",
    patients: 14,
    avatar: "LA",
  },
]

const recentAdmissions = [
  {
    id: "ADM-2024-001247",
    patient: "John M. Thompson",
    age: "45M",
    mrn: "MRN-789456",
    department: "Cardiology",
    reason: "Chest Pain - Rule Out MI",
    admissionTime: "10:45 AM",
    status: "Active",
    bed: "ICU-205",
  },
  {
    id: "ADM-2024-001246",
    patient: "Maria Garcia",
    age: "32F",
    mrn: "MRN-789455",
    department: "Emergency",
    reason: "Motor Vehicle Accident",
    admissionTime: "09:30 AM",
    status: "Active",
    bed: "ER-12",
  },
  {
    id: "ADM-2024-001245",
    patient: "Robert Kim",
    age: "68M",
    mrn: "MRN-789454",
    department: "General Surgery",
    reason: "Appendectomy - Post-Op",
    admissionTime: "08:15 AM",
    status: "Stable",
    bed: "GS-304",
  },
  {
    id: "ADM-2024-001244",
    patient: "Sarah Williams",
    age: "28F",
    mrn: "MRN-789453",
    department: "Maternity",
    reason: "Labor & Delivery",
    admissionTime: "07:00 AM",
    status: "Active",
    bed: "MAT-401",
  },
]

const criticalAlerts = [
  {
    id: 1,
    type: "Bed Shortage",
    severity: "High",
    message: "ICU capacity at 95% - Consider transfers",
    department: "ICU/CCU",
    time: "5 min ago",
  },
  {
    id: 2,
    type: "Staffing Alert",
    severity: "Medium",
    message: "Evening shift needs 2 additional nurses",
    department: "Emergency",
    time: "12 min ago",
  },
  {
    id: 3,
    type: "Equipment",
    severity: "Low",
    message: "MRI scheduled maintenance - Nov 15",
    department: "Radiology",
    time: "1 hour ago",
  },
]

const upcomingAppointments = [
  {
    id: "APT-001",
    patient: "David Lee",
    doctor: "Dr. Sarah Johnson",
    specialty: "Cardiology",
    time: "2:00 PM",
    type: "Follow-up",
    status: "Confirmed",
  },
  {
    id: "APT-002",
    patient: "Jennifer Brown",
    doctor: "Dr. Michael Chen",
    specialty: "Emergency",
    time: "2:30 PM",
    type: "Consultation",
    status: "Confirmed",
  },
  {
    id: "APT-003",
    patient: "William Davis",
    doctor: "Dr. Emily Rodriguez",
    specialty: "Pediatrics",
    time: "3:00 PM",
    type: "Check-up",
    status: "Pending",
  },
]

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [revenuePeriod, setRevenuePeriod] = useState("week")

  const totalChild = patientAgeData.reduce((sum, day) => sum + day.pediatric, 0)
  const totalAdult = patientAgeData.reduce((sum, day) => sum + day.adult, 0)
  const totalElderly = patientAgeData.reduce((sum, day) => sum + day.geriatric, 0)

  const COLORS = ["#1e40af", "#3b82f6", "#60a5fa", "#93c5fd", "#8b5cf6", "#6b7280"]

  return (
    <DashboardLayout>
      <div className="px-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Hospital Operations Dashboard</h1>
          <p className="text-muted-foreground mt-1">Real-time overview of hospital operations and patient care</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                    <div className="flex items-center gap-1">
                      {stat.trendUp ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                      <span className={`text-sm font-medium ${stat.trendUp ? "text-green-600" : "text-red-600"}`}>
                        {stat.trend}
                      </span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
                  <p className="text-xs text-muted-foreground mt-2">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Overview by Age */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Patient Overview</CardTitle>
                  <p className="text-sm text-muted-foreground">by Age Groups - Last 7 Days</p>
                </div>
                <select className="text-sm border border-gray-200 rounded px-2 py-1 bg-white">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 3 Months</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={patientAgeData}>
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
                  <Legend />
                  <Bar dataKey="pediatric" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} name="Pediatric (0-17)" />
                  <Bar dataKey="adult" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} name="Adult (18-64)" />
                  <Bar dataKey="geriatric" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Geriatric (65+)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Chart */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Revenue & Expenses</CardTitle>
              <div className="flex gap-2 mt-2">
                <Button
                  size="sm"
                  variant={revenuePeriod === "week" ? "default" : "outline"}
                  className={revenuePeriod === "week" ? "bg-teal-600 hover:bg-teal-700 text-white" : ""}
                  onClick={() => setRevenuePeriod("week")}
                >
                  Week
                </Button>
                <Button
                  size="sm"
                  variant={revenuePeriod === "month" ? "default" : "outline"}
                  className={revenuePeriod === "month" ? "bg-teal-600 hover:bg-teal-700 text-white" : ""}
                  onClick={() => setRevenuePeriod("month")}
                >
                  Month
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={false} name="Revenue" />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={false} name="Expenses" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Department Distribution */}
          <Card className="lg:col-span-1 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Department Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {departmentData.map((dept, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                      <span>{dept.name}</span>
                    </div>
                    <span className="font-medium">{dept.patients}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Admissions */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Recent Admissions</CardTitle>
                <Button variant="link" className="text-xs h-auto p-0">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Admission ID</TableHead>
                    <TableHead className="text-xs">Patient</TableHead>
                    <TableHead className="text-xs">Department</TableHead>
                    <TableHead className="text-xs">Bed</TableHead>
                    <TableHead className="text-xs">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAdmissions.map((admission) => (
                    <TableRow key={admission.id}>
                      <TableCell className="text-xs font-mono">{admission.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium">{admission.patient}</p>
                          <p className="text-xs text-muted-foreground">{admission.age} • {admission.mrn}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">{admission.department}</TableCell>
                      <TableCell className="text-xs font-mono">{admission.bed}</TableCell>
                      <TableCell>
                        <Badge variant={admission.status === "Active" ? "default" : "secondary"} className="text-xs">
                          {admission.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Critical Alerts & Appointments */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Alerts & Upcoming</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Critical Alerts */}
              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Critical Alerts
                </h3>
                <div className="space-y-2">
                  {criticalAlerts.map((alert) => (
                    <div key={alert.id} className="border border-gray-200 rounded-lg p-2 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <Badge
                          variant={
                            alert.severity === "High" ? "destructive" : alert.severity === "Medium" ? "secondary" : "outline"
                          }
                          className="text-xs"
                        >
                          {alert.severity}
                        </Badge>
                        <span className="text-muted-foreground">{alert.time}</span>
                      </div>
                      <p className="font-medium">{alert.message}</p>
                      <p className="text-muted-foreground">{alert.department}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  Today's Appointments
                </h3>
                <div className="space-y-2">
                  {upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="border border-gray-200 rounded-lg p-2 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{apt.time}</span>
                        <Badge variant={apt.status === "Confirmed" ? "default" : "secondary"} className="text-xs">
                          {apt.status}
                        </Badge>
                      </div>
                      <p className="font-medium">{apt.patient}</p>
                      <p className="text-muted-foreground">
                        {apt.doctor} • {apt.specialty}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Doctors Schedule */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Doctors' Schedule</CardTitle>
          </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {doctorsSchedule.map((doctor) => (
                  <div key={doctor.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {doctor.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{doctor.name}</p>
                        <p className="text-xs text-muted-foreground">{doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={doctor.status === "Available" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {doctor.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{doctor.time}</p>
                      <p className="text-xs text-muted-foreground">{doctor.patients} patients scheduled</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
