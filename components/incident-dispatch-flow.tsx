"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface DispatchFlow {
  incident: string
  severity: string
  dispatchedUnits: number
  enRoute: number
  onScene: number
  responseTime: string
  eta: string
}

const dispatchFlows: DispatchFlow[] = [
  {
    incident: "INC-001",
    severity: "Critical",
    dispatchedUnits: 3,
    enRoute: 2,
    onScene: 0,
    responseTime: "2m 45s",
    eta: "3 min",
  },
  {
    incident: "INC-003",
    severity: "Critical",
    dispatchedUnits: 5,
    enRoute: 0,
    onScene: 3,
    responseTime: "1m 30s",
    eta: "On Scene",
  },
  {
    incident: "INC-002",
    severity: "High",
    dispatchedUnits: 2,
    enRoute: 1,
    onScene: 0,
    responseTime: "4m 12s",
    eta: "5 min",
  },
]

export default function IncidentDispatchFlow() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          Active Dispatch Operations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {dispatchFlows.map((flow) => (
          <div
            key={flow.incident}
            className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg">{flow.incident}</span>
                  <Badge className={flow.severity === "Critical" ? "bg-red-600" : "bg-orange-600"}>
                    {flow.severity}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">Response Time: {flow.responseTime}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">ETA</p>
                <p className="text-lg font-bold">{flow.eta}</p>
              </div>
            </div>

            {/* Dispatch Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>DISPATCH PROGRESS</span>
                <span className="font-semibold">
                  {flow.onScene + flow.enRoute}/{flow.dispatchedUnits} units deployed
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 flex overflow-hidden">
                <div
                  className="bg-orange-500 transition-all"
                  style={{ width: `${(flow.enRoute / flow.dispatchedUnits) * 100}%` }}
                />
                <div
                  className="bg-green-500 transition-all"
                  style={{ width: `${(flow.onScene / flow.dispatchedUnits) * 100}%` }}
                />
                <div
                  className="bg-gray-300 flex-1"
                  style={{
                    width: `${((flow.dispatchedUnits - flow.enRoute - flow.onScene) / flow.dispatchedUnits) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Unit Breakdown */}
            <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100 text-xs">
              <div className="flex items-center gap-1 text-orange-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full" />
                <span>{flow.enRoute} En Route</span>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>{flow.onScene} On Scene</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <div className="w-2 h-2 bg-gray-300 rounded-full" />
                <span>{flow.dispatchedUnits - flow.enRoute - flow.onScene} Pending</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
