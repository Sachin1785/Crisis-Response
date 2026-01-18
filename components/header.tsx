"use client"

import { Clock, AlertTriangle } from "lucide-react"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"

export default function Header() {
  const [time, setTime] = useState<string>("")
  const [criticalCount, setCriticalCount] = useState(3)

  useEffect(() => {
    setTime(new Date().toLocaleTimeString())
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">CrisisCommand</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-red-50 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span className="text-sm font-semibold text-red-700">{criticalCount} Critical</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="font-mono text-sm">{time}</span>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          {/* Status Bar */}
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-1.5" />
              Web: Online
            </Badge>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-1.5" />
              SMS: Active
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
              <span className="w-2 h-2 bg-blue-500 rounded-full inline-block mr-1.5" />
              Voice: 4
            </Badge>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 text-xs">
              <span className="w-2 h-2 bg-purple-500 rounded-full inline-block mr-1.5" />
              Mesh: 12
            </Badge>
          </div>
        </div>
      </div>
    </header>
  )
}
