"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Activity, Heart, Droplet, Thermometer } from "lucide-react"

export default function PatientTrackingPage() {
  const healthMetrics = [
    {
      label: "Heart Rate",
      value: "72 bpm",
      target: "60-100 bpm",
      status: "normal",
      trend: "down",
      change: "-3 bpm",
      icon: Heart,
      color: "text-green-600",
    },
    {
      label: "Blood Pressure",
      value: "120/80",
      target: "< 140/90",
      status: "normal",
      trend: "stable",
      change: "→ Stable",
      icon: Activity,
      color: "text-green-600",
    },
    {
      label: "SpO2",
      value: "98%",
      target: "> 95%",
      status: "normal",
      trend: "stable",
      change: "→ Stable",
      icon: Droplet,
      color: "text-green-600",
    },
    {
      label: "Temperature",
      value: "36.8°C",
      target: "36.1-37.2°C",
      status: "normal",
      trend: "stable",
      change: "→ Normal",
      icon: Thermometer,
      color: "text-green-600",
    },
  ]

  const weeklyData = [
    { day: "Mon", steps: 8500, calories: 2100 },
    { day: "Tue", steps: 9200, calories: 2300 },
    { day: "Wed", steps: 7800, calories: 1950 },
    { day: "Thu", steps: 10100, calories: 2500 },
    { day: "Fri", steps: 9500, calories: 2400 },
    { day: "Sat", steps: 8200, calories: 2050 },
    { day: "Sun", steps: 8800, calories: 2200 },
  ]

  const goals = [
    { label: "Steps Today", current: 8234, target: 10000, progress: 82, unit: "steps" },
    { label: "Water Intake", current: 6, target: 8, progress: 75, unit: "glasses" },
    { label: "Sleep Hours", current: 7.5, target: 8, progress: 94, unit: "hours" },
    { label: "Medication Adherence", current: 23, target: 24, progress: 96, unit: "doses" },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Health Tracking</h1>
          <p className="text-muted-foreground mt-1">Monitor your health metrics and progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthMetrics.map((metric, idx) => {
            const Icon = metric.icon
            return (
              <Card key={idx} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                    {metric.trend === "down" && <TrendingDown className="w-4 h-4 text-green-600" />}
                    {metric.trend === "up" && <TrendingUp className="w-4 h-4 text-red-600" />}
                    {metric.trend === "stable" && <span className="text-muted-foreground">→</span>}
                  </div>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{metric.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">Target: {metric.target}</p>
                  <p className="text-xs text-accent mt-1">{metric.change}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Goals Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {goals.map((goal, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{goal.label}</span>
                    <span className="text-muted-foreground">
                      {goal.current} / {goal.target} {goal.unit}
                    </span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">{goal.progress}% complete</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyData.map((day, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 border border-border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{day.day}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span>{day.steps.toLocaleString()} steps</span>
                        <span>{day.calories} cal</span>
                      </div>
                    </div>
                    <div className="w-24 bg-muted rounded-full h-2">
                      <div
                        className="bg-teal-600 h-2 rounded-full"
                        style={{ width: `${(day.steps / 10000) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
          <CardHeader>
            <CardTitle>AI Health Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-semibold mb-1">Blood Pressure Trend: Improving</p>
              <p className="text-sm text-muted-foreground">
                Your blood pressure has been stable this week. Keep up the good work with your medication and diet.
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">Activity Level: Good</p>
              <p className="text-sm text-muted-foreground">
                You're averaging 8,800 steps per day. Consider increasing to 10,000 for optimal heart health.
              </p>
            </div>
            <Button variant="outline" className="w-full mt-4">
              View Detailed Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </PatientLayout>
  )
}

