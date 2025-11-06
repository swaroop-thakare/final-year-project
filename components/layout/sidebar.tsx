"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Users,
  Calendar,
  FileText,
  UserCog,
  Settings,
  ShoppingCart,
  Pill,
  DollarSign,
  MessageSquare,
  CheckCircle2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/appointments", icon: CheckCircle2, label: "Appointments" },
  { href: "/patients", icon: Users, label: "Patients" },
  { href: "/staff", icon: UserCog, label: "Doctors" },
  { href: "/departments", icon: Pill, label: "Departments" },
  { href: "/appointments", icon: Calendar, label: "Doctors' Schedule" },
  { href: "/payments", icon: DollarSign, label: "Payments" },
  { href: "/inventory", icon: ShoppingCart, label: "Inventory" },
  { href: "/medical-records", icon: FileText, label: "Messages" },
]

export default function Sidebar({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  const pathname = usePathname()

  return (
    <div
      className={`${isOpen ? "w-64" : "w-20"} bg-gray-50 border-r border-gray-200 transition-all duration-300 flex flex-col`}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {isOpen && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">+</span>
            </div>
            <div>
              <span className="font-bold text-gray-900 text-base">WellNest</span>
            </div>
          </div>
        )}
        {!isOpen && (
          <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white text-lg font-bold">+</span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href)
          const Icon = item.icon
          const isMessages = item.label === "Messages"

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative ${
                isActive
                  ? "bg-teal-50 text-blue-900 shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              title={!isOpen ? item.label : undefined}
            >
              <Icon size={20} className="flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              {isMessages && isOpen && (
                <Badge className="ml-auto bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center p-0">
                  7
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
