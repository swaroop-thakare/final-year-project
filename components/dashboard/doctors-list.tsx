"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const doctors = [
  {
    id: 1,
    name: "Dr. Corey Harris",
    specialty: "Physiotherapy",
    initials: "CH",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Dr. Barbara Shannon",
    specialty: "Rabies",
    initials: "BS",
    color: "bg-purple-500",
  },
  {
    id: 3,
    name: "Dr. Travis Bennett",
    specialty: "Anthrax",
    initials: "TB",
    color: "bg-green-500",
  },
  {
    id: 4,
    name: "Dr. Bradley Murray",
    specialty: "Hepatitis",
    initials: "BM",
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Dr. Elizabeth Smith",
    specialty: "Anthrax",
    initials: "ES",
    color: "bg-red-500",
  },
]

export default function DoctorsList() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">Doctors List</CardTitle>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-muted rounded">
            <ChevronDown size={16} />
          </button>
          <button className="p-1 hover:bg-muted rounded">
            <ChevronUp size={16} />
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="flex items-center gap-3 hover:bg-muted/50 p-2 rounded transition-colors cursor-pointer"
          >
            <Avatar className={`${doctor.color} text-white`}>
              <AvatarFallback className="bg-inherit text-inherit font-semibold">{doctor.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{doctor.name}</p>
              <p className="text-xs text-muted-foreground">{doctor.specialty}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
