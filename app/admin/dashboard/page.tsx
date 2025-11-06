"use client"

import { useState } from "react"
import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
} from "recharts"
import { TrendingUp, TrendingDown, Bed, Users, DollarSign, Clock, AlertCircle, Activity } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Mock data - frontend only
const summaryStats = [
  {
    title: "Total Beds",
    value: "86/98",
    trend: "+2.14%",
    trendUp: true,
    description: "88% occupancy",
    icon: Bed,
  },
  {
    title: "Total Patients",
    value: "234",
    trend: "+12%",
    trendUp: true,
    description: "12% increase today",
    icon: Users,
  },
  {
    title: "Today's Revenue",
    value: "$87.5K",
    trend: "+5.2%",
    trendUp: true,
    description: "Above average",
    icon: DollarSign,
  },
  {
    title: "Avg Wait Time",
    value: "25 min",
    trend: "-8%",
    trendUp: false,
    description: "Improved efficiency",
    icon: Clock,
  },
]

const bedOccupancyData = [
  { day: "Mon", occupied: 78, available: 20 },
  { day: "Tue", occupied: 82, available: 16 },
  { day: "Wed", occupied: 85, available: 13 },
  { day: "Thu", occupied: 86, available: 12 },
  { day: "Fri", occupied: 84, available: 14 },
  { day: "Sat", occupied: 80, available: 18 },
  { day: "Sun", occupied: 76, available: 22 },
]

const departmentData = [
  { name: "ICU", value: 18, total: 20, percentage: 90, color: "#ef4444" },
  { name: "General", value: 45, total: 60, percentage: 75, color: "#3b82f6" },
  { name: "Maternity", value: 15, total: 18, percentage: 83, color: "#10b981" },
  { name: "Pediatrics", value: 8, total: 15, percentage: 53, color: "#f59e0b" },
]

const staffSchedule = [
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

const revenueData = [
  { day: "Mon", revenue: 82000, expenses: 45000 },
  { day: "Tue", revenue: 85000, expenses: 47000 },
  { day: "Wed", revenue: 87500, expenses: 48000 },
  { day: "Thu", revenue: 89000, expenses: 49000 },
  { day: "Fri", revenue: 92000, expenses: 50000 },
  { day: "Sat", revenue: 78000, expenses: 42000 },
  { day: "Sun", revenue: 75000, expenses: 40000 },
]

const recentActivity = [
  {
    id: 1,
    text: "Bed 201 - Patient discharged successfully",
    time: "10:30 AM",
    type: "discharge",
  },
  {
    id: 2,
    text: "Bed 105 - New admission from Emergency",
    time: "10:15 AM",
    type: "admission",
  },
  {
    id: 3,
    text: "Staff shift change completed - Morning to Evening",
    time: "9:45 AM",
    type: "staff",
  },
  {
    id: 4,
    text: "ICU bed capacity alert - 90% occupied",
    time: "9:20 AM",
    type: "alert",
  },
]

export default function AdminDashboard() {
  const totalOccupied = departmentData.reduce((sum, dept) => sum + dept.value, 0)
  const totalBeds = departmentData.reduce((sum, dept) => sum + dept.total, 0)
  const overallPercentage = Math.round((totalOccupied / totalBeds) * 100)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Hospital Operations Dashboard</h1>
          <p className="text-muted-foreground mt-1">Real-time metrics and analytics for today</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-5 h-5 text-gray-400" />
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
          {/* Bed Occupancy Trend */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bed Occupancy Trend</CardTitle>
                  <p className="text-sm text-muted-foreground">Last 7 Days</p>
                </div>
                <select className="text-sm border border-border rounded px-2 py-1 bg-background">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 3 Months</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bedOccupancyData}>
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
                  <Bar dataKey="occupied" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="available" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Chart */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Revenue</CardTitle>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="default" className="text-xs h-7">
                  Week
                </Button>
                <Button size="sm" variant="outline" className="text-xs h-7">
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
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Department Bed Status */}
          <Card className="lg:col-span-1 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Department Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {departmentData.map((dept, idx) => (
                <div key={idx} className="space-y-2 pb-3 border-b last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{dept.name}</p>
                    <Badge
                      variant={dept.percentage >= 85 ? "destructive" : dept.percentage >= 70 ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {dept.percentage}%
                    </Badge>
                  </div>
                  <Progress value={dept.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {dept.value}/{dept.total} beds
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Staff Schedule */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Staff Scheduling</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {staffSchedule.map((shift, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50">
                  <p className="font-semibold text-sm mb-2">{shift.shift}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                    <div>
                      <p className="text-muted-foreground">Doctors</p>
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
                          className="text-xs"
                        >
                          {shift.doctors.status}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Nurses</p>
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
                          className="text-xs"
                        >
                          {shift.nurses.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {shift.alert && (
                    <Alert className="bg-orange-50 border-orange-200 mt-2">
                      <AlertCircle className="h-3 w-3 text-orange-600" />
                      <AlertDescription className="text-orange-800 text-xs">{shift.alert}</AlertDescription>
                    </Alert>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-2">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "alert"
                        ? "bg-red-500"
                        : activity.type === "admission"
                          ? "bg-blue-500"
                          : activity.type === "discharge"
                            ? "bg-green-500"
                            : "bg-gray-500"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-relaxed">{activity.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Bed Management Overview */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Bed Management Overview</CardTitle>
              <Button size="sm" variant="outline" className="gap-1">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-semibold">
                  Total Occupancy: {totalOccupied}/{totalBeds} ({overallPercentage}%)
                </p>
                {overallPercentage >= 85 && (
                  <Badge variant="destructive" className="text-xs">
                    High Occupancy
                  </Badge>
                )}
              </div>
              <Progress value={overallPercentage} className="h-3" />
            </div>

            {overallPercentage >= 85 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-orange-800">High Occupancy Alert</p>
                    <p className="text-xs text-orange-700 mt-1">
                      Consider delaying elective procedures. 5 predicted discharges (24h) | 8 predicted admissions
                      (24h)
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {departmentData.map((dept, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                  <p className="text-sm font-medium mb-1">{dept.name}</p>
                  <p className="text-lg font-bold">
                    {dept.value}/{dept.total}
                  </p>
                  <Progress value={dept.percentage} className="h-1.5 mt-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
