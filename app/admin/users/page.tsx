"use client"

import { useState } from "react"
import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Plus, Users, Shield, UserCog, Mail, Phone } from "lucide-react"

export default function AdminUsersPage() {
  const [newUserOpen, setNewUserOpen] = useState(false)

  const users = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@hospital.com",
      role: "Doctor",
      department: "Cardiology",
      status: "Active",
      lastLogin: "Today 9:30 AM",
    },
    {
      id: 2,
      name: "Nurse Lisa Chen",
      email: "lisa.chen@hospital.com",
      role: "Nurse",
      department: "ICU",
      status: "Active",
      lastLogin: "Today 8:15 AM",
    },
    {
      id: 3,
      name: "John Smith",
      email: "john.smith@hospital.com",
      role: "Admin",
      department: "Administration",
      status: "Active",
      lastLogin: "Yesterday 5:00 PM",
    },
    {
      id: 4,
      name: "Dr. Michael Ahmed",
      email: "michael.ahmed@hospital.com",
      role: "Doctor",
      department: "Neurology",
      status: "Inactive",
      lastLogin: "Oct 28, 2024",
    },
    {
      id: 5,
      name: "Nurse David Brown",
      email: "david.brown@hospital.com",
      role: "Nurse",
      department: "General Ward",
      status: "Active",
      lastLogin: "Today 7:00 AM",
    },
  ]

  const roleStats = [
    { role: "Doctors", count: 54, icon: "⚕️" },
    { role: "Nurses", count: 102, icon: "💉" },
    { role: "Admins", count: 12, icon: "👨‍💼" },
    { role: "Total Users", count: 168, icon: "👥" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground mt-1">Manage hospital staff and user accounts</p>
          </div>
          <Dialog open={newUserOpen} onOpenChange={setNewUserOpen}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                <Plus className="w-4 h-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account for hospital staff</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Full Name" />
                <Input type="email" placeholder="Email Address" />
                <Input placeholder="Role" />
                <Input placeholder="Department" />
                <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white" onClick={() => setNewUserOpen(false)}>
                  Create User
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {roleStats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <p className="text-3xl font-bold">{stat.count}</p>
                <p className="text-sm text-muted-foreground">{stat.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Users</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search users..." className="pl-10 w-64" />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Role</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Department</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Last Login</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium">{user.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{user.role}</Badge>
                      </td>
                      <td className="py-3 px-4">{user.department}</td>
                      <td className="py-3 px-4">
                        <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{user.lastLogin}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            Edit
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Shield className="w-3 h-3" />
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
      </div>
    </AdminLayout>
  )
}

