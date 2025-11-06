"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, User, MapPin, X, Calendar, Phone } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Appointment {
  id: string
  appointmentNumber: string
  patient: string
  patientMRN: string
  doctor: string
  specialty: string
  time: string
  date: string
  room: string
  type: string
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled"
  reason: string
  duration: string
  phone?: string
}

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "APT-001",
      appointmentNumber: "APT-2024-001247",
      patient: "John M. Thompson",
      patientMRN: "MRN-789456",
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      time: "09:00 AM",
      date: "2024-11-08",
      room: "Cardio-201",
      type: "Follow-up Consultation",
      status: "Confirmed",
      reason: "Post-MI follow-up, medication review",
      duration: "30 min",
      phone: "+1 (555) 123-4567",
    },
    {
      id: "APT-002",
      appointmentNumber: "APT-2024-001246",
      patient: "Maria Garcia",
      patientMRN: "MRN-789455",
      doctor: "Dr. Michael Chen",
      specialty: "Emergency Medicine",
      time: "09:30 AM",
      date: "2024-11-08",
      room: "ER-12",
      type: "Emergency Consultation",
      status: "Completed",
      reason: "Motor vehicle accident evaluation",
      duration: "45 min",
      phone: "+1 (555) 234-5678",
    },
    {
      id: "APT-003",
      appointmentNumber: "APT-2024-001245",
      patient: "Robert Kim",
      patientMRN: "MRN-789454",
      doctor: "Dr. James Wilson",
      specialty: "General Surgery",
      time: "10:00 AM",
      date: "2024-11-08",
      room: "Surgery-305",
      type: "Post-Op Follow-up",
      status: "Confirmed",
      reason: "Appendectomy recovery check",
      duration: "20 min",
      phone: "+1 (555) 345-6789",
    },
    {
      id: "APT-004",
      appointmentNumber: "APT-2024-001244",
      patient: "Sarah Williams",
      patientMRN: "MRN-789453",
      doctor: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      time: "10:30 AM",
      date: "2024-11-08",
      room: "Peds-401",
      type: "Routine Check-up",
      status: "Pending",
      reason: "Well-child visit, vaccinations",
      duration: "30 min",
      phone: "+1 (555) 456-7890",
    },
    {
      id: "APT-005",
      appointmentNumber: "APT-2024-001243",
      patient: "David Lee",
      patientMRN: "MRN-789452",
      doctor: "Dr. James Wilson",
      specialty: "Orthopedics",
      time: "11:00 AM",
      date: "2024-11-08",
      room: "Ortho-502",
      type: "Consultation",
      status: "Confirmed",
      reason: "Chronic back pain evaluation",
      duration: "45 min",
      phone: "+1 (555) 567-8901",
    },
    {
      id: "APT-006",
      appointmentNumber: "APT-2024-001242",
      patient: "Jennifer Martinez",
      patientMRN: "MRN-789451",
      doctor: "Dr. Lisa Anderson",
      specialty: "Endocrinology",
      time: "11:30 AM",
      date: "2024-11-08",
      room: "Endo-601",
      type: "Follow-up",
      status: "Confirmed",
      reason: "Thyroid function test review",
      duration: "25 min",
      phone: "+1 (555) 678-9012",
    },
    {
      id: "APT-007",
      appointmentNumber: "APT-2024-001241",
      patient: "William Chen",
      patientMRN: "MRN-789450",
      doctor: "Dr. Michael Chen",
      specialty: "Pulmonology",
      time: "02:00 PM",
      date: "2024-11-08",
      room: "Pulm-701",
      type: "Consultation",
      status: "Confirmed",
      reason: "COPD management, spirometry",
      duration: "40 min",
      phone: "+1 (555) 789-0123",
    },
    {
      id: "APT-008",
      appointmentNumber: "APT-2024-001240",
      patient: "Amanda Taylor",
      patientMRN: "MRN-789449",
      doctor: "Dr. Emily Rodriguez",
      specialty: "Maternity",
      time: "02:30 PM",
      date: "2024-11-08",
      room: "Maternity-402",
      type: "Prenatal Visit",
      status: "Confirmed",
      reason: "32-week prenatal check, ultrasound",
      duration: "60 min",
      phone: "+1 (555) 890-1234",
    },
    {
      id: "APT-009",
      appointmentNumber: "APT-2024-001239",
      patient: "Christopher Brown",
      patientMRN: "MRN-789448",
      doctor: "Dr. James Wilson",
      specialty: "General Surgery",
      time: "03:00 PM",
      date: "2024-11-08",
      room: "Surgery-305",
      type: "Post-Op Follow-up",
      status: "Pending",
      reason: "Appendicitis surgery follow-up",
      duration: "20 min",
      phone: "+1 (555) 901-2345",
    },
    {
      id: "APT-010",
      appointmentNumber: "APT-2024-001238",
      patient: "Michelle White",
      patientMRN: "MRN-789447",
      doctor: "Dr. Sarah Johnson",
      specialty: "Rheumatology",
      time: "03:30 PM",
      date: "2024-11-08",
      room: "Rheum-801",
      type: "Follow-up",
      status: "Confirmed",
      reason: "RA medication adjustment",
      duration: "30 min",
      phone: "+1 (555) 012-3456",
    },
    {
      id: "APT-011",
      appointmentNumber: "APT-2024-001237",
      patient: "Daniel Anderson",
      patientMRN: "MRN-789446",
      doctor: "Dr. Michael Chen",
      specialty: "Emergency Medicine",
      time: "04:00 PM",
      date: "2024-11-08",
      room: "ER-13",
      type: "Emergency",
      status: "Completed",
      reason: "Fractured wrist - X-ray and cast",
      duration: "60 min",
      phone: "+1 (555) 123-4567",
    },
    {
      id: "APT-012",
      appointmentNumber: "APT-2024-001236",
      patient: "Patricia Davis",
      patientMRN: "MRN-789445",
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      time: "04:30 PM",
      date: "2024-11-08",
      room: "Cardio-201",
      type: "Consultation",
      status: "Confirmed",
      reason: "Heart failure management, EKG",
      duration: "45 min",
      phone: "+1 (555) 234-5678",
    },
  ])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Appointment>>({})

  const handleCancel = (id: string) => {
    setAppointments(appointments.map((apt) => (apt.id === id ? { ...apt, status: "Cancelled" as const } : apt)))
  }

  const handleToggleStatus = (id: string) => {
    setAppointments(
      appointments.map((apt) =>
        apt.id === id
          ? { ...apt, status: apt.status === "Confirmed" ? ("Pending" as const) : ("Confirmed" as const) }
          : apt,
      ),
    )
  }

  const handleEdit = (apt: Appointment) => {
    setEditingId(apt.id)
    setEditData(apt)
  }

  const handleSaveEdit = () => {
    if (editingId) {
      setAppointments(appointments.map((apt) => (apt.id === editingId ? { ...apt, ...editData } : apt)))
      setEditingId(null)
      setEditData({})
    }
  }

  const getStatusBadge = (status: Appointment["status"]) => {
    const variants = {
      Confirmed: "default",
      Pending: "secondary",
      Completed: "outline",
      Cancelled: "destructive",
    } as const

    return (
      <Badge variant={variants[status]} className="text-xs">
        {status}
      </Badge>
    )
  }

  const todayAppointments = appointments.filter((apt) => apt.date === "2024-11-08")

  return (
    <Card className="border-gray-200 bg-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Today's Appointments</CardTitle>
          <Badge variant="outline" className="text-xs">
            {todayAppointments.length} scheduled
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {todayAppointments.map((apt) => (
          <div
            key={apt.id}
            className={`p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors ${
              apt.status === "Cancelled" ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sm">{apt.patient}</p>
                  <span className="text-xs text-muted-foreground font-mono">({apt.patientMRN})</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{apt.reason}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{apt.time} ({apt.duration})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{apt.doctor}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{apt.room}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {getStatusBadge(apt.status)}
                <Badge variant="outline" className="text-xs">
                  {apt.specialty}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              {apt.status !== "Cancelled" && apt.status !== "Completed" && (
                <>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(apt)} className="text-xs">
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Appointment</DialogTitle>
                        <DialogDescription>Update appointment details</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input
                          value={editData.time || ""}
                          onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                          placeholder="Time"
                        />
                        <Input
                          value={editData.room || ""}
                          onChange={(e) => setEditData({ ...editData, room: e.target.value })}
                          placeholder="Room"
                        />
                        <Select
                          value={editData.status}
                          onValueChange={(value) => setEditData({ ...editData, status: value as Appointment["status"] })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Confirmed">Confirmed</SelectItem>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button onClick={handleSaveEdit} className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                          Save Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700 text-xs"
                    onClick={() => handleCancel(apt.id)}
                  >
                    <X className="w-3 h-3 mr-1" />
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => handleToggleStatus(apt.id)}
                  >
                    {apt.status === "Confirmed" ? "Mark Pending" : "Confirm"}
                  </Button>
                </>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
