"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const monthlyData = [
  { month: "Jan", patients: 2400 },
  { month: "Feb", patients: 1398 },
  { month: "Mar", patients: 3800 },
  { month: "Apr", patients: 3908 },
  { month: "May", patients: 4800 },
  { month: "Jun", patients: 3800 },
  { month: "Jul", patients: 4300 },
  { month: "Aug", patients: 2300 },
  { month: "Sep", patients: 3500 },
  { month: "Oct", patients: 4100 },
  { month: "Nov", patients: 3900 },
  { month: "Dec", patients: 4800 },
]

export default function PatientActivitiesChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Patient Activities</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">15 Mar 24 - 21 Mar 24</p>
          </div>
          <div className="flex gap-2">
            <button className="text-xs px-2 py-1 rounded hover:bg-muted text-muted-foreground">Week</button>
            <button className="text-xs px-2 py-1 rounded hover:bg-muted text-muted-foreground">Month</button>
            <button className="text-xs px-2 py-1 rounded hover:bg-muted text-muted-foreground">Year</button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" style={{ fontSize: "12px" }} />
            <YAxis stroke="var(--muted-foreground)" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--card)", border: `1px solid var(--border)`, borderRadius: "8px" }}
              formatter={(value) => value.toLocaleString()}
            />
            <Line
              type="monotone"
              dataKey="patients"
              stroke="var(--primary)"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPatients)"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
