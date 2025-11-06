"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calendar, CheckCircle2, AlertCircle } from "lucide-react"

export default function AdminReportsPage() {
  const reports = [
    {
      id: 1,
      title: "Monthly Financial Report",
      type: "Financial",
      period: "October 2024",
      status: "Completed",
      generated: "Nov 1, 2024",
      size: "2.4 MB",
    },
    {
      id: 2,
      title: "Patient Admission Summary",
      type: "Clinical",
      period: "October 2024",
      status: "Completed",
      generated: "Nov 1, 2024",
      size: "1.8 MB",
    },
    {
      id: 3,
      title: "Staff Performance Report",
      type: "HR",
      period: "October 2024",
      status: "Completed",
      generated: "Nov 1, 2024",
      size: "1.2 MB",
    },
    {
      id: 4,
      title: "AI System Analytics",
      type: "Analytics",
      period: "October 2024",
      status: "Completed",
      generated: "Nov 1, 2024",
      size: "3.1 MB",
    },
    {
      id: 5,
      title: "Compliance Audit Report",
      type: "Compliance",
      period: "Q3 2024",
      status: "Pending",
      generated: "In Progress",
      size: "-",
    },
  ]

  const complianceStatus = [
    { item: "HIPAA Compliance", status: "Compliant", lastCheck: "Oct 30, 2024" },
    { item: "Billing Audit", status: "Clean", lastCheck: "Oct 28, 2024" },
    { item: "Safety Standards", status: "Compliant", lastCheck: "Oct 25, 2024" },
    { item: "Data Privacy", status: "Compliant", lastCheck: "Oct 30, 2024" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Compliance</h1>
            <p className="text-muted-foreground mt-1">Generate and manage hospital reports and compliance documents</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <FileText className="w-4 h-4" />
            Generate Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl">📄</span>
              </div>
              <p className="text-3xl font-bold">24</p>
              <p className="text-sm text-muted-foreground">Total Reports</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">20</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⏳</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">4</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm text-muted-foreground">Compliance</p>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{report.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {report.type}
                        </Badge>
                        <Badge
                          variant={report.status === "Completed" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {report.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {report.period}
                        </div>
                        <span>•</span>
                        <span>Generated: {report.generated}</span>
                        {report.size !== "-" && (
                          <>
                            <span>•</span>
                            <span>{report.size}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {report.status === "Completed" && (
                    <Button variant="outline" size="sm" className="gap-1">
                      <Download className="w-3 h-3" />
                      Download
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Status */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complianceStatus.map((item, idx) => (
                <div key={idx} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">{item.item}</p>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Last checked: {item.lastCheck}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

