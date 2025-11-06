"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calendar, AlertCircle, CheckCircle2 } from "lucide-react"

export default function PatientLabsPage() {
  const labResults = [
    {
      id: 1,
      testName: "Complete Blood Count (CBC)",
      date: "Nov 5, 2024",
      status: "Normal",
      doctor: "Dr. Sarah Johnson",
      results: [
        { name: "White Blood Cells", value: "7.2", unit: "K/µL", range: "4.0-11.0", status: "normal" },
        { name: "Red Blood Cells", value: "4.8", unit: "M/µL", range: "4.5-5.5", status: "normal" },
        { name: "Hemoglobin", value: "14.2", unit: "g/dL", range: "13.5-17.5", status: "normal" },
        { name: "Platelets", value: "250", unit: "K/µL", range: "150-450", status: "normal" },
      ],
    },
    {
      id: 2,
      testName: "Lipid Panel",
      date: "Oct 25, 2024",
      status: "Normal",
      doctor: "Dr. Sarah Johnson",
      results: [
        { name: "Total Cholesterol", value: "185", unit: "mg/dL", range: "< 200", status: "normal" },
        { name: "LDL Cholesterol", value: "110", unit: "mg/dL", range: "< 100", status: "warning" },
        { name: "HDL Cholesterol", value: "55", unit: "mg/dL", range: "> 40", status: "normal" },
        { name: "Triglycerides", value: "150", unit: "mg/dL", range: "< 150", status: "normal" },
      ],
    },
    {
      id: 3,
      testName: "Blood Glucose",
      date: "Oct 20, 2024",
      status: "Normal",
      doctor: "Dr. Michael Chen",
      results: [
        { name: "Fasting Glucose", value: "95", unit: "mg/dL", range: "70-100", status: "normal" },
        { name: "HbA1c", value: "5.8", unit: "%", range: "< 5.7", status: "warning" },
      ],
    },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Lab Results</h1>
            <p className="text-muted-foreground mt-1">View and track your laboratory test results</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">8</p>
              <p className="text-sm text-muted-foreground">Total Tests</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold text-green-600">6</p>
              <p className="text-sm text-muted-foreground">Normal</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold text-orange-600">2</p>
              <p className="text-sm text-muted-foreground">Needs Attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">This Month</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {labResults.map((lab) => (
            <Card key={lab.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {lab.testName}
                      {lab.status === "Normal" ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-orange-600" />
                      )}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {lab.date}
                      </div>
                      <span>•</span>
                      <span>{lab.doctor}</span>
                    </div>
                  </div>
                  <Badge variant={lab.status === "Normal" ? "default" : "secondary"}>
                    {lab.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-semibold text-muted-foreground">Test</th>
                        <th className="text-left py-2 font-semibold text-muted-foreground">Result</th>
                        <th className="text-left py-2 font-semibold text-muted-foreground">Reference Range</th>
                        <th className="text-left py-2 font-semibold text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lab.results.map((result, idx) => (
                        <tr key={idx} className="border-b border-border/50">
                          <td className="py-2 font-medium">{result.name}</td>
                          <td className="py-2">
                            {result.value} {result.unit}
                          </td>
                          <td className="py-2 text-muted-foreground">{result.range}</td>
                          <td className="py-2">
                            {result.status === "normal" ? (
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                Normal
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                                Review
                              </Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Download className="w-3 h-3" />
                    Download PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    Share with Doctor
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PatientLayout>
  )
}

