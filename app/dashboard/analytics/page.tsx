"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Header from "@/components/header"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const incidentTrendData = [
  { hour: "10:00", incidents: 2, resolved: 1 },
  { hour: "11:00", incidents: 3, resolved: 2 },
  { hour: "12:00", incidents: 5, resolved: 3 },
  { hour: "13:00", incidents: 4, resolved: 4 },
  { hour: "14:00", incidents: 6, resolved: 2 },
]

const incidentTypeData = [
  { name: "Medical", value: 35, color: "#dc2626" },
  { name: "Fire", value: 25, color: "#ea580c" },
  { name: "Traffic", value: 20, color: "#eab308" },
  { name: "Other", value: 20, color: "#22c55e" },
]

const responseTimeData = [
  { zone: "Zone 1", avgTime: 4.2, targetTime: 5 },
  { zone: "Zone 2", avgTime: 5.1, targetTime: 5 },
  { zone: "Zone 3", avgTime: 3.8, targetTime: 5 },
  { zone: "Zone 4", avgTime: 6.2, targetTime: 5 },
]

export default function AnalyticsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 mb-2">Total Incidents</p>
                <p className="text-3xl font-bold">127</p>
                <p className="text-xs text-green-600 mt-2">+12% vs last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 mb-2">Avg Response Time</p>
                <p className="text-3xl font-bold">4.7 min</p>
                <p className="text-xs text-green-600 mt-2">-8% improvement</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 mb-2">Resolution Rate</p>
                <p className="text-3xl font-bold">94%</p>
                <p className="text-xs text-green-600 mt-2">+2% improvement</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 mb-2">Active Resources</p>
                <p className="text-3xl font-bold">23</p>
                <p className="text-xs text-yellow-600 mt-2">5 on standby</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            {/* Incident Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Incident Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={incidentTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="incidents" stroke="#dc2626" strokeWidth={2} />
                    <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Incident Types */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Incidents by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={incidentTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => entry.name}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {incidentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Response Times by Zone */}
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Response Time by Zone</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="zone" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgTime" fill="#3b82f6" name="Avg Response Time" />
                    <Bar dataKey="targetTime" fill="#10b981" name="Target Time" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
