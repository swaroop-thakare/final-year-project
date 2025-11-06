"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Bed, Users, Activity } from "lucide-react"

export default function AdminBedsPage() {
  const bedStatus = [
    { dept: "ICU", occupied: 18, total: 20, available: 2, percentage: 90, status: "critical" },
    { dept: "General Ward", occupied: 45, total: 60, available: 15, percentage: 75, status: "normal" },
    { dept: "Maternity", occupied: 15, total: 18, available: 3, percentage: 83, status: "warning" },
    { dept: "Pediatrics", occupied: 8, total: 15, available: 7, percentage: 53, status: "normal" },
    { dept: "Emergency", occupied: 12, total: 15, available: 3, percentage: 80, status: "warning" },
    { dept: "Surgery", occupied: 10, total: 12, available: 2, percentage: 83, status: "warning" },
  ]

  const recentActivity = [
    { time: "10:45 AM", action: "Bed ICU-205 - Admitted", patient: "John M. Thompson (MRN-789456)", dept: "ICU", type: "admission" },
    { time: "10:30 AM", action: "Bed GS-304 - Discharged", patient: "Robert Kim (MRN-789454)", dept: "General Surgery", type: "discharge" },
    { time: "10:15 AM", action: "Bed ER-12 - Admitted", patient: "Maria Garcia (MRN-789455)", dept: "Emergency", type: "admission" },
    { time: "9:45 AM", action: "Bed MAT-401 - Transferred", patient: "Sarah Williams (MRN-789453)", dept: "Maternity", type: "transfer" },
    { time: "9:30 AM", action: "Bed PUL-502 - Admitted", patient: "William Chen (MRN-789450)", dept: "Pulmonology", type: "admission" },
    { time: "9:20 AM", action: "Bed GS-305 - Admitted", patient: "Christopher Brown (MRN-789448)", dept: "General Surgery", type: "admission" },
    { time: "9:00 AM", action: "Bed ICU-206 - Admitted", patient: "Patricia Davis (MRN-789445)", dept: "ICU", type: "admission" },
    { time: "8:45 AM", action: "Bed NEU-701 - Admitted", patient: "Joseph Walker (MRN-789438)", dept: "Neurology", type: "admission" },
    { time: "8:30 AM", action: "Bed END-601 - Admitted", patient: "Thomas Jackson (MRN-789442)", dept: "Endocrinology", type: "admission" },
    { time: "8:15 AM", action: "Bed GS-306 - Admitted", patient: "Nancy Hall (MRN-789437)", dept: "General Surgery", type: "admission" },
  ]

  const totalOccupied = bedStatus.reduce((sum, dept) => sum + dept.occupied, 0)
  const totalBeds = bedStatus.reduce((sum, dept) => sum + dept.total, 0)
  const totalAvailable = bedStatus.reduce((sum, dept) => sum + dept.available, 0)
  const overallPercentage = Math.round((totalOccupied / totalBeds) * 100)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Bed Management</h1>
            <p className="text-muted-foreground mt-1">Monitor and manage hospital bed occupancy</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white">Add New Bed</Button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Bed className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-3xl font-bold">{totalBeds}</p>
              <p className="text-sm text-muted-foreground">Total Beds</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Users className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-3xl font-bold">{totalOccupied}</p>
              <p className="text-sm text-muted-foreground">Occupied</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Bed className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-green-600">{totalAvailable}</p>
              <p className="text-sm text-muted-foreground">Available</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Activity className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-3xl font-bold">{overallPercentage}%</p>
              <p className="text-sm text-muted-foreground">Occupancy Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Alert */}
        {overallPercentage > 85 && (
          <Alert className="bg-orange-50 border-orange-200">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              High occupancy alert: {overallPercentage}% of beds are occupied. Consider delaying elective procedures.
            </AlertDescription>
          </Alert>
        )}

        {/* Department Bed Status */}
        <Card>
          <CardHeader>
            <CardTitle>Department Bed Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <p className="font-semibold">Overall Occupancy: {totalOccupied}/{totalBeds} ({overallPercentage}%)</p>
              </div>
              <Progress value={overallPercentage} className="h-3" />
            </div>

            <div className="space-y-3">
              {bedStatus.map((dept, idx) => (
                <div key={idx} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">{dept.dept}</p>
                      <p className="text-sm text-muted-foreground">
                        {dept.occupied} occupied • {dept.available} available
                      </p>
                    </div>
                    <Badge
                      variant={
                        dept.status === "critical"
                          ? "destructive"
                          : dept.status === "warning"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {dept.percentage}%
                    </Badge>
                  </div>
                  <Progress value={dept.percentage} className="h-2" />
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Manage Beds
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Bed Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.patient} • {activity.dept}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Predictive Analytics */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
          <CardHeader>
            <CardTitle>Predictive Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Predicted Discharges (24h)</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Predicted Admissions (24h)</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Forecast: Expected occupancy will be <strong>75%</strong> in 24 hours
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

