import type { Athlete } from "@/types/athlete"

export const athletes: Athlete[] = [
  {
    id: "ath-001",
    name: "Melissa Jefferson-Wooden",
    location: "Miami, FL",
    testType: "Sprint 100m",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-15T10:30:00Z",
    age: 22,
    gender: "Female",
    sport: "Track & Field",
    metrics: { 
      speed: 10.8, 
      agility: "A", 
      endurance: 12,
      power: 8.5,
      flexibility: "B+",
      coordination: "A-"
    },
    aiAnalysis: {
      overallScore: 87,
      strengths: ["Explosive power", "Excellent acceleration", "Strong finish"],
      weaknesses: ["Mid-race consistency", "Breathing technique"],
      recommendations: ["Focus on mid-race pacing", "Breathing exercises", "Core strength training"],
      potentialLevel: "Elite",
      injuryRisk: "Low",
      biomechanicsScore: 92,
      techniqueScore: 85
    },
    reports: {
      pdf: "/api/reports/ath-001/pdf",
      csv: "/api/reports/ath-001/csv",
      json: "/api/reports/ath-001/json"
    },
    coachNotes: "Exceptional talent with Olympic potential. Needs refinement in mid-race strategy.",
    status: "Approved"
  },
  {
    id: "ath-002",
    name: "Kenny Bednarek",
    location: "Kingston, JM",
    testType: "Sprint 200m",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-14T14:20:00Z",
    age: 25,
    gender: "Male",
    sport: "Track & Field",
    metrics: { 
      speed: 10.2, 
      agility: "A-", 
      endurance: 10,
      power: 9.1,
      flexibility: "A",
      coordination: "A"
    },
    aiAnalysis: {
      overallScore: 91,
      strengths: ["Consistent pace", "Excellent curve running", "Strong mental game"],
      weaknesses: ["Start reaction time", "Arm swing efficiency"],
      recommendations: ["Reaction time drills", "Arm swing technique", "Mental training"],
      potentialLevel: "Elite",
      injuryRisk: "Medium",
      biomechanicsScore: 88,
      techniqueScore: 94
    },
    reports: {
      pdf: "/api/reports/ath-002/pdf",
      csv: "/api/reports/ath-002/csv",
      json: "/api/reports/ath-002/json"
    },
    coachNotes: "World-class athlete with consistent performance. Minor technical adjustments needed.",
    status: "Approved"
  },
  {
    id: "ath-003",
    name: "Aisha Rahman",
    location: "Nairobi, KE",
    testType: "Yo-Yo Endurance",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-13T09:15:00Z",
    age: 19,
    gender: "Female",
    sport: "Soccer",
    metrics: { 
      speed: 8.6, 
      agility: "B+", 
      endurance: 22,
      power: 7.2,
      flexibility: "A-",
      coordination: "B+"
    },
    aiAnalysis: {
      overallScore: 78,
      strengths: ["Exceptional endurance", "Mental toughness", "Recovery ability"],
      weaknesses: ["Sprint speed", "Agility in tight spaces"],
      recommendations: ["Speed training", "Agility drills", "Strength training"],
      potentialLevel: "Advanced",
      injuryRisk: "Low",
      biomechanicsScore: 82,
      techniqueScore: 74
    },
    reports: {
      pdf: "/api/reports/ath-003/pdf",
      csv: "/api/reports/ath-003/csv",
      json: "/api/reports/ath-003/json"
    },
    coachNotes: "Great endurance base. Needs to develop speed and agility for higher level play.",
    status: "Reviewed"
  },
  {
    id: "ath-004",
    name: "Lucas Almeida",
    location: "Sao Paulo, BR",
    testType: "Agility T-Test",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-12T16:45:00Z",
    age: 21,
    gender: "Male",
    sport: "Basketball",
    metrics: { 
      speed: 9.3, 
      agility: "A", 
      endurance: 16,
      power: 8.8,
      flexibility: "B",
      coordination: "A+"
    },
    aiAnalysis: {
      overallScore: 84,
      strengths: ["Exceptional agility", "Quick direction changes", "Spatial awareness"],
      weaknesses: ["Endurance", "Upper body strength"],
      recommendations: ["Cardio training", "Upper body strength", "Flexibility work"],
      potentialLevel: "Advanced",
      injuryRisk: "Medium",
      biomechanicsScore: 86,
      techniqueScore: 82
    },
    reports: {
      pdf: "/api/reports/ath-004/pdf",
      csv: "/api/reports/ath-004/csv",
      json: "/api/reports/ath-004/json"
    },
    coachNotes: "Natural agility and court awareness. Needs to build endurance for full game performance.",
    status: "Pending"
  },
  {
    id: "ath-005",
    name: "Sarah Chen",
    location: "Los Angeles, CA",
    testType: "Vertical Jump",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-11T11:30:00Z",
    age: 17,
    gender: "Female",
    sport: "Volleyball",
    metrics: { 
      speed: 7.8, 
      agility: "A-", 
      endurance: 14,
      power: 9.5,
      flexibility: "A+",
      coordination: "A"
    },
    aiAnalysis: {
      overallScore: 89,
      strengths: ["Explosive power", "Excellent timing", "Natural athleticism"],
      weaknesses: ["Endurance", "Consistency under pressure"],
      recommendations: ["Endurance training", "Mental training", "Consistency drills"],
      potentialLevel: "Elite",
      injuryRisk: "Low",
      biomechanicsScore: 91,
      techniqueScore: 87
    },
    reports: {
      pdf: "/api/reports/ath-005/pdf",
      csv: "/api/reports/ath-005/csv",
      json: "/api/reports/ath-005/json"
    },
    coachNotes: "Outstanding potential with natural jumping ability. Young athlete with bright future.",
    status: "Approved"
  },
  {
    id: "ath-006",
    name: "Marcus Johnson",
    location: "Chicago, IL",
    testType: "40-Yard Dash",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    submittedAt: "2024-01-10T13:20:00Z",
    age: 18,
    gender: "Male",
    sport: "Football",
    metrics: { 
      speed: 11.2, 
      agility: "B+", 
      endurance: 8,
      power: 9.8,
      flexibility: "C+",
      coordination: "B"
    },
    aiAnalysis: {
      overallScore: 76,
      strengths: ["Raw speed", "Physical power", "Competitive drive"],
      weaknesses: ["Flexibility", "Agility", "Endurance"],
      recommendations: ["Flexibility training", "Agility drills", "Conditioning"],
      potentialLevel: "Intermediate",
      injuryRisk: "High",
      biomechanicsScore: 72,
      techniqueScore: 80
    },
    reports: {
      pdf: "/api/reports/ath-006/pdf",
      csv: "/api/reports/ath-006/csv",
      json: "/api/reports/ath-006/json"
    },
    coachNotes: "Good raw talent but needs significant work on flexibility and conditioning.",
    status: "Pending"
  }
]
