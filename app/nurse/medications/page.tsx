"use client"

import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Pill, Clock, CheckCircle2, AlertCircle, Plus, Calendar } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data - frontend only
const medications = [
  {
    id: "MED-001",
    patientId: "300",
    patientName: "John Doe",
    room: "101",
    medication: "Insulin Injection",
    dosage: "10 units",
    frequency: "Twice daily",
    time: "11:00 AM",
    status: "due",
    route: "Subcutaneous",
    notes: "Before meals",
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: "MED-002",
    patientId: "301",
    patientName: "Jane Smith",
    room: "102",
    medication: "Antibiotics IV",
    dosage: "500mg",
    frequency: "Every 8 hours",
    time: "12:00 PM",
    status: "scheduled",
    route: "IV",
    notes: "Monitor for allergic reactions",
    doctor: "Dr. Michael Chen",
  },
  {
    id: "MED-003",
    patientId: "302",
    patientName: "David Brown",
    room: "103",
    medication: "Pain Medication",
    dosage: "5mg",
    frequency: "As needed",
    time: "2:00 PM",
    status: "completed",
    route: "Oral",
    notes: "Given at 2:05 PM",
    doctor: "Dr. Lisa Wang",
  },
  {
    id: "MED-004",
    patientId: "300",
    patientName: "John Doe",
    room: "101",
    medication: "Blood Thinner",
    dosage: "100mg",
    frequency: "Once daily",
    time: "8:00 PM",
    status: "scheduled",
    route: "Oral",
    notes: "With food",
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: "MED-005",
    patientId: "303",
    patientName: "Sarah Miller",
    room: "104",
    medication: "Antihypertensive",
    dosage: "25mg",
    frequency: "Once daily",
    time: "9:00 AM",
    status: "completed",
    route: "Oral",
    notes: "Given at 9:10 AM",
    doctor: "Dr. James Wilson",
  },
]

const medicationStats = {
  due: medications.filter((m) => m.status === "due").length,
  scheduled: medications.filter((m) => m.status === "scheduled").length,
  completed: medications.filter((m) => m.status === "completed").length,
  total: medications.length,
}

export default function NurseMedicationsPage() {
  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Medications</h1>
            <p className="text-muted-foreground mt-1">Manage medication administration and schedules</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <Plus className="w-4 h-4" />
            Add Medication
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⏰</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{medicationStats.due}</p>
              <p className="text-sm text-muted-foreground">Due Now</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-3xl font-bold text-blue-600">{medicationStats.scheduled}</p>
              <p className="text-sm text-muted-foreground">Scheduled</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{medicationStats.completed}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Pill className="w-5 h-5 text-purple-600" />
                <span className="text-2xl">💊</span>
              </div>
              <p className="text-3xl font-bold">{medicationStats.total}</p>
              <p className="text-sm text-muted-foreground">Total Today</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search medications by patient name, medication, or room..." className="pl-10 bg-white" />
          </div>
        </div>

        {/* Medications Tabs */}
        <Tabs defaultValue="due" className="w-full">
          <TabsList className="bg-white">
            <TabsTrigger value="due">
              Due Now ({medicationStats.due})
            </TabsTrigger>
            <TabsTrigger value="scheduled">
              Scheduled ({medicationStats.scheduled})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({medicationStats.completed})
            </TabsTrigger>
            <TabsTrigger value="all">All ({medicationStats.total})</TabsTrigger>
          </TabsList>

          <TabsContent value="due" className="space-y-3 mt-4">
            {medications
              .filter((m) => m.status === "due")
              .map((med) => (
                <Card key={med.id} className="bg-white shadow-sm hover:shadow-md transition-shadow border-orange-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {med.patientName.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold">{med.patientName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Patient #{med.patientId} • Room {med.room}
                            </p>
                          </div>
                        </div>
                        <div className="ml-13 space-y-1">
                          <p className="font-semibold text-lg">{med.medication}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Dosage: {med.dosage}</span>
                            <span>•</span>
                            <span>Route: {med.route}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {med.time}
                            </div>
                          </div>
                          {med.notes && (
                            <p className="text-sm text-muted-foreground">Notes: {med.notes}</p>
                          )}
                          <p className="text-xs text-muted-foreground">Prescribed by: {med.doctor}</p>
                        </div>
                      </div>
                      <Badge variant="destructive" className="text-xs">
                        DUE NOW
                      </Badge>
                    </div>
                    <div className="flex gap-2 pt-3 border-t border-gray-200">
                      <Button size="sm" className="flex-1">
                        Mark as Administered
                      </Button>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="scheduled" className="space-y-3 mt-4">
            {medications
              .filter((m) => m.status === "scheduled")
              .map((med) => (
                <Card key={med.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {med.patientName.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold">{med.patientName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Patient #{med.patientId} • Room {med.room}
                            </p>
                          </div>
                        </div>
                        <div className="ml-13 space-y-1">
                          <p className="font-semibold">{med.medication}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{med.dosage}</span>
                            <span>•</span>
                            <span>{med.route}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {med.time}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        Scheduled
                      </Badge>
                    </div>
                    <div className="flex gap-2 pt-3 border-t border-gray-200">
                      <Button size="sm" variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-3 mt-4">
            {medications
              .filter((m) => m.status === "completed")
              .map((med) => (
                <Card key={med.id} className="bg-white shadow-sm hover:shadow-md transition-shadow border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {med.patientName.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold">{med.patientName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Patient #{med.patientId} • Room {med.room}
                            </p>
                          </div>
                        </div>
                        <div className="ml-13 space-y-1">
                          <p className="font-semibold">{med.medication}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{med.dosage}</span>
                            <span>•</span>
                            <span>{med.route}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-green-600" />
                              {med.notes}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Completed
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="all" className="space-y-3 mt-4">
            {medications.map((med) => (
              <Card key={med.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {med.patientName.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <h3 className="font-semibold">{med.patientName}</h3>
                          <p className="text-sm text-muted-foreground">
                            Patient #{med.patientId} • Room {med.room}
                          </p>
                        </div>
                      </div>
                      <div className="ml-13 space-y-1">
                        <p className="font-semibold">{med.medication}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{med.dosage}</span>
                          <span>•</span>
                          <span>{med.route}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {med.time}
                          </div>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        med.status === "due"
                          ? "destructive"
                          : med.status === "completed"
                            ? "outline"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {med.status === "due" ? "DUE NOW" : med.status === "completed" ? "Completed" : "Scheduled"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </NurseLayout>
  )
}

