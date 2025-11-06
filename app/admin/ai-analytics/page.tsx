"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Brain, Zap, Target } from "lucide-react"

export default function AdminAIAnalyticsPage() {
  const aiMetrics = [
    { label: "Overall Accuracy", value: "87.3%", trend: "↑ from 86%", color: "text-green-600" },
    { label: "System Uptime", value: "99.97%", trend: "→ Stable", color: "text-green-600" },
    { label: "Avg Diagnosis Time", value: "6.3 min", trend: "↓ from 7.1 min", color: "text-blue-600" },
    { label: "Growth vs Last Month", value: "+5.3%", trend: "↑ Improving", color: "text-green-600" },
  ]

  const departmentAdoption = [
    { dept: "ICU", adoption: 95, cases: 234, accuracy: 92 },
    { dept: "Cardiology", adoption: 92, cases: 189, accuracy: 89 },
    { dept: "Neurology", adoption: 88, cases: 156, accuracy: 87 },
    { dept: "General Medicine", adoption: 78, cases: 245, accuracy: 85 },
    { dept: "Pediatrics", adoption: 65, cases: 134, accuracy: 82 },
  ]

  const topDiagnoses = [
    { diagnosis: "Ischemic Stroke", cases: 45, accuracy: 89, avgTime: "5.2 min" },
    { diagnosis: "Sepsis", cases: 38, accuracy: 87, avgTime: "6.8 min" },
    { diagnosis: "Heart Attack", cases: 32, accuracy: 91, avgTime: "4.9 min" },
    { diagnosis: "Pneumonia", cases: 28, accuracy: 85, avgTime: "7.1 min" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">AI Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Monitor AI system performance and adoption across departments</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {aiMetrics.map((metric, idx) => (
            <Card key={idx} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Brain className="w-5 h-5 text-muted-foreground" />
                  {metric.trend.includes("↑") && <TrendingUp className="w-4 h-4 text-green-600" />}
                </div>
                <p className={`text-3xl font-bold ${metric.color}`}>{metric.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{metric.label}</p>
                <p className="text-xs text-accent mt-1">{metric.trend}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Department Adoption */}
        <Card>
          <CardHeader>
            <CardTitle>AI Adoption by Department</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {departmentAdoption.map((dept, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{dept.dept}</p>
                    <p className="text-xs text-muted-foreground">
                      {dept.cases} cases • {dept.accuracy}% accuracy
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{dept.adoption}%</p>
                    <p className="text-xs text-muted-foreground">Adoption</p>
                  </div>
                </div>
                <Progress value={dept.adoption} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Diagnoses */}
        <Card>
          <CardHeader>
            <CardTitle>Top AI Diagnoses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Diagnosis</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Cases</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Accuracy</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Avg Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {topDiagnoses.map((diag, idx) => (
                    <tr key={idx} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium">{diag.diagnosis}</td>
                      <td className="py-3 px-4">{diag.cases}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span>{diag.accuracy}%</span>
                          <Progress value={diag.accuracy} className="h-1 w-16" />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{diag.avgTime}</td>
                      <td className="py-3 px-4">
                        <Badge variant={diag.accuracy > 88 ? "default" : "secondary"}>Active</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Performance Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-semibold mb-1">System Performance: Excellent</p>
                <p className="text-sm text-muted-foreground">
                  AI system is operating at peak efficiency with 99.97% uptime this month.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">Diagnosis Speed: Improving</p>
                <p className="text-sm text-muted-foreground">
                  Average diagnosis time decreased by 11% compared to last month.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">Accuracy Trend: Stable</p>
                <p className="text-sm text-muted-foreground">
                  Overall accuracy maintained above 87% with consistent performance.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Goals & Targets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-medium">Accuracy Target</p>
                  <p className="text-sm text-muted-foreground">87.3% / 90%</p>
                </div>
                <Progress value={97} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-medium">Adoption Target</p>
                  <p className="text-sm text-muted-foreground">84% / 90%</p>
                </div>
                <Progress value={93} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-medium">Uptime Target</p>
                  <p className="text-sm text-muted-foreground">99.97% / 99.9%</p>
                </div>
                <Progress value={100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

