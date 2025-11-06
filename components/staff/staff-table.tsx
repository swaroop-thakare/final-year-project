"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Eye, Mail } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface StaffMember {
  id: string
  name: string
  role: string
  department: string
  email: string
  status: string
}

export default function StaffTable() {
  const [staff, setStaff] = useState<StaffMember[]>([
    {
      id: "S001",
      name: "Dr. Michael Chen",
      role: "Cardiologist",
      department: "Cardiology",
      email: "m.chen@hospital.com",
      status: "Active",
    },
    {
      id: "S002",
      name: "Dr. Lisa Park",
      role: "Surgeon",
      department: "Surgery",
      email: "l.park@hospital.com",
      status: "Active",
    },
    {
      id: "S003",
      name: "Sarah Johnson",
      role: "Nurse",
      department: "ICU",
      email: "s.johnson@hospital.com",
      status: "Active",
    },
    {
      id: "S004",
      name: "Dr. Ahmed Hassan",
      role: "Neurologist",
      department: "Neurology",
      email: "a.hassan@hospital.com",
      status: "On Leave",
    },
    {
      id: "S005",
      name: "Emma Davis",
      role: "Lab Technician",
      department: "Laboratory",
      email: "e.davis@hospital.com",
      status: "Active",
    },
  ])

  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null)
  const [formData, setFormData] = useState<Partial<StaffMember>>({})

  const handleDelete = (id: string) => {
    setStaff(staff.filter((s) => s.id !== id))
    setDeleteId(null)
  }

  const handleEdit = (member: StaffMember) => {
    setEditingStaff(member)
    setFormData(member)
  }

  const handleSave = () => {
    if (editingStaff && formData.name) {
      setStaff(staff.map((s) => (s.id === editingStaff.id ? { ...s, ...formData } : s)))
      setEditingStaff(null)
      setFormData({})
    }
  }

  const handleToggleStatus = (id: string) => {
    setStaff(staff.map((s) => (s.id === id ? { ...s, status: s.status === "Active" ? "On Leave" : "Active" } : s)))
  }

  return (
    <>
      <Card className="border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Department</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-medium">{member.id}</td>
                    <td className="py-3 px-4">{member.name}</td>
                    <td className="py-3 px-4">{member.role}</td>
                    <td className="py-3 px-4 text-muted-foreground">{member.department}</td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">{member.email}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleStatus(member.id)}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium cursor-pointer ${
                          member.status === "Active" ? "bg-primary/20 text-primary" : "bg-yellow-500/20 text-yellow-600"
                        }`}
                      >
                        {member.status}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" title="View">
                          <Eye size={16} />
                        </Button>
                        <Button variant="ghost" size="sm" title="Email">
                          <Mail size={16} />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" title="Edit" onClick={() => handleEdit(member)}>
                              <Edit size={16} />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Edit Staff Member</DialogTitle>
                              <DialogDescription>Update staff information</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <Input
                                value={formData.name || ""}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Name"
                              />
                              <Input
                                value={formData.role || ""}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                placeholder="Role"
                              />
                              <Input
                                value={formData.email || ""}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="Email"
                              />
                              <Button onClick={handleSave} className="w-full bg-primary">
                                Save Changes
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <AlertDialog>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            title="Delete"
                            onClick={() => setDeleteId(member.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                          {deleteId === member.id && (
                            <AlertDialogContent>
                              <AlertDialogTitle>Delete Staff Member</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete {member.name}? This action cannot be undone.
                              </AlertDialogDescription>
                              <div className="flex gap-3 justify-end">
                                <AlertDialogCancel onClick={() => setDeleteId(null)}>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(member.id)}
                                  className="bg-destructive hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </div>
                            </AlertDialogContent>
                          )}
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
