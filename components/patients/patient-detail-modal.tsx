"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Heart, Activity, Droplets } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface PatientDetailModalProps {
  patient: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function PatientDetailModal({ patient, open, onOpenChange }: PatientDetailModalProps) {
  if (!patient) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between w-full">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-2xl">{patient.name.charAt(0)}</span>
              </div>
              <div>
                <DialogTitle className="text-2xl">{patient.name}</DialogTitle>
                <p className="text-sm text-muted-foreground">Patient ID: {patient.id}</p>
              </div>
            </div>
            <Badge className="bg-primary">{patient.status}</Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="contact" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="contact">Contact Info</TabsTrigger>
            <TabsTrigger value="medical">Medical</TabsTrigger>
            <TabsTrigger value="vitals">Vitals</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="contact" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium">{patient.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium">{patient.email || "N/A"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="font-medium">{patient.address || "N/A"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">General Information</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Gender</p>
                  <p className="font-medium">{patient.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Age</p>
                  <p className="font-medium">{patient.age} years</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                  <p className="font-medium">{patient.dob || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Insurance</p>
                  <p className="font-medium">{patient.insurance || "HealthPlus"}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="medical" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Medical Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Allergies</p>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies?.map((allergy: string) => (
                      <Badge key={allergy} variant="outline">
                        {allergy}
                      </Badge>
                    )) || <Badge variant="outline">None</Badge>}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Conditions</p>
                  <div className="flex flex-wrap gap-2">
                    {patient.conditions?.map((condition: string) => (
                      <Badge key={condition} variant="outline">
                        {condition}
                      </Badge>
                    )) || <Badge variant="outline">None</Badge>}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Current Medications</p>
                  <div className="flex flex-wrap gap-2">
                    {patient.medications?.map((med: string) => (
                      <Badge key={med} variant="secondary">
                        {med}
                      </Badge>
                    )) || <Badge variant="outline">None</Badge>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vitals" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Height</CardTitle>
                    <Heart className="w-4 h-4 text-red-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">5 ft 11 in</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Weight</CardTitle>
                    <Activity className="w-4 h-4 text-green-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">140 lbs</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Blood Pressure</CardTitle>
                    <Droplets className="w-4 h-4 text-blue-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">120/80 mmHg</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">72 bpm</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Appointments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: "Oct 15, 2024", doctor: "Dr. Emily Smith", type: "Blood Test" },
                  { date: "Sep 20, 2024", doctor: "Dr. Oliver Martinez", type: "Cardiac Consultation" },
                ].map((visit, i) => (
                  <div key={i} className="pb-3 border-b last:border-b-0">
                    <p className="font-medium">{visit.type}</p>
                    <p className="text-sm text-muted-foreground">
                      {visit.doctor} • {visit.date}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
