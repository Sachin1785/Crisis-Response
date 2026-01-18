"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const allocationData = [
  { incident: "INC-001", allocated: 2, available: 3, utilization: 40 },
  { incident: "INC-002", allocated: 1, available: 4, utilization: 20 },
  { incident: "INC-003", allocated: 3, available: 2, utilization: 60 },
]

export default function ResourceAllocationChart() {
  const totalAllocated = allocationData.reduce((sum, d) => sum + d.allocated, 0)
  const totalAvailable = allocationData.reduce((sum, d) => sum + d.available, 0)

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Resource Allocation Overview</span>
          <div className="flex gap-3">
            <Badge variant="outline" className="bg-blue-50">
              Allocated: {totalAllocated}
            </Badge>
            <Badge variant="outline" className="bg-green-50">
              Available: {totalAvailable}
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={allocationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="incident" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="allocated" fill="#dc2626" name="Allocated" />
            <Bar dataKey="available" fill="#22c55e" name="Available" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 space-y-2 text-sm">
          {allocationData.map((data) => (
            <div key={data.incident} className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="font-semibold">{data.incident}</span>
              <div className="flex items-center gap-2">
                <div className="w-full bg-gray-200 rounded-full h-2 w-24">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: `${data.utilization}%` }} />
                </div>
                <span className="font-semibold text-xs">{data.utilization}%</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
