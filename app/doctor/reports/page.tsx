"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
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
} from "recharts"
import { Download, FileText, TrendingUp, Target, Award, Clock } from "lucide-react"

// Mock data - frontend only
const performanceData = [
  { month: "Jan", accuracy: 85, diagnoses: 42, satisfaction: 4.2 },
  { month: "Feb", accuracy: 87, diagnoses: 48, satisfaction: 4.4 },
  { month: "Mar", accuracy: 89, diagnoses: 52, satisfaction: 4.5 },
  { month: "Apr", accuracy: 91, diagnoses: 58, satisfaction: 4.6 },
  { month: "May", accuracy: 92, diagnoses: 65, satisfaction: 4.7 },
  { month: "Jun", accuracy: 94, diagnoses: 72, satisfaction: 4.8 },
]

const diagnosisTypes = [
  { name: "Stroke", value: 28, color: "#ef4444" },
  { name: "Sepsis", value: 18, color: "#f97316" },
  { name: "Cardiac", value: 22, color: "#3b82f6" },
  { name: "Other", value: 12, color: "#10b981" },
]

const reports = [
  {
    id: 1,
    title: "Monthly Performance Report",
    date: "June 2024",
    type: "PDF",
    cases: 72,
    size: "2.4 MB",
  },
  {
    id: 2,
    title: "Accuracy Analytics",
    date: "June 2024",
    type: "PDF",
    cases: 72,
    size: "1.8 MB",
  },
  {
    id: 3,
    title: "Case Outcomes Summary",
    date: "May 2024",
    type: "PDF",
    cases: 65,
    size: "1.5 MB",
  },
  {
    id: 4,
    title: "Patient Satisfaction Score",
    date: "May 2024",
    type: "PDF",
    cases: 65,
    size: "1.2 MB",
  },
]

export default function DoctorReportsPage() {
  const currentAccuracy = performanceData[performanceData.length - 1].accuracy
  const currentCases = performanceData[performanceData.length - 1].diagnoses
  const currentSatisfaction = performanceData[performanceData.length - 1].satisfaction
  const avgResponseTime = "2.5h"

  return (
    <DoctorLayout>
      <div className="space-y-6 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground mt-1">Track your performance and generate reports</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <FileText className="w-4 h-4" />
            Generate Report
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">🎯</span>
              </div>
              <p className="text-3xl font-bold">{currentAccuracy}%</p>
              <p className="text-sm text-muted-foreground">AI Accuracy</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600">+9% from Jan</span>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold">{currentCases}</p>
              <p className="text-sm text-muted-foreground">Cases This Month</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600">+30 from Jan</span>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Award className="w-5 h-5 text-yellow-600" />
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-3xl font-bold">{currentSatisfaction}/5</p>
              <p className="text-sm text-muted-foreground">Patient Rating</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600">+0.6 from Jan</span>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span className="text-2xl">⏱️</span>
              </div>
              <p className="text-3xl font-bold">{avgResponseTime}</p>
              <p className="text-sm text-muted-foreground">Avg Response</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Accuracy Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Diagnosis Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={diagnosisTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {diagnosisTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {diagnosisTypes.map((dept, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                    <span>{dept.name}</span>
                    <span className="ml-auto font-medium">{dept.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Cases per Month</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="diagnoses" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{report.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {report.date} • {report.cases} cases • {report.size}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Download className="w-3 h-3" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}
