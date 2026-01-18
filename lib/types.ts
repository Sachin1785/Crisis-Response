export interface Incident {
  id: string
  type: string
  severity: "critical" | "high" | "medium" | "low"
  location: string
  timestamp: string
  status: string
  responders: string[]
}

export interface Resource {
  id: string
  name: string
  type: string
  status: string
  location: string
  crew: number
  equipment: string[]
  assigned: string | null
}

export interface DispatchEvent {
  id: string
  incidentId: string
  resourceId: string
  timestamp: string
  eta: number
}
