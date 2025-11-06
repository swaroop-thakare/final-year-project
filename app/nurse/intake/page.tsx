"use client"

import { useState } from "react"
import NurseLayout from "@/components/layout/nurse-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, User, Calendar, FileText, CheckCircle2, Clock } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data - frontend only
const intakeRecords = [
  {
    id: "IN-001",
    patientId: "300",
    patientName: "John Doe",
    age: 65,
    gender: "M",
    admissionDate: "Nov 5, 2024",
    admissionTime: "10:30 AM",
    room: "101",
    status: "Completed",
    chiefComplaint: "Chest pain and shortness of breath",
    allergies: "NKDA",
    medications: "Aspirin 100mg, Atorvastatin 20mg",
    vitals: {
      bp: "140/90",
      hr: 88,
      temp: "37.2°C",
      spo2: "96%",
      rr: 20,
    },
    nurse: "Nurse Lisa",
  },
  {
    id: "IN-002",
    patientId: "301",
    patientName: "Jane Smith",
    age: 52,
    gender: "F",
    admissionDate: "Nov 6, 2024",
    admissionTime: "11:15 AM",
    room: "102",
    status: "Completed",
    chiefComplaint: "Fever and elevated white blood cell count",
    allergies: "Penicillin",
    medications: "None",
    vitals: {
      bp: "135/85",
      hr: 95,
      temp: "38.5°C",
      spo2: "95%",
      rr: 22,
    },
    nurse: "Nurse Lisa",
  },
  {
    id: "IN-003",
    patientId: "302",
    patientName: "David Brown",
    age: 48,
    gender: "M",
    admissionDate: "Nov 4, 2024",
    admissionTime: "2:00 PM",
    room: "103",
    status: "In Progress",
    chiefComplaint: "Post-operative monitoring",
    allergies: "NKDA",
    medications: "Pain medication as needed",
    vitals: {
      bp: "120/80",
      hr: 72,
      temp: "36.8°C",
      spo2: "98%",
      rr: 18,
    },
    nurse: "Nurse Lisa",
  },
]

export default function NurseIntakePage() {
  const [newIntakeOpen, setNewIntakeOpen] = useState(false)
  const completedCount = intakeRecords.filter((r) => r.status === "Completed").length
  const inProgressCount = intakeRecords.filter((r) => r.status === "In Progress").length
  const totalCount = intakeRecords.length

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Patient Intake</h1>
            <p className="text-muted-foreground mt-1">Record and manage patient admission information</p>
          </div>
          <Dialog open={newIntakeOpen} onOpenChange={setNewIntakeOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                <Plus className="w-4 h-4" />
                New Intake
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>New Patient Intake</DialogTitle>
                <DialogDescription>Record patient admission information</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Patient Name</label>
                    <Input placeholder="Full name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Patient ID</label>
                    <Input placeholder="Patient ID" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Age</label>
                    <Input type="number" placeholder="Age" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Gender</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Male</SelectItem>
                        <SelectItem value="F">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Room</label>
                    <Input placeholder="Room number" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Chief Complaint</label>
                  <Textarea placeholder="Patient's main complaint..." rows={3} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Allergies</label>
                  <Input placeholder="e.g., NKDA, Penicillin" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Current Medications</label>
                  <Textarea placeholder="List current medications..." rows={2} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Blood Pressure</label>
                    <Input placeholder="e.g., 120/80" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Heart Rate</label>
                    <Input type="number" placeholder="bpm" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Temperature</label>
                    <Input placeholder="°C" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">SpO2</label>
                    <Input placeholder="%" />
                  </div>
                </div>
                <Button className="w-full" onClick={() => setNewIntakeOpen(false)}>
                  Complete Intake
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📝</span>
              </div>
              <p className="text-3xl font-bold">{totalCount}</p>
              <p className="text-sm text-muted-foreground">Total Intakes</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⏳</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{inProgressCount}</p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search intake records by patient name or ID..." className="pl-10 bg-white" />
          </div>
        </div>

        {/* Intake Records */}
        <div className="space-y-4">
          {intakeRecords.map((record) => (
            <Card key={record.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {record.patientName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {record.patientName} - Intake #{record.id}
                          <Badge
                            variant={record.status === "Completed" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {record.status}
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          Patient #{record.patientId} • {record.age}yr {record.gender} • Room {record.room}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground ml-13">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {record.admissionDate} at {record.admissionTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {record.nurse}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Chief Complaint */}
                <div>
                  <p className="text-sm font-semibold mb-1">Chief Complaint</p>
                  <p className="text-sm text-muted-foreground">{record.chiefComplaint}</p>
                </div>

                {/* Medical Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-1">Allergies</p>
                    <Badge variant="outline" className="text-xs">
                      {record.allergies}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1">Current Medications</p>
                    <p className="text-sm text-muted-foreground">{record.medications}</p>
                  </div>
                </div>

                {/* Vitals */}
                <div>
                  <p className="text-sm font-semibold mb-2">Initial Vitals</p>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">BP</p>
                      <p className="font-semibold">{record.vitals.bp}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">HR</p>
                      <p className="font-semibold">{record.vitals.hr} bpm</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Temp</p>
                      <p className="font-semibold">{record.vitals.temp}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">SpO2</p>
                      <p className="font-semibold">{record.vitals.spo2}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">RR</p>
                      <p className="font-semibold">{record.vitals.rr}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-gray-200">
                  <Button size="sm" variant="outline">
                    View Full Record
                  </Button>
                  {record.status === "In Progress" && (
                    <Button size="sm">Complete Intake</Button>
                  )}
                  <Button size="sm" variant="outline" className="ml-auto">
                    Edit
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

