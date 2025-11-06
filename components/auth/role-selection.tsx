"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"
import { Stethoscope, Heart, Users, Building2, CheckCircle2 } from "lucide-react"

interface RoleSelectionProps {
  userName: string
}

const roles = [
  {
    id: "doctor",
    name: "Doctor",
    icon: Stethoscope,
    description: "AI-assisted diagnosis",
    features: ["AI-assisted diagnosis", "Patient case management", "Imaging & lab review", "Treatment planning"],
    route: "/doctor/dashboard",
  },
  {
    id: "nurse",
    name: "Nurse",
    icon: Heart,
    description: "Real-time vitals monitoring",
    features: [
      "Real-time vitals monitoring",
      "Patient care coordination",
      "Medication administration",
      "Patient intake management",
    ],
    route: "/nurse/dashboard",
  },
  {
    id: "patient",
    name: "Patient",
    icon: Users,
    description: "Health tracking & reminders",
    features: [
      "Health tracking & reminders",
      "Appointment management",
      "Medical records access",
      "Health education resources",
    ],
    route: "/patient/dashboard",
  },
  {
    id: "admin",
    name: "Administrator",
    icon: Building2,
    description: "Hospital operations management",
    features: [
      "Hospital operations management",
      "Staff & resource scheduling",
      "Financial & compliance tracking",
      "Analytics & reporting",
    ],
    route: "/admin/dashboard",
  },
]

export default function RoleSelection({ userName }: RoleSelectionProps) {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleContinue = async () => {
    if (selectedRole) {
      setIsLoading(true)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300))
      const role = roles.find((r) => r.id === selectedRole)
      if (role) {
        router.push(role.route)
      }
    }
  }

  return (
    <Card className="border-border shadow-lg">
      <CardHeader className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-2xl">⚕️</span>
          </div>
        </div>
        <div>
          <CardTitle className="text-2xl">Select Your Role</CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Welcome, {userName}! Please select your primary role to continue.
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <RadioGroup value={selectedRole} onValueChange={setSelectedRole}>
          <div className="space-y-3">
            {roles.map((role) => {
              const Icon = role.icon
              return (
                <div key={role.id} className="relative">
                  <div
                    className="flex items-start gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-all"
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <RadioGroupItem value={role.id} id={role.id} className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-primary" />
                        <label htmlFor={role.id} className="font-semibold cursor-pointer">
                          {role.name}
                        </label>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                      <ul className="mt-2 space-y-1">
                        {role.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </RadioGroup>

        <Button
          className="w-full mt-6 bg-primary hover:bg-primary/90"
          size="lg"
          disabled={!selectedRole || isLoading}
          onClick={handleContinue}
        >
          {isLoading ? "Loading..." : "Continue as Selected Role"}
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-4">
          <a href="#" className="text-primary hover:underline">
            Manage Roles
          </a>{" "}
          if you have multi-role access
        </p>
      </CardContent>
    </Card>
  )
}
