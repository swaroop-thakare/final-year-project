"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AdminFinancial() {
  const outstanding = [
    { id: "1234", amount: "$450K", days: "45 days", status: "critical" },
    { id: "1256", amount: "$320K", days: "38 days", status: "critical" },
    { id: "1289", amount: "$280K", days: "32 days", status: "critical" },
    { id: "1301", amount: "$150K", days: "31 days", status: "critical" },
    { id: "1312", amount: "$200K", days: "35 days", status: "critical" },
  ]

  const revenue = [
    { dept: "ICU/Critical Care", amount: "$580K", percentage: 28 },
    { dept: "Cardiology", amount: "$520K", percentage: 24 },
    { dept: "Neurology", amount: "$480K", percentage: 23 },
    { dept: "General Medicine", amount: "$420K", percentage: 20 },
    { dept: "Other", amount: "$100K", percentage: 5 },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Financial Analytics & Billing</h1>

        {/* Revenue Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Month Total</p>
              <p className="text-3xl font-bold">$2.1M</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Yesterday</p>
              <p className="text-3xl font-bold">$82.3K</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="text-3xl font-bold">$87.5K</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Daily Average</p>
              <p className="text-3xl font-bold">$85.2K</p>
            </CardContent>
          </Card>
        </div>

        {/* Revenue by Department */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Department</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {revenue.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <p className="font-semibold text-sm">{item.dept}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.amount} ({item.percentage}%)
                  </p>
                </div>
                <div className="w-full bg-muted rounded h-2">
                  <div className="bg-primary h-2 rounded" style={{ width: `${item.percentage * 5}%` }}></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Outstanding Claims */}
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Outstanding Claims (HIGH PRIORITY)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Alert className="bg-destructive/10 border-destructive/30">
              <AlertDescription className="text-destructive">
                5 claims overdue by more than 30 days requiring immediate escalation
              </AlertDescription>
            </Alert>

            {outstanding.map((claim, idx) => (
              <div key={idx} className="border border-destructive/30 rounded-lg p-3 bg-destructive/5">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">Claim #{claim.id}</p>
                  <Badge variant="destructive">{claim.days}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Amount: {claim.amount}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Escalate
                  </Button>
                  <Button size="sm" variant="outline">
                    Appeal
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Compliance Status */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance & Audit Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-lg p-3">
                <p className="text-sm text-muted-foreground">HIPAA Compliance</p>
                <p className="text-2xl font-bold text-green-600">✓ Compliant</p>
              </div>
              <div className="border rounded-lg p-3">
                <p className="text-sm text-muted-foreground">Billing Audit</p>
                <p className="text-2xl font-bold text-green-600">✓ Clean</p>
              </div>
              <div className="border rounded-lg p-3">
                <p className="text-sm text-muted-foreground">Error Rate</p>
                <p className="text-2xl font-bold">0.8%</p>
                <p className="text-xs text-muted-foreground">Target: &lt;1%</p>
              </div>
              <div className="border rounded-lg p-3">
                <p className="text-sm text-muted-foreground">Processing Status</p>
                <p className="text-2xl font-bold text-green-600">✓ Normal</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
