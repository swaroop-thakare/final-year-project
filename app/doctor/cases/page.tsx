"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DoctorCases() {
  const cases = [
    {
      id: "001",
      severity: "urgent",
      patient: "John Doe",
      diagnosis: "Ischemic Stroke",
      confidence: "86%",
      status: "pending",
    },
    {
      id: "002",
      severity: "warning",
      patient: "Jane Smith",
      diagnosis: "Sepsis",
      confidence: "72%",
      status: "pending",
    },
    {
      id: "003",
      severity: "info",
      patient: "Mike Johnson",
      diagnosis: "HTN Crisis",
      confidence: "95%",
      status: "approved",
    },
  ]

  return (
    <DoctorLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Cases & AI Diagnosis</h1>

        <Tabs defaultValue="urgent" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="urgent">Urgent (5)</TabsTrigger>
            <TabsTrigger value="pending">Pending (12)</TabsTrigger>
            <TabsTrigger value="approved">Approved (45)</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>

          <TabsContent value="urgent" className="space-y-4 mt-4">
            {cases
              .filter((c) => c.severity === "urgent")
              .map((caseItem) => (
                <Card key={caseItem.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">
                          Case #{caseItem.id} - {caseItem.patient}
                        </p>
                        <p className="text-sm text-muted-foreground">{caseItem.diagnosis}</p>
                      </div>
                      <Badge variant="destructive">Urgent</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm">AI Confidence: {caseItem.confidence}</p>
                      <Button size="sm">Review Case</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4 mt-4">
            {cases
              .filter((c) => c.status === "pending")
              .map((caseItem) => (
                <Card key={caseItem.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">
                          Case #{caseItem.id} - {caseItem.patient}
                        </p>
                        <p className="text-sm text-muted-foreground">{caseItem.diagnosis}</p>
                      </div>
                      {caseItem.severity === "urgent" && <Badge variant="destructive">Urgent</Badge>}
                      {caseItem.severity === "warning" && <Badge variant="secondary">Warning</Badge>}
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm">AI Confidence: {caseItem.confidence}</p>
                      <Button size="sm">Review Case</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="approved" className="space-y-4 mt-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground">45 approved cases this month</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DoctorLayout>
  )
}
