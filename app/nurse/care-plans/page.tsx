"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, CheckCircle2, Clock, FileText, User, Calendar } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Mock data - frontend only
const carePlans = [
  {
    id: "CP-001",
    patientId: "300",
    patientName: "John Doe",
    room: "101",
    diagnosis: "Post-stroke Recovery",
    status: "Active",
    progress: 65,
    startDate: "Nov 5, 2024",
    endDate: "Nov 20, 2024",
    assignedDoctor: "Dr. Sarah Johnson",
    tasks: [
      { id: 1, task: "Physical therapy sessions", completed: 8, total: 12, status: "in-progress" },
      { id: 2, task: "Medication administration", completed: 15, total: 20, status: "in-progress" },
      { id: 3, task: "Vital signs monitoring", completed: 20, total: 20, status: "completed" },
      { id: 4, task: "Nutrition assessment", completed: 1, total: 2, status: "in-progress" },
    ],
  },
  {
    id: "CP-002",
    patientId: "301",
    patientName: "Jane Smith",
    room: "102",
    diagnosis: "Sepsis Treatment",
    status: "Active",
    progress: 40,
    startDate: "Nov 6, 2024",
    endDate: "Nov 15, 2024",
    assignedDoctor: "Dr. Michael Chen",
    tasks: [
      { id: 1, task: "Antibiotic administration", completed: 6, total: 14, status: "in-progress" },
      { id: 2, task: "Fluid management", completed: 8, total: 10, status: "in-progress" },
      { id: 3, task: "Vital signs monitoring", completed: 12, total: 14, status: "in-progress" },
      { id: 4, task: "Lab work monitoring", completed: 3, total: 5, status: "in-progress" },
    ],
  },
  {
    id: "CP-003",
    patientId: "302",
    patientName: "David Brown",
    room: "103",
    diagnosis: "Post-operative Care",
    status: "Active",
    progress: 80,
    startDate: "Nov 4, 2024",
    endDate: "Nov 12, 2024",
    assignedDoctor: "Dr. Lisa Wang",
    tasks: [
      { id: 1, task: "Wound care", completed: 6, total: 8, status: "in-progress" },
      { id: 2, task: "Pain management", completed: 8, total: 8, status: "completed" },
      { id: 3, task: "Mobility assistance", completed: 5, total: 6, status: "in-progress" },
    ],
  },
]

export default function NurseCarePlansPage() {
  const activePlans = carePlans.filter((p) => p.status === "Active").length
  const totalTasks = carePlans.reduce((sum, plan) => sum + plan.tasks.length, 0)
  const completedTasks = carePlans.reduce(
    (sum, plan) => sum + plan.tasks.filter((t) => t.status === "completed").length,
    0,
  )
  const avgProgress = Math.round(carePlans.reduce((sum, plan) => sum + plan.progress, 0) / carePlans.length)

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Care Plans</h1>
            <p className="text-muted-foreground mt-1">Manage patient care plans and track progress</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <Plus className="w-4 h-4" />
            New Care Plan
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📋</span>
              </div>
              <p className="text-3xl font-bold">{activePlans}</p>
              <p className="text-sm text-muted-foreground">Active Plans</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold">{completedTasks}</p>
              <p className="text-sm text-muted-foreground">Completed Tasks</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-3xl font-bold">{totalTasks}</p>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-3xl font-bold">{avgProgress}%</p>
              <p className="text-sm text-muted-foreground">Avg Progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search care plans by patient name or ID..." className="pl-10 bg-white" />
          </div>
        </div>

        {/* Care Plans List */}
        <div className="space-y-4">
          {carePlans.map((plan) => (
            <Card key={plan.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {plan.patientName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {plan.patientName} - Care Plan #{plan.id}
                          <Badge variant={plan.status === "Active" ? "default" : "secondary"} className="capitalize">
                            {plan.status}
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          Patient #{plan.patientId} • Room {plan.room} • {plan.diagnosis}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground ml-13">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {plan.assignedDoctor}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {plan.startDate} - {plan.endDate}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm font-bold">{plan.progress}%</span>
                  </div>
                  <Progress value={plan.progress} className="h-2" />
                </div>

                {/* Tasks */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold mb-2">Care Tasks</p>
                  {plan.tasks.map((task) => (
                    <div key={task.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {task.status === "completed" ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <Clock className="w-4 h-4 text-orange-600" />
                          )}
                          <span className="text-sm font-medium">{task.task}</span>
                        </div>
                        <Badge
                          variant={task.status === "completed" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {task.status === "completed" ? "Completed" : "In Progress"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(task.completed / task.total) * 100}
                          className="h-1.5 flex-1"
                        />
                        <span className="text-xs text-muted-foreground">
                          {task.completed}/{task.total}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-gray-200">
                  <Button size="sm" variant="outline">
                    Update Progress
                  </Button>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline" className="ml-auto">
                    Edit Plan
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

