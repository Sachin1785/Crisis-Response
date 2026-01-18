"use client"

import { AlertCircle, AlertTriangle, Users, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const kpiData = [
  {
    title: "Total Active Incidents",
    value: "24",
    icon: AlertCircle,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "Critical/High Severity",
    value: "8",
    icon: AlertTriangle,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    title: "Available Volunteers",
    value: "156",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Resource Utilization %",
    value: "68%",
    icon: Zap,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
]

export default function KPICards() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.title}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">{kpi.title}</CardTitle>
              <div className={`${kpi.bgColor} p-2 rounded-lg`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
