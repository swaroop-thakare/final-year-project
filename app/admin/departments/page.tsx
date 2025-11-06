"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function AdminDepartments() {
  const departments = [
    {
      id: 1,
      name: "General Medicine",
      icon: "🏥",
      doctors: 12,
      nurses: 18,
      beds: 45,
      patients: 245,
      occupancy: "85%",
      aiAdoption: "78%",
    },
    {
      id: 2,
      name: "Cardiology",
      icon: "❤️",
      doctors: 8,
      nurses: 12,
      beds: 20,
      patients: 156,
      occupancy: "95%",
      aiAdoption: "92%",
    },
    {
      id: 3,
      name: "Neurology",
      icon: "🧠",
      doctors: 4,
      nurses: 8,
      beds: 15,
      patients: 76,
      occupancy: "60%",
      aiAdoption: "88%",
    },
    {
      id: 4,
      name: "Pediatrics",
      icon: "👶",
      doctors: 6,
      nurses: 10,
      beds: 25,
      patients: 189,
      occupancy: "72%",
      aiAdoption: "65%",
    },
    {
      id: 5,
      name: "ICU",
      icon: "🚨",
      doctors: 10,
      nurses: 25,
      beds: 20,
      patients: 18,
      occupancy: "90%",
      aiAdoption: "95%",
    },
    {
      id: 6,
      name: "Orthopedics",
      icon: "🦴",
      doctors: 7,
      nurses: 11,
      beds: 18,
      patients: 134,
      occupancy: "78%",
      aiAdoption: "72%",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Hospital Departments</h1>
            <p className="text-muted-foreground mt-1">Manage all departments and their resources</p>
          </div>
          <Button>Add Department</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <Card key={dept.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{dept.icon}</span>
                    <div>
                      <CardTitle className="text-lg">{dept.name}</CardTitle>
                    </div>
                  </div>
                  <Badge variant="outline">{dept.occupancy}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Doctors</p>
                    <p className="font-bold">{dept.doctors}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Nurses</p>
                    <p className="font-bold">{dept.nurses}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Beds</p>
                    <p className="font-bold">{dept.beds}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Patients</p>
                    <p className="font-bold">{dept.patients}</p>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">AI Adoption</p>
                    <p className="text-sm font-bold">{dept.aiAdoption}</p>
                  </div>
                  <div className="w-full bg-muted rounded h-2">
                    <div className="bg-primary h-2 rounded" style={{ width: dept.aiAdoption }}></div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full mt-2 bg-transparent">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
