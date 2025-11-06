import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const patients = [
  { id: 1, name: "John Smith", condition: "High Blood Pressure", admission: "2 days ago", status: "Stable" },
  { id: 2, name: "Sarah Wilson", condition: "Diabetes Type 2", admission: "5 days ago", status: "Improving" },
  { id: 3, name: "Mike Johnson", condition: "Post-Surgery Recovery", admission: "1 day ago", status: "Critical" },
  { id: 4, name: "Emma Brown", condition: "Regular Checkup", admission: "3 days ago", status: "Stable" },
]

export default function RecentPatients() {
  return (
    <Card className="border-border">
      <CardHeader className="flex items-center justify-between flex-row">
        <CardTitle>Recent Patients</CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left py-2 px-4 font-medium text-muted-foreground">Condition</th>
                <th className="text-left py-2 px-4 font-medium text-muted-foreground">Admission</th>
                <th className="text-left py-2 px-4 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4">{patient.name}</td>
                  <td className="py-3 px-4">{patient.condition}</td>
                  <td className="py-3 px-4 text-muted-foreground">{patient.admission}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        patient.status === "Critical"
                          ? "bg-destructive/20 text-destructive"
                          : patient.status === "Improving"
                            ? "bg-accent/20 text-accent"
                            : "bg-primary/20 text-primary"
                      }`}
                    >
                      {patient.status}
                    </span>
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
