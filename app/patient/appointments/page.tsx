"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Video } from "lucide-react"

export default function PatientAppointmentsPage() {
  const appointments = [
    {
      id: 1,
      date: "Nov 8, 2024",
      time: "2:00 PM",
      type: "Cardiology Checkup",
      doctor: "Dr. Sarah Johnson",
      location: "Memorial Hospital - Room 201",
      status: "confirmed",
      isVirtual: false,
    },
    {
      id: 2,
      date: "Nov 15, 2024",
      time: "10:00 AM",
      type: "Follow-up Consultation",
      doctor: "Dr. Michael Chen",
      location: "Virtual Appointment",
      status: "confirmed",
      isVirtual: true,
    },
    {
      id: 3,
      date: "Nov 20, 2024",
      time: "3:30 PM",
      type: "Lab Work (Fasting)",
      doctor: "Blood test for monitoring",
      location: "Lab Center - Floor 2",
      status: "pending",
      isVirtual: false,
    },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Appointments</h1>
            <p className="text-muted-foreground mt-1">View and manage your upcoming appointments</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">Schedule New</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">Upcoming</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">This Month</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {appointments.map((apt) => (
            <Card key={apt.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {apt.type}
                      {apt.isVirtual && <Video className="w-4 h-4 text-teal-600" />}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{apt.doctor}</p>
                  </div>
                  <Badge variant={apt.status === "confirmed" ? "default" : "secondary"}>
                    {apt.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {apt.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {apt.time}
                  </div>
                  {!apt.isVirtual && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {apt.location}
                    </div>
                  )}
                </div>
                <div className="flex gap-2 pt-2">
                  {apt.isVirtual ? (
                    <Button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white">Join Video Call</Button>
                  ) : (
                    <Button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white">View Details</Button>
                  )}
                  <Button variant="outline">Reschedule</Button>
                  {!apt.isVirtual && (
                    <Button variant="outline">Get Directions</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PatientLayout>
  )
}

