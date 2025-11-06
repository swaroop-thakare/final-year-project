"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PatientMedications() {
  const medications = [
    {
      name: "Aspirin 100mg",
      frequency: "Once daily in morning",
      why: "Blood thinner (stroke prevention)",
      sideEffects: ["Stomach upset", "Heartburn", "Bruising"],
      interactions: "Do NOT take with Ibuprofen",
      refills: 2,
    },
    {
      name: "Atorvastatin 20mg",
      frequency: "Once daily in evening",
      why: "Cholesterol management",
      sideEffects: ["Muscle pain"],
      interactions: "✓ No major interactions",
      refills: 1,
    },
    {
      name: "Metformin 500mg",
      frequency: "Twice daily with meals",
      why: "Diabetes management",
      sideEffects: ["GI upset"],
      interactions: "✓ No major interactions",
      refills: 0,
      urgent: true,
    },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">My Medications</h1>

        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active">Active Medications (3)</TabsTrigger>
            <TabsTrigger value="education">Health Education</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4 mt-4">
            {medications.map((med, idx) => (
              <Card key={idx} className={med.urgent ? "border-destructive/50" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{med.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{med.frequency}</p>
                    </div>
                    {med.urgent && <Badge variant="destructive">Refill Needed</Badge>}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <p className="font-semibold text-sm mb-2">Why I'm taking this</p>
                    <p className="text-sm text-muted-foreground">{med.why}</p>
                  </div>

                  <div>
                    <p className="font-semibold text-sm mb-2">Side Effects</p>
                    <div className="flex flex-wrap gap-2">
                      {med.sideEffects.map((effect, i) => (
                        <Badge key={i} variant="outline">
                          {effect}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm">{med.interactions}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <p className="text-sm text-muted-foreground">Refills remaining: {med.refills}</p>
                    {med.refills === 0 ? (
                      <Button size="sm" className="bg-destructive hover:bg-destructive/90">
                        Request Refill Now
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline">
                        Request Refill
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="education" className="space-y-4 mt-4">
            <div className="grid gap-4">
              {[
                { title: "Understanding Blood Thinners", duration: "3 min", rating: "⭐⭐⭐⭐⭐" },
                { title: "How to Take Aspirin Safely", duration: "2 min", rating: "⭐⭐⭐⭐⭐" },
                { title: "Heart-Healthy Eating", duration: "7 min", rating: "⭐⭐⭐⭐⭐" },
              ].map((video, idx) => (
                <Card key={idx} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold">{video.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{video.duration}</p>
                        <p className="text-xs text-yellow-600 mt-1">{video.rating}</p>
                      </div>
                      <Button size="sm">Watch Video</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PatientLayout>
  )
}
