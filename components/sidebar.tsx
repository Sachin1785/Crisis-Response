"use client"

import { MapPin, AlertCircle, Package, Users, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  { icon: MapPin, label: "Map", active: false },
  { icon: AlertCircle, label: "Incidents", active: true },
  { icon: Package, label: "Resources", active: false },
  { icon: Users, label: "Volunteers", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
              item.active ? "bg-red-50 text-red-700 font-medium" : "text-gray-700 hover:bg-gray-50",
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
