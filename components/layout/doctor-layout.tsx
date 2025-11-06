"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, LogOut, Bell, Settings, MoreVertical, Stethoscope, LayoutDashboard, AlertTriangle, Hospital, Users, Calendar, MessageSquare, TrendingUp, GraduationCap } from "lucide-react"
import { usePathname } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"

interface DoctorLayoutProps {
  children: React.ReactNode
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, route: "/doctor/dashboard" },
  { name: "Cases & Alerts", icon: AlertTriangle, route: "/doctor/cases" },
  { name: "Hospital Cases", icon: Hospital, route: "/doctor/hospital-cases" },
  { name: "Patients", icon: Users, route: "/doctor/patients" },
  { name: "Appointments", icon: Calendar, route: "/doctor/appointments" },
  { name: "Messaging", icon: MessageSquare, route: "/doctor/messaging" },
  { name: "Reports & Analytics", icon: TrendingUp, route: "/doctor/reports" },
  { name: "Learning Center", icon: GraduationCap, route: "/doctor/learning" },
]

export default function DoctorLayout({ children }: DoctorLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - WellNest Style */}
      <aside className="hidden md:flex w-64 flex-col bg-gray-50 border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">+</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 text-base">WellNest</h1>
              <p className="text-xs text-gray-500">Doctor Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuItems.map((item, idx) => {
            const isActive = pathname === item.route || pathname.startsWith(item.route + "/")
            const Icon = item.icon
            return (
              <button
                key={idx}
                onClick={() => router.push(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-teal-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-3 border-t border-gray-200 space-y-2">
          {/* Upgrade Card - WellNest Style */}
          <Card className="bg-blue-900 text-white border-0 mb-2">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="w-4 h-4" />
                <p className="text-xs font-semibold">Unlock New Features</p>
              </div>
              <p className="text-xs text-blue-100 mb-3">
                Maximize Your Hospital Management Efficiency
              </p>
              <Button size="sm" variant="secondary" className="w-full text-xs h-7 bg-white text-blue-900 hover:bg-gray-100">
                What's New? Upgrade
              </Button>
            </CardContent>
          </Card>
          <Button
            variant="outline"
            className="w-full justify-start text-gray-700 border-gray-200 bg-transparent hover:bg-gray-100"
            onClick={() => router.push("/settings")}
          >
            <Settings className="w-4 h-4" /> Settings
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start text-gray-700 border-gray-200 bg-transparent hover:bg-gray-100"
            onClick={() => {
              router.push("/login")
            }}
          >
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header - WellNest Style */}
        <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-60 p-0">
                <nav className="p-3 space-y-1">
                  {menuItems.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          router.push(item.route)
                          setOpen(false)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.name}</span>
                      </button>
                    )
                  })}
                </nav>
              </SheetContent>
            </Sheet>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">+</span>
              </div>
              <span className="font-semibold text-gray-900">WellNest</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <Settings className="w-5 h-5 text-gray-600" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100 relative">
              <Bell className="w-5 h-5 text-gray-600" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 hover:bg-gray-50 px-2">
                  <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    DR
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-900">Dr. Sarah Johnson</span>
                  <MoreVertical className="w-4 h-4 text-gray-600 hidden sm:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push("/login")}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content - WellNest Style */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
