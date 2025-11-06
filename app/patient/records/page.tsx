"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calendar, Stethoscope } from "lucide-react"

export default function PatientRecordsPage() {
  const records = [
    {
      id: 1,
      type: "Lab Results",
      title: "Complete Blood Count (CBC)",
      date: "Nov 5, 2024",
      doctor: "Dr. Sarah Johnson",
      status: "Available",
      category: "Laboratory",
    },
    {
      id: 2,
      type: "Imaging",
      title: "Chest X-Ray",
      date: "Nov 3, 2024",
      doctor: "Dr. Michael Chen",
      status: "Available",
      category: "Radiology",
    },
    {
      id: 3,
      type: "Prescription",
      title: "Medication Prescription",
      date: "Nov 1, 2024",
      doctor: "Dr. Sarah Johnson",
      status: "Active",
      category: "Pharmacy",
    },
    {
      id: 4,
      type: "Visit Summary",
      title: "Cardiology Consultation",
      date: "Oct 28, 2024",
      doctor: "Dr. Sarah Johnson",
      status: "Available",
      category: "Clinical",
    },
    {
      id: 5,
      type: "Lab Results",
      title: "Lipid Panel",
      date: "Oct 25, 2024",
      doctor: "Dr. Sarah Johnson",
      status: "Available",
      category: "Laboratory",
    },
  ]

  const categories = ["All Records", "Lab Results", "Imaging", "Prescription", "Visit Summary"]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Medical Records</h1>
            <p className="text-muted-foreground mt-1">Access your complete medical history</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">Total Records</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">5</p>
              <p className="text-sm text-muted-foreground">Lab Results</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">Imaging</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-muted-foreground">Prescriptions</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <Button key={cat} variant="outline" size="sm" className="whitespace-nowrap">
              {cat}
            </Button>
          ))}
        </div>

        <div className="space-y-3">
          {records.map((record) => (
            <Card key={record.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{record.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {record.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {record.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Stethoscope className="w-3 h-3" />
                          {record.doctor}
                        </div>
                        <Badge
                          variant={record.status === "Active" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {record.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-1">
                      <Download className="w-3 h-3" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PatientLayout>
  )
}

