"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useState } from "react"

export default function CaseDetailsPage() {
  const [approved, setApproved] = useState(false)

  const patientInfo = {
    name: "John Doe",
    age: 65,
    gender: "Male",
    mrn: "#001234",
    vitals: [
      { label: "BP", value: "160/100 mmHg", status: "critical" },
      { label: "HR", value: "110 bpm", status: "critical" },
      { label: "SpO2", value: "95%", status: "normal" },
      { label: "Temp", value: "36.8°C", status: "normal" },
      { label: "Glucose", value: "145 mg/dL", status: "normal" },
    ],
    history: ["Hypertension (10 years)", "Type 2 Diabetes (8 years)", "Previous MI (2019)"],
    allergies: "NKDA",
  }

  const aiDiagnosis = {
    topDiagnosis: "Ischemic Stroke",
    confidence: 86,
    riskScore: 9.2,
    reasoning: [
      "CT scan hypodensity MCA",
      "Acute neuro deficit onset",
      "Within thrombolytic window",
      "No hemorrhage on imaging",
    ],
    labs: [
      { test: "D-dimer", value: "2.5", note: "↑ elevated" },
      { test: "INR", value: "1.0", note: "normal" },
      { test: "Glucose", value: "acceptable", note: "" },
    ],
    similarCases: "94% similar to 47 prior cases",
  }

  const medications = [
    { name: "Aspirin 100mg", dose: "100mg IV Bolus", status: "discontinue" },
    {
      name: "Alteplase (tPA)",
      dose: "0.9 mg/kg IV",
      status: "recommended",
      note: "Drug interaction: discontinue Aspirin",
    },
    { name: "Heparin Drip", dose: "Per protocol", status: "post-tPA" },
  ]

  return (
    <DoctorLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Case #001 - Stroke Alert</h1>
            <Badge variant="destructive" className="mt-2">
              Urgent
            </Badge>
          </div>
          <Button variant="outline">Back to Cases</Button>
        </div>

        {/* Patient Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold">{patientInfo.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Age</p>
                <p className="font-semibold">{patientInfo.age} years</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">MRN</p>
                <p className="font-semibold">{patientInfo.mrn}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Allergies</p>
                <p className="font-semibold text-green-600">{patientInfo.allergies}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="font-semibold mb-3">Critical Vitals</p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {patientInfo.vitals.map((vital, idx) => (
                  <div key={idx} className="bg-muted p-2 rounded">
                    <p className="text-xs text-muted-foreground">{vital.label}</p>
                    <p
                      className={`font-bold text-sm ${vital.status === "critical" ? "text-destructive" : "text-green-600"}`}
                    >
                      {vital.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Different Views */}
        <Tabs defaultValue="diagnosis" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="diagnosis">AI Diagnosis</TabsTrigger>
            <TabsTrigger value="imaging">Imaging</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* AI Diagnosis Tab */}
          <TabsContent value="diagnosis" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Diagnosis Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-destructive bg-destructive/5 p-4 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-lg">{aiDiagnosis.topDiagnosis}</p>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Confidence</p>
                      <p className="text-2xl font-bold text-primary">{aiDiagnosis.confidence}%</p>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded h-2 mt-2">
                    <div className="bg-primary h-2 rounded" style={{ width: `${aiDiagnosis.confidence}%` }}></div>
                  </div>
                  <p className="text-sm mt-2 text-destructive">Risk Score: {aiDiagnosis.riskScore}/10 - CRITICAL</p>
                </div>

                <div>
                  <p className="font-semibold mb-2">Clinical Evidence</p>
                  <ul className="space-y-2">
                    {aiDiagnosis.reasoning.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold mb-2">Lab Support</p>
                  <div className="space-y-1">
                    {aiDiagnosis.labs.map((lab, idx) => (
                      <p key={idx} className="text-sm">
                        • {lab.test}: {lab.value} {lab.note && `(${lab.note})`}
                      </p>
                    ))}
                  </div>
                </div>

                <Alert>
                  <AlertDescription>Pattern Match: {aiDiagnosis.similarCases} with same presentation</AlertDescription>
                </Alert>

                <div className="border-t pt-4">
                  <p className="font-semibold mb-3">Doctor's Decision</p>
                  <div className="space-y-2">
                    <Button className="w-full" onClick={() => setApproved(true)} disabled={approved}>
                      {approved ? "✓ Approved - Proceeding with Treatment" : "Approve Diagnosis"}
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Reject - Incorrect Diagnosis
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Uncertain - Need More Info
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Imaging Tab */}
          <TabsContent value="imaging" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Imaging Studies - CT HEAD</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded text-center min-h-60 flex items-center justify-center">
                  <p className="text-muted-foreground">[CT Head Scan Viewer]</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Finding:</strong> Acute hypodensity in right MCA territory consistent with acute ischemic
                    stroke. No hemorrhage.
                  </p>
                  <p className="text-sm">
                    <strong>AI Annotation:</strong> Thrombus detected. Location: MCA. Area: 48mm². Collateral present.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Medications & Drug Interactions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {medications.map((med, idx) => (
                  <div key={idx} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-semibold">{med.name}</p>
                      <Badge
                        variant={
                          med.status === "discontinue"
                            ? "secondary"
                            : med.status === "recommended"
                              ? "default"
                              : "outline"
                        }
                      >
                        {med.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{med.dose}</p>
                    {med.note && (
                      <Alert className="mt-2 bg-orange-50 border-orange-200">
                        <AlertDescription className="text-orange-800">{med.note}</AlertDescription>
                      </Alert>
                    )}
                  </div>
                ))}
                <Button className="w-full mt-4">Send to Pharmacy</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Medical History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-semibold mb-3">Past Medical History</p>
                  <ul className="space-y-1">
                    {patientInfo.history.map((item, idx) => (
                      <li key={idx} className="text-sm">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DoctorLayout>
  )
}
