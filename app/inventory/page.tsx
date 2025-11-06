"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Eye, Edit, Trash2, Plus } from "lucide-react"

interface InventoryItem {
  id: number
  name: string
  category: string
  quantity: number
  minQuantity: number
  unit: string
  status: "Available" | "Low" | "Out of Stock"
}

const initialItems: InventoryItem[] = [
  {
    id: 1,
    name: "Surgical Masks",
    category: "PPE",
    quantity: 500,
    minQuantity: 100,
    unit: "boxes",
    status: "Available",
  },
  { id: 2, name: "Gloves", category: "PPE", quantity: 50, minQuantity: 200, unit: "boxes", status: "Low" },
  {
    id: 3,
    name: "Hand Sanitizer",
    category: "Sanitizer",
    quantity: 200,
    minQuantity: 100,
    unit: "liters",
    status: "Available",
  },
  {
    id: 4,
    name: "Thermometers",
    category: "Medical Equipment",
    quantity: 0,
    minQuantity: 50,
    unit: "units",
    status: "Out of Stock",
  },
  {
    id: 5,
    name: "Blood Pressure Monitors",
    category: "Medical Equipment",
    quantity: 25,
    minQuantity: 10,
    unit: "units",
    status: "Available",
  },
  {
    id: 6,
    name: "Bandages",
    category: "Medical Supplies",
    quantity: 1000,
    minQuantity: 500,
    unit: "boxes",
    status: "Available",
  },
]

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>(initialItems)

  const handleDelete = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory</h1>
            <p className="text-muted-foreground">Manage hospital medical supplies and equipment</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary">
                <Plus size={16} className="mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Item</DialogTitle>
                <DialogDescription>Add a new item to the inventory</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Item Name" />
                <Input placeholder="Category" />
                <Input placeholder="Quantity" type="number" />
                <Button className="w-full bg-primary">Add Item</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Item</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Qty in Stock</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Qty in Reorder</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{item.category}</td>
                      <td className="py-3 px-4">{item.quantity}</td>
                      <td className="py-3 px-4">{item.minQuantity}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            item.status === "Available"
                              ? "bg-emerald-100 text-emerald-700"
                              : item.status === "Low"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye size={16} />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)}>
                            <Trash2 size={16} className="text-destructive" />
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
    </DashboardLayout>
  )
}
