export type Athlete = {
  id: string
  name: string
  location: string
  testType: string
  videoUrl: string
  submittedAt: string
  age: number
  gender: string
  sport: string
  metrics: {
    speed: number
    agility: string
    endurance: number
    power: number
    flexibility: string
    coordination: string
  }
  aiAnalysis: {
    overallScore: number
    strengths: string[]
    weaknesses: string[]
    recommendations: string[]
    potentialLevel: "Beginner" | "Intermediate" | "Advanced" | "Elite"
    injuryRisk: "Low" | "Medium" | "High"
    biomechanicsScore: number
    techniqueScore: number
  }
  reports: {
    pdf: string
    csv: string
    json: string
  }
  coachNotes?: string
  status: "Pending" | "Reviewed" | "Approved" | "Rejected"
}
