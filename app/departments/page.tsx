"use client"

import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Star } from "lucide-react"

const departments = [
  {
    id: 1,
    name: "General Medicine",
    icon: "🏥",
    doctors: 12,
    patients: 245,
    description: "General medical services and consultations",
  },
  {
    id: 2,
    name: "Cardiology",
    icon: "❤️",
    doctors: 8,
    patients: 156,
    description: "Heart and cardiovascular disease treatment",
  },
  {
    id: 3,
    name: "Pediatrics",
    icon: "👶",
    doctors: 6,
    patients: 189,
    description: "Medical care for children and infants",
  },
  {
    id: 4,
    name: "Dermatology",
    icon: "🔬",
    doctors: 5,
    patients: 98,
    description: "Skin and dermatological treatments",
  },
  {
    id: 5,
    name: "Orthopedics",
    icon: "🦴",
    doctors: 7,
    patients: 134,
    description: "Bone and joint orthopedic surgery",
  },
  {
    id: 6,
    name: "Neurology",
    icon: "🧠",
    doctors: 4,
    patients: 76,
    description: "Nervous system disorders and treatment",
  },
]

export default function DepartmentsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Departments</h1>
          <p className="text-muted-foreground">Manage all hospital departments and their specialists</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <Card key={dept.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{dept.icon}</div>
                    <div>
                      <CardTitle className="text-lg">{dept.name}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">{dept.doctors} Doctors</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-yellow-500">
                    <Star size={20} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{dept.description}</p>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users size={16} />
                    <span className="text-sm">{dept.patients} Patients</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
