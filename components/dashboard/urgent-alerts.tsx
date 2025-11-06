import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, TrendingUp, Activity } from "lucide-react"

const alerts = [
  { id: 1, icon: AlertCircle, title: "Critical Alert", description: "Patient #2234 - High BP", severity: "critical" },
  { id: 2, icon: TrendingUp, title: "High Admission", description: "ER receives 15 patients", severity: "warning" },
  { id: 3, icon: Activity, title: "Bed Occupancy", description: "ICU at 92% capacity", severity: "warning" },
]

export default function UrgentAlerts() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-base">Urgent Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon
          const bgColor = alert.severity === "critical" ? "bg-destructive/10" : "bg-yellow-500/10"
          const textColor = alert.severity === "critical" ? "text-destructive" : "text-yellow-600"
          return (
            <div key={alert.id} className={`p-3 rounded-lg ${bgColor} border border-border/50`}>
              <div className="flex items-start gap-3">
                <Icon className={`${textColor} flex-shrink-0 mt-0.5`} size={18} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{alert.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{alert.description}</p>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
