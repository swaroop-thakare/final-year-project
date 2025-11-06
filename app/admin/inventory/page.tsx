"use client"

import AdminLayout from "@/components/layout/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Search, AlertTriangle, Package } from "lucide-react"

export default function AdminInventoryPage() {
  const inventoryItems = [
    {
      id: 1,
      name: "Surgical Masks (N95)",
      category: "PPE",
      quantity: 500,
      minQuantity: 100,
      unit: "boxes",
      status: "Available",
      lastOrdered: "Oct 15, 2024",
      supplier: "MedSupply Co.",
      cost: 45.99,
    },
    {
      id: 2,
      name: "Nitrile Gloves",
      category: "PPE",
      quantity: 50,
      minQuantity: 200,
      unit: "boxes",
      status: "Low",
      lastOrdered: "Oct 20, 2024",
      supplier: "MedSupply Co.",
      cost: 28.50,
    },
    {
      id: 3,
      name: "Hand Sanitizer (70% Alcohol)",
      category: "Sanitizer",
      quantity: 200,
      minQuantity: 100,
      unit: "liters",
      status: "Available",
      lastOrdered: "Nov 1, 2024",
      supplier: "HealthCare Supplies",
      cost: 12.75,
    },
    {
      id: 4,
      name: "Digital Thermometers",
      category: "Medical Equipment",
      quantity: 0,
      minQuantity: 50,
      unit: "units",
      status: "Out of Stock",
      lastOrdered: "Sep 10, 2024",
      supplier: "MedTech Inc.",
      cost: 35.00,
    },
    {
      id: 5,
      name: "Blood Pressure Monitors",
      category: "Medical Equipment",
      quantity: 25,
      minQuantity: 10,
      unit: "units",
      status: "Available",
      lastOrdered: "Oct 25, 2024",
      supplier: "MedTech Inc.",
      cost: 125.00,
    },
    {
      id: 6,
      name: "Sterile Bandages",
      category: "Medical Supplies",
      quantity: 1000,
      minQuantity: 500,
      unit: "boxes",
      status: "Available",
      lastOrdered: "Nov 5, 2024",
      supplier: "HealthCare Supplies",
      cost: 18.99,
    },
    {
      id: 7,
      name: "Syringes (10ml)",
      category: "Medical Supplies",
      quantity: 250,
      minQuantity: 150,
      unit: "boxes",
      status: "Available",
      lastOrdered: "Oct 28, 2024",
      supplier: "MedSupply Co.",
      cost: 22.50,
    },
    {
      id: 8,
      name: "IV Catheters",
      category: "Medical Supplies",
      quantity: 75,
      minQuantity: 100,
      unit: "boxes",
      status: "Low",
      lastOrdered: "Oct 18, 2024",
      supplier: "MedSupply Co.",
      cost: 45.00,
    },
    {
      id: 9,
      name: "Oxygen Masks",
      category: "Medical Equipment",
      quantity: 120,
      minQuantity: 50,
      unit: "units",
      status: "Available",
      lastOrdered: "Nov 2, 2024",
      supplier: "MedTech Inc.",
      cost: 8.50,
    },
    {
      id: 10,
      name: "Defibrillator Pads",
      category: "Medical Equipment",
      quantity: 30,
      minQuantity: 20,
      unit: "pairs",
      status: "Available",
      lastOrdered: "Oct 30, 2024",
      supplier: "MedTech Inc.",
      cost: 95.00,
    },
    {
      id: 11,
      name: "Gauze Pads (4x4)",
      category: "Medical Supplies",
      quantity: 800,
      minQuantity: 400,
      unit: "boxes",
      status: "Available",
      lastOrdered: "Nov 3, 2024",
      supplier: "HealthCare Supplies",
      cost: 15.99,
    },
    {
      id: 12,
      name: "Alcohol Wipes",
      category: "Sanitizer",
      quantity: 150,
      minQuantity: 200,
      unit: "boxes",
      status: "Low",
      lastOrdered: "Oct 22, 2024",
      supplier: "HealthCare Supplies",
      cost: 9.99,
    },
    {
      id: 13,
      name: "Stethoscopes",
      category: "Medical Equipment",
      quantity: 45,
      minQuantity: 30,
      unit: "units",
      status: "Available",
      lastOrdered: "Oct 12, 2024",
      supplier: "MedTech Inc.",
      cost: 85.00,
    },
    {
      id: 14,
      name: "Pulse Oximeters",
      category: "Medical Equipment",
      quantity: 35,
      minQuantity: 25,
      unit: "units",
      status: "Available",
      lastOrdered: "Nov 1, 2024",
      supplier: "MedTech Inc.",
      cost: 65.00,
    },
    {
      id: 15,
      name: "Surgical Gowns",
      category: "PPE",
      quantity: 300,
      minQuantity: 150,
      unit: "units",
      status: "Available",
      lastOrdered: "Oct 25, 2024",
      supplier: "MedSupply Co.",
      cost: 12.50,
    },
    {
      id: 16,
      name: "Face Shields",
      category: "PPE",
      quantity: 200,
      minQuantity: 100,
      unit: "units",
      status: "Available",
      lastOrdered: "Oct 20, 2024",
      supplier: "MedSupply Co.",
      cost: 5.99,
    },
    {
      id: 17,
      name: "IV Bags (500ml)",
      category: "Medical Supplies",
      quantity: 400,
      minQuantity: 250,
      unit: "units",
      status: "Available",
      lastOrdered: "Nov 4, 2024",
      supplier: "HealthCare Supplies",
      cost: 3.50,
    },
    {
      id: 18,
      name: "ECG Electrodes",
      category: "Medical Supplies",
      quantity: 60,
      minQuantity: 80,
      unit: "boxes",
      status: "Low",
      lastOrdered: "Oct 15, 2024",
      supplier: "MedSupply Co.",
      cost: 32.00,
    },
    {
      id: 19,
      name: "Nebulizer Masks",
      category: "Medical Equipment",
      quantity: 90,
      minQuantity: 50,
      unit: "units",
      status: "Available",
      lastOrdered: "Oct 28, 2024",
      supplier: "MedTech Inc.",
      cost: 18.00,
    },
    {
      id: 20,
      name: "Disposable Scalpels",
      category: "Medical Supplies",
      quantity: 500,
      minQuantity: 300,
      unit: "boxes",
      status: "Available",
      lastOrdered: "Nov 6, 2024",
      supplier: "MedSupply Co.",
      cost: 55.00,
    },
  ]

  const lowStockItems = inventoryItems.filter((item) => item.status !== "Available")
  const totalItems = inventoryItems.length
  const availableItems = inventoryItems.filter((item) => item.status === "Available").length

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Management</h1>
            <p className="text-muted-foreground mt-1">Track and manage hospital supplies and equipment</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
            <Plus className="w-4 h-4" />
            Add Item
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Package className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl">📦</span>
              </div>
              <p className="text-3xl font-bold">{totalItems}</p>
              <p className="text-sm text-muted-foreground">Total Items</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{availableItems}</p>
              <p className="text-sm text-muted-foreground">In Stock</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">⚠️</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{lowStockItems.length}</p>
              <p className="text-sm text-muted-foreground">Low Stock</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">❌</span>
              </div>
              <p className="text-3xl font-bold text-red-600">
                {inventoryItems.filter((item) => item.status === "Out of Stock").length}
              </p>
              <p className="text-sm text-muted-foreground">Out of Stock</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        {lowStockItems.length > 0 && (
          <Alert className="bg-orange-50 border-orange-200">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              {lowStockItems.length} item(s) need immediate attention. Please reorder soon.
            </AlertDescription>
          </Alert>
        )}

        {/* Inventory Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Inventory Items</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search items..." className="pl-10 w-64" />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Item</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Qty in Stock</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Min Qty</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Supplier</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryItems.map((item) => (
                    <tr key={item.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{item.category}</td>
                      <td className="py-3 px-4">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-3 px-4">{item.minQuantity}</td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            item.status === "Available"
                              ? "default"
                              : item.status === "Low"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {item.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{item.supplier}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            Edit
                          </Button>
                          {item.status !== "Available" && (
                            <Button size="sm" variant="outline">
                              Reorder
                            </Button>
                          )}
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

