"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, TrendingUp } from "lucide-react"

interface Payment {
  id: string
  patient: string
  amount: number
  description: string
  date: string
  status: "Paid" | "Pending" | "Failed"
  method: string
}

const payments: Payment[] = [
  {
    id: "INV-0001",
    patient: "John Doe",
    amount: 1000,
    description: "Routine Check-up",
    date: "1 Aug 2024",
    status: "Paid",
    method: "Card",
  },
  {
    id: "INV-0002",
    patient: "Mary Johnson",
    amount: 5000,
    description: "Blood Surgery",
    date: "2 Aug 2024",
    status: "Pending",
    method: "Bank Transfer",
  },
  {
    id: "INV-0003",
    patient: "Robert Green",
    amount: 750,
    description: "Dental Work",
    date: "3 Aug 2024",
    status: "Paid",
    method: "Card",
  },
  {
    id: "INV-0004",
    patient: "Sarah White",
    amount: 500,
    description: "Eye Treatment",
    date: "4 Aug 2024",
    status: "Pending",
    method: "Insurance",
  },
  {
    id: "INV-0005",
    patient: "James Brown",
    amount: 2000,
    description: "Emergency Care",
    date: "5 Aug 2024",
    status: "Paid",
    method: "Card",
  },
]

export default function PaymentsPage() {
  const [paymentList] = useState<Payment[]>(payments)

  const totalRevenue = paymentList.filter((p) => p.status === "Paid").reduce((acc, p) => acc + p.amount, 0)
  const pendingAmount = paymentList.filter((p) => p.status === "Pending").reduce((acc, p) => acc + p.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Payments</h1>
          <p className="text-muted-foreground">Track and manage patient payments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Total Revenue</CardTitle>
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-xs text-green-600 font-semibold">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Pending Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">${pendingAmount.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {paymentList.filter((p) => p.status === "Pending").length} invoices pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Total Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{paymentList.length}</p>
              <p className="text-xs text-muted-foreground mt-2">From {new Date().toLocaleDateString()}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Invoice ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Patient</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Description</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentList.map((payment) => (
                    <tr key={payment.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium text-primary">{payment.id}</td>
                      <td className="py-3 px-4">{payment.patient}</td>
                      <td className="py-3 px-4 text-muted-foreground">{payment.description}</td>
                      <td className="py-3 px-4 font-semibold">${payment.amount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-muted-foreground">{payment.date}</td>
                      <td className="py-3 px-4">
                        <Badge
                          className={`${
                            payment.status === "Paid"
                              ? "bg-emerald-100 text-emerald-700"
                              : payment.status === "Pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {payment.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
