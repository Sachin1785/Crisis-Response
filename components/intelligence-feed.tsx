"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, MessageSquare, Radio, AlertCircle } from "lucide-react"

const logs = [
  { id: 1, type: "voice", text: "Caller reported flooding at Sector 7", time: "14:32" },
  { id: 2, type: "mesh", text: "New SOS packet received from Node 04", time: "14:28" },
  { id: 3, type: "sms", text: "Emergency alert via SMS: Fire in District 2", time: "14:15" },
  { id: 4, type: "web", text: "Gas leak reported at Sector 5", time: "13:52" },
  { id: 5, type: "voice", text: "Traffic accident on Highway 101", time: "13:45" },
  { id: 6, type: "mesh", text: "Connectivity restored at Node 12", time: "13:30" },
]

const getLogIcon = (type: string) => {
  switch (type) {
    case "voice":
      return Phone
    case "sms":
      return MessageSquare
    case "web":
      return Radio
    case "mesh":
      return AlertCircle
    default:
      return AlertCircle
  }
}

const getLogColor = (type: string) => {
  switch (type) {
    case "voice":
      return "text-blue-600"
    case "sms":
      return "text-green-600"
    case "web":
      return "text-orange-600"
    case "mesh":
      return "text-purple-600"
    default:
      return "text-gray-600"
  }
}

export default function IntelligenceFeed() {
  return (
    <Card className="h-96 flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Real-time Intelligence Feed</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto space-y-3">
        {logs.map((log) => {
          const Icon = getLogIcon(log.type)
          return (
            <div key={log.id} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
              <div className={`flex-shrink-0 mt-0.5`}>
                <Icon className={`w-4 h-4 ${getLogColor(log.type)}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 leading-snug">{log.text}</p>
                <p className="text-xs text-gray-500 mt-1">{log.time}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
