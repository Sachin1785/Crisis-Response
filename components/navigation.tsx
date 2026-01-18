"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Activity, MapPin, Users, BarChart3, AlertCircle, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Dashboard", icon: Activity },
    { href: "/map", label: "Live Map", icon: MapPin },
    { href: "/incidents", label: "Incidents", icon: AlertCircle },
    { href: "/resources", label: "Resources", icon: Users },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
  ]

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold">CrisisCommand</h1>
        <p className="text-xs text-slate-400 mt-1">Emergency Response Hub</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive ? "bg-red-600 text-white" : "text-slate-300 hover:bg-slate-800",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-300 hover:bg-slate-800 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}
