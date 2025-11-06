import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Heart, Brain, Bone, Eye, Bluetooth as Tooth } from "lucide-react"

const specialties = [
  {
    id: 1,
    name: "Cardiology",
    icon: Heart,
    description: "Heart and cardiovascular disease",
    doctors: 24,
    color: "bg-red-100 text-red-600",
  },
  {
    id: 2,
    name: "Neurology",
    icon: Brain,
    description: "Nervous system disorders",
    doctors: 18,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 3,
    name: "Orthopedics",
    icon: Bone,
    description: "Bones and joints",
    doctors: 22,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 4,
    name: "Ophthalmology",
    icon: Eye,
    description: "Eye care and vision",
    doctors: 15,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 5,
    name: "Dentistry",
    icon: Tooth,
    description: "Dental and oral health",
    doctors: 12,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 6,
    name: "General Medicine",
    icon: Stethoscope,
    description: "General medical care",
    doctors: 35,
    color: "bg-indigo-100 text-indigo-600",
  },
]

export default function SpecialtiesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Medical Specialties</h1>
          <p className="text-muted-foreground">Browse our available medical departments and specialists</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty) => {
            const Icon = specialty.icon
            return (
              <Card key={specialty.id} className="border-border hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-lg ${specialty.color} flex items-center justify-center`}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{specialty.name}</h3>
                      <p className="text-sm text-muted-foreground">{specialty.description}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-sm font-medium">{specialty.doctors} Doctors</span>
                      <Button variant="ghost" size="sm" className="text-primary">
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
