"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, Bell, Clock, User, Activity, TrendingUp, Phone } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - frontend only
const criticalAlerts = [
  {
    id: "ALERT-001",
    patientId: "304",
    patientName: "Mike Johnson",
    room: "ICU-102",
    condition: "SEPSIS RISK",
    severity: "critical",
    time: "10:45 AM",
    timeAgo: "15 minutes ago",
    vitals: {
      hr: { value: "112 bpm", status: "critical", trend: "↑ elevated" },
      temp: { value: "38.5°C", status: "critical", trend: "↑ fever" },
      spo2: { value: "89%", status: "critical", trend: "↓ low" },
      bp: { value: "155/100", status: "critical", trend: "↑ elevated" },
      rr: { value: "28", status: "critical", trend: "↑ tachypnea" },
    },
    aiAssessment: "Sepsis protocol criteria met (3/4). Call doctor immediately for qSOFA assessment.",
    assignedDoctor: "Dr. Sarah Johnson",
  },
  {
    id: "ALERT-002",
    patientId: "301",
    patientName: "Jane Smith",
    room: "WARD-205",
    condition: "HYPERTENSION CRISIS",
    severity: "warning",
    time: "11:00 AM",
    timeAgo: "30 minutes ago",
    vitals: {
      hr: { value: "95 bpm", status: "warning", trend: "↑ elevated" },
      temp: { value: "37.8°C", status: "normal", trend: "→ stable" },
      spo2: { value: "95%", status: "normal", trend: "→ stable" },
      bp: { value: "180/110", status: "critical", trend: "↑ critical" },
      rr: { value: "20", status: "normal", trend: "→ stable" },
    },
    aiAssessment: "Blood pressure critically elevated. Monitor closely and notify physician.",
    assignedDoctor: "Dr. Michael Chen",
  },
]

const alertTrendData = [
  { hour: "08:00", critical: 0, warning: 2 },
  { hour: "09:00", critical: 1, warning: 3 },
  { hour: "10:00", critical: 1, warning: 2 },
  { hour: "11:00", critical: 2, warning: 1 },
  { hour: "12:00", critical: 1, warning: 2 },
]

export default function NurseAlertsPage() {
  const criticalCount = criticalAlerts.filter((a) => a.severity === "critical").length
  const warningCount = criticalAlerts.filter((a) => a.severity === "warning").length
  const totalAlerts = criticalAlerts.length

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Critical Alerts</h1>
            <p className="text-muted-foreground mt-1">Monitor and respond to patient alerts</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <Bell className="w-4 h-4" />
            Alert Settings
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-2xl">🚨</span>
              </div>
              <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
              <p className="text-sm text-muted-foreground">Critical Alerts</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow border-orange-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Bell className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⚠️</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{warningCount}</p>
              <p className="text-sm text-muted-foreground">Warnings</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold">{totalAlerts}</p>
              <p className="text-sm text-muted-foreground">Total Active</p>
            </CardContent>
          </Card>
        </div>

        {/* Alert Trend Chart */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Alert Trend (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={alertTrendData}>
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
                <Line type="monotone" dataKey="critical" stroke="#ef4444" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="warning" stroke="#f97316" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Critical Alerts List */}
        <div className="space-y-4">
          {criticalAlerts.map((alert) => (
            <Card
              key={alert.id}
              className={`bg-white shadow-sm ${
                alert.severity === "critical"
                  ? "border-red-200 bg-red-50/30"
                  : "border-orange-200 bg-orange-50/30"
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {alert.patientName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          Patient #{alert.patientId}: {alert.patientName}
                          <Badge
                            variant={alert.severity === "critical" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          Room {alert.room} • {alert.condition}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground ml-13">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.time} ({alert.timeAgo})
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {alert.assignedDoctor}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Vitals Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {Object.entries(alert.vitals).map(([key, data]: [string, any]) => (
                    <div
                      key={key}
                      className={`p-3 rounded-lg border ${
                        data.status === "critical"
                          ? "bg-red-100 border-red-300"
                          : data.status === "warning"
                            ? "bg-orange-100 border-orange-300"
                            : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <p className="text-xs text-muted-foreground uppercase mb-1">{key}</p>
                      <p
                        className={`text-lg font-bold ${
                          data.status === "critical"
                            ? "text-red-700"
                            : data.status === "warning"
                              ? "text-orange-700"
                              : "text-gray-700"
                        }`}
                      >
                        {data.value}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          data.status === "critical"
                            ? "text-red-600"
                            : data.status === "warning"
                              ? "text-orange-600"
                              : "text-gray-600"
                        }`}
                      >
                        {data.trend}
                      </p>
                    </div>
                  ))}
                </div>

                {/* AI Assessment */}
                <Alert
                  className={
                    alert.severity === "critical"
                      ? "bg-red-50 border-red-200"
                      : "bg-orange-50 border-orange-200"
                  }
                >
                  <AlertTriangle
                    className={`h-4 w-4 ${
                      alert.severity === "critical" ? "text-red-600" : "text-orange-600"
                    }`}
                  />
                  <AlertDescription
                    className={alert.severity === "critical" ? "text-red-800" : "text-orange-800"}
                  >
                    <strong>AI Assessment:</strong> {alert.aiAssessment}
                  </AlertDescription>
                </Alert>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    className={
                      alert.severity === "critical"
                        ? "bg-red-600 hover:bg-red-700 text-white"
                        : "bg-orange-600 hover:bg-orange-700 text-white"
                    }
                    size="sm"
                  >
                    <Phone className="w-3 h-3 mr-1" />
                    Alert Doctor Now
                  </Button>
                  {alert.severity === "critical" && (
                    <Button variant="outline" size="sm">
                      Start Sepsis Protocol
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    View Full Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Mark as Reviewed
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

