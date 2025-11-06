"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Eye, FileIcon, Trash2 } from "lucide-react"
import { useState } from "react"

interface MedicalRecord {
  id: number
  patient: string
  type: string
  date: string
  doctor: string
  status: string
}

export default function RecordsList() {
  const [records, setRecords] = useState<MedicalRecord[]>([
    { id: 1, patient: "John Smith", type: "Lab Results", date: "2024-11-04", doctor: "Dr. Chen", status: "Complete" },
    {
      id: 2,
      patient: "Sarah Wilson",
      type: "X-Ray Report",
      date: "2024-11-03",
      doctor: "Dr. Park",
      status: "Complete",
    },
    {
      id: 3,
      patient: "Mike Johnson",
      type: "Prescription",
      date: "2024-11-02",
      doctor: "Dr. Hassan",
      status: "Pending Review",
    },
    {
      id: 4,
      patient: "Emma Brown",
      type: "Pathology Report",
      date: "2024-11-01",
      doctor: "Dr. Green",
      status: "Complete",
    },
    { id: 5, patient: "Robert Davis", type: "ECG Report", date: "2024-10-31", doctor: "Dr. Chen", status: "Complete" },
  ])

  const handleDelete = (id: number) => {
    setRecords(records.filter((r) => r.id !== id))
  }

  const handleToggleStatus = (id: number) => {
    setRecords(
      records.map((r) =>
        r.id === id
          ? {
              ...r,
              status: r.status === "Complete" ? "Pending Review" : "Complete",
            }
          : r,
      ),
    )
  }

  return (
    <Card className="border-border">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Patient</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Record Type</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Doctor</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">{record.patient}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FileIcon size={16} className="text-primary" />
                      {record.type}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{record.date}</td>
                  <td className="py-3 px-4">{record.doctor}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleToggleStatus(record.id)}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium cursor-pointer ${
                        record.status === "Complete" ? "bg-primary/20 text-primary" : "bg-yellow-500/20 text-yellow-600"
                      }`}
                    >
                      {record.status}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" title="View">
                        <Eye size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" title="Download">
                        <Download size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        title="Delete"
                        onClick={() => handleDelete(record.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
