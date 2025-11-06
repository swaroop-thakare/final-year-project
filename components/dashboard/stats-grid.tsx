import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, FileText, AlertCircle, TrendingUp, TrendingDown } from "lucide-react"

const stats = [
  {
    icon: Users,
    label: "Total Patients",
    value: "2,543",
    change: "+12.4%",
    positive: true,
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Calendar,
    label: "Appointments",
    value: "128",
    change: "-1.5%",
    positive: false,
    color: "bg-red-100 text-red-600",
  },
  {
    icon: FileText,
    label: "Pending Records",
    value: "18",
    change: "-3%",
    positive: true,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: AlertCircle,
    label: "Bedrooms Available",
    value: "315",
    change: "+21.6%",
    positive: true,
    color: "bg-green-100 text-green-600",
  },
]

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="border-border bg-card hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1 mt-2">
                {stat.positive ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <p className={`text-xs font-semibold ${stat.positive ? "text-green-600" : "text-red-600"}`}>
                  {stat.change}
                </p>
                <span className="text-xs text-muted-foreground">from yesterday</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
