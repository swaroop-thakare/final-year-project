"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, CheckCircle2, Heart, Activity, TrendingUp, Clock, Plus } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - frontend only
const patients = [
  {
    id: "300",
    room: "101",
    name: "John Doe",
    status: "stable",
    vitals: {
      hr: { value: 78, status: "normal", trend: "stable" },
      bp: { value: "120/80", status: "normal", trend: "stable" },
      spo2: { value: 98, status: "normal", trend: "stable" },
      temp: { value: 36.8, status: "normal", trend: "stable" },
      rr: { value: 18, status: "normal", trend: "stable" },
      glucose: { value: 145, status: "normal", trend: "stable" },
    },
    lastCheck: "10:30 AM",
    nextCheck: "11:30 AM",
    chartData: [
      { time: "08:00", hr: 75, bp: 118 },
      { time: "09:00", hr: 76, bp: 120 },
      { time: "10:00", hr: 77, bp: 119 },
      { time: "11:00", hr: 78, bp: 120 },
    ],
  },
  {
    id: "301",
    room: "102",
    name: "Jane Smith",
    status: "warning",
    vitals: {
      hr: { value: 95, status: "warning", trend: "elevated" },
      bp: { value: "140/90", status: "warning", trend: "elevated" },
      spo2: { value: 95, status: "normal", trend: "stable" },
      temp: { value: 38.5, status: "critical", trend: "fever" },
      rr: { value: 22, status: "warning", trend: "elevated" },
      glucose: { value: 150, status: "normal", trend: "stable" },
    },
    lastCheck: "10:00 AM",
    nextCheck: "11:00 AM",
    overdue: true,
    chartData: [
      { time: "08:00", hr: 88, bp: 135 },
      { time: "09:00", hr: 92, bp: 138 },
      { time: "10:00", hr: 94, bp: 140 },
      { time: "11:00", hr: 95, bp: 140 },
    ],
  },
  {
    id: "304",
    room: "ICU-102",
    name: "Mike Johnson",
    status: "critical",
    vitals: {
      hr: { value: 112, status: "critical", trend: "elevated" },
      bp: { value: "155/100", status: "critical", trend: "elevated" },
      spo2: { value: 89, status: "critical", trend: "low" },
      temp: { value: 38.2, status: "critical", trend: "fever" },
      rr: { value: 28, status: "critical", trend: "tachypnea" },
      glucose: { value: 210, status: "critical", trend: "elevated" },
    },
    lastCheck: "10:45 AM",
    trend: "WORSENING",
    chartData: [
      { time: "08:00", hr: 105, bp: 150 },
      { time: "09:00", hr: 108, bp: 152 },
      { time: "10:00", hr: 110, bp: 154 },
      { time: "11:00", hr: 112, bp: 155 },
    ],
  },
]

const vitalsTrendData = [
  { hour: "08:00", avgHR: 85, avgBP: 135 },
  { hour: "09:00", avgHR: 88, avgBP: 138 },
  { hour: "10:00", avgHR: 90, avgBP: 140 },
  { hour: "11:00", avgHR: 92, avgBP: 142 },
]

export default function NurseVitalsPage() {
  const getStatusColor = (status: string) => {
    if (status === "normal") return "text-green-600 bg-green-50 border-green-200"
    if (status === "warning") return "text-orange-600 bg-orange-50 border-orange-200"
    return "text-red-600 bg-red-50 border-red-200"
  }

  const stableCount = patients.filter((p) => p.status === "stable").length
  const warningCount = patients.filter((p) => p.status === "warning").length
  const criticalCount = patients.filter((p) => p.status === "critical").length

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Real-Time Vitals Monitoring</h1>
            <p className="text-muted-foreground mt-1">Monitor patient vital signs in real-time</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-gray-200">
              <Plus className="w-4 h-4" />
              Log Vitals
            </Button>
            <Button variant="outline">Export Data</Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

        {/* Average Vitals Trend */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Average Vitals Trend (Today)</CardTitle>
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

        {/* Patient Vitals */}
        <div className="space-y-4">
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
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2 mb-2">
                      Patient #{patient.id} (Room {patient.room}) - {patient.name}
                      {patient.status === "stable" && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                      {patient.status === "warning" && <AlertTriangle className="w-5 h-5 text-orange-600" />}
                      {patient.status === "critical" && <AlertTriangle className="w-5 h-5 text-red-600" />}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Last: {patient.lastCheck}
                      </div>
                      {patient.nextCheck && (
                        <div className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          Next: {patient.nextCheck}
                        </div>
                      )}
                    </div>
                  </div>
                  <Badge
                    variant={
                      patient.status === "critical"
                        ? "destructive"
                        : patient.status === "warning"
                          ? "secondary"
                          : "outline"
                    }
                    className="uppercase"
                  >
                    {patient.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {patient.overdue && (
                  <Alert className="bg-orange-50 border-orange-200">
                    <AlertDescription className="text-orange-800">
                      Vital check OVERDUE - Please log vitals now
                    </AlertDescription>
                  </Alert>
                )}

                {patient.trend && (
                  <Alert className="bg-red-50 border-red-200">
                    <AlertDescription className="text-red-800">
                      Trend: {patient.trend} (all vitals worsening)
                    </AlertDescription>
                  </Alert>
                )}

                {patient.status === "critical" && (
                  <Alert className="bg-red-50 border-red-200">
                    <AlertDescription className="text-red-800">
                      AI Assessment: "Sepsis protocol criteria met (3/4). Call doctor immediately."
                    </AlertDescription>
                  </Alert>
                )}

                {/* Vitals Grid */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                  {Object.entries(patient.vitals).map(([key, data]: [string, any]) => (
                    <div
                      key={key}
                      className={`p-3 rounded-lg border ${getStatusColor(data.status)}`}
                    >
                      <p className="text-xs text-muted-foreground uppercase mb-1">{key}</p>
                      <p className="text-lg font-bold">
                        {data.value}
                        {key === "bp"
                          ? " mmHg"
                          : key === "temp"
                            ? "°C"
                            : key === "spo2"
                              ? "%"
                              : key === "glucose"
                                ? " mg/dL"
                                : " bpm"}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize mt-1">{data.status}</p>
                    </div>
                  ))}
                </div>

                {/* Vitals Chart */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm font-semibold mb-3">Vitals Trend (Last 4 Hours)</p>
                  <ResponsiveContainer width="100%" height={150}>
                    <LineChart data={patient.chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: "10px" }} />
                      <YAxis stroke="#6b7280" style={{ fontSize: "10px" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Line type="monotone" dataKey="hr" stroke="#3b82f6" strokeWidth={2} dot={false} name="HR" />
                      <Line type="monotone" dataKey="bp" stroke="#ef4444" strokeWidth={2} dot={false} name="BP" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-gray-200">
                  {patient.status === "critical" && (
                    <>
                      <Button className="bg-red-600 hover:bg-red-700" size="sm">
                        Alert Doctor Now
                      </Button>
                      <Button variant="outline" size="sm">
                        View Full Chart
                      </Button>
                    </>
                  )}
                  {patient.status === "warning" && (
                    <>
                      <Button size="sm">Log Vitals Now</Button>
                      <Button variant="outline" size="sm">
                        Alert Doctor
                      </Button>
                    </>
                  )}
                  {patient.status === "stable" && (
                    <>
                      <Button variant="outline" size="sm">
                        Log Vitals
                      </Button>
                      <Button variant="outline" size="sm">
                        View Trend
                      </Button>
                    </>
                  )}
                  <Button variant="outline" size="sm" className="ml-auto">
                    View Details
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
