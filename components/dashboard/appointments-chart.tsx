import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { day: "Mon", appointments: 24 },
  { day: "Tue", appointments: 19 },
  { day: "Wed", appointments: 28 },
  { day: "Thu", appointments: 22 },
  { day: "Fri", appointments: 32 },
  { day: "Sat", appointments: 15 },
]

export default function AppointmentsChart() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Weekly Appointments</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: `1px solid var(--border)` }} />
            <Bar dataKey="appointments" fill="var(--primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
