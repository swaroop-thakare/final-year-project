"use client"

import { useState } from "react"
import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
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
} from "recharts"
import { AlertTriangle, CheckCircle2, Clock, TrendingUp, Activity as ActivityIcon, Brain } from "lucide-react"

// Mock data - frontend only
const summaryStats = [
  {
    title: "Urgent Cases",
    value: "5",
    trend: "+2",
    trendUp: true,
    description: "Awaiting review",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    title: "Cases Analyzed",
    value: "156",
    trend: "+22%",
    trendUp: true,
    description: "This week",
    icon: ActivityIcon,
    color: "text-blue-600",
  },
  {
    title: "AI Accuracy",
    value: "89%",
    trend: "+3%",
    trendUp: true,
    description: "Above average",
    icon: Brain,
    color: "text-green-600",
  },
  {
    title: "Avg Diagnosis Time",
    value: "6.2 min",
    trend: "-0.8 min",
    trendUp: false,
    description: "Improved",
    icon: Clock,
    color: "text-purple-600",
  },
]

const casesData = [
  { day: "Mon", cases: 18, accuracy: 87 },
  { day: "Tue", cases: 22, accuracy: 89 },
  { day: "Wed", cases: 20, accuracy: 88 },
  { day: "Thu", cases: 24, accuracy: 90 },
  { day: "Fri", cases: 26, accuracy: 91 },
  { day: "Sat", cases: 23, accuracy: 89 },
  { day: "Sun", cases: 21, accuracy: 88 },
]

const urgentCases = [
  {
    id: "001",
    severity: "urgent",
    title: "Stroke",
    patient: "John Doe",
    age: "65M",
    symptoms: "Acute dizziness + weakness",
    aiDiagnosis: "Ischemic Stroke 86%",
    vitals: "BP 160/100↑ HR 110↑ SpO2 95%",
    timeAgo: "35 min ago",
  },
  {
    id: "002",
    severity: "warning",
    title: "Sepsis",
    patient: "Jane Smith",
    age: "52F",
    symptoms: "Elevated temp & BP",
    aiDiagnosis: "Sepsis 72%",
    vitals: "WBC 15.2↑ D-dimer 2.8↑",
    timeAgo: "52 min ago",
  },
]

const todaySchedule = [
  { time: "11:00 AM", event: "ICU Rounds", detail: "Patients: 8", duration: "30 min" },
  { time: "2:30 PM", event: "Patient Consultation", detail: "Join Video Call", duration: "45 min" },
  { time: "4:00 PM", event: "Team Meeting", detail: "Conference Room A", duration: "60 min" },
]

export default function DoctorDashboard() {
  return (
    <DoctorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Good Morning, Dr. Sarah!</h1>
          <p className="text-muted-foreground mt-1">
            Last Login: Today 9:30 AM | Department: Neurology | Location: Main Hospital
          </p>
        </div>

        {/* Summary Stats */}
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
                        <span className="text-sm text-blue-600">{stat.trend}</span>
                      )}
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cases Trend */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Cases This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={casesData}>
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
                  <Bar dataKey="cases" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Accuracy Trend */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>AI Accuracy Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={casesData}>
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
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Cases */}
          <Card className="lg:col-span-2 bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Today's Recent Cases</CardTitle>
                <Button variant="link" className="text-xs h-auto p-0">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {urgentCases.map((caseItem) => (
                <div
                  key={caseItem.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {caseItem.severity === "urgent" ? (
                        <Badge variant="destructive">Urgent</Badge>
                      ) : (
                        <Badge variant="secondary">Warning</Badge>
                      )}
                      <span className="font-semibold">
                        Case #{caseItem.id} - {caseItem.title}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">{caseItem.timeAgo}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                    <div>
                      <p className="text-muted-foreground">Patient</p>
                      <p className="font-medium">
                        {caseItem.patient} ({caseItem.age})
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Symptoms</p>
                      <p className="font-medium">{caseItem.symptoms}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">AI Diagnosis</p>
                      <p className="font-medium text-teal-600">{caseItem.aiDiagnosis}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Vitals</p>
                      <p className="font-medium text-red-600">{caseItem.vitals}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">
                      View Full Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Quick Review
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaySchedule.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-gray-200 last:border-0">
                  <Clock className="w-4 h-4 text-muted-foreground mt-1" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {item.time} - {item.event}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{item.detail}</p>
                    <p className="text-xs text-muted-foreground">{item.duration}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* AI Performance Insights */}
        <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
          <CardHeader>
            <CardTitle>AI Performance Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Cases Analyzed</p>
                <p className="text-2xl font-bold">156</p>
                <p className="text-xs text-teal-600">+22% this week</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">AI Accuracy</p>
                <p className="text-2xl font-bold">89%</p>
                <p className="text-xs text-teal-600">↑ from 86%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Diagnosis Time</p>
                <p className="text-2xl font-bold">6.2 min</p>
                <p className="text-xs text-teal-600">↓ from 7.0 min</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Patient Satisfaction</p>
                <p className="text-2xl font-bold">4.7/5</p>
                <p className="text-xs text-teal-600">Excellent</p>
              </div>
            </div>
            <Alert className="bg-teal-50 border-teal-200">
              <Brain className="h-4 w-4 text-teal-600" />
              <AlertDescription className="text-teal-800">
                Your stroke detection is 8% above hospital average! Keep leading by example.
              </AlertDescription>
            </Alert>
            <Button variant="outline" className="w-full border-teal-200">
              View Detailed Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}
