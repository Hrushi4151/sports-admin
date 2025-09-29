"use client"

import useSWR from "swr"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import type { Athlete } from "@/types/athlete"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CoachDashboard() {
  const { data, isLoading } = useSWR<Athlete[]>("/api/athletes", fetcher)
  const [q, setQ] = useState("")
  const [location, setLocation] = useState<string>("all")
  const [sport, setSport] = useState<string>("all")
  const [potentialLevel, setPotentialLevel] = useState<string>("all")
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null)
  const [coachNotes, setCoachNotes] = useState("")

  const locations = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.location))).sort(), [data])
  const sports = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.sport))).sort(), [data])
  const potentialLevels = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.aiAnalysis.potentialLevel))).sort(), [data])

  const filtered = useMemo(() => {
    const list = data ?? []
    return list.filter((a) => {
      const matchesQ = q.trim().length === 0 || a.name.toLowerCase().includes(q.toLowerCase())
      const matchesLoc = location === "all" || a.location === location
      const matchesSport = sport === "all" || a.sport === sport
      const matchesPotential = potentialLevel === "all" || a.aiAnalysis.potentialLevel === potentialLevel
      return matchesQ && matchesLoc && matchesSport && matchesPotential
    })
  }, [data, q, location, sport, potentialLevel])

  // Coach-specific analytics
  const coachAnalytics = useMemo(() => {
    if (!data) return null
    
    const potentialCounts = data.reduce((acc, athlete) => {
      acc[athlete.aiAnalysis.potentialLevel] = (acc[athlete.aiAnalysis.potentialLevel] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const sportCounts = data.reduce((acc, athlete) => {
      acc[athlete.sport] = (acc[athlete.sport] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const highPotential = data.filter(a => a.aiAnalysis.potentialLevel === "Elite" || a.aiAnalysis.potentialLevel === "Advanced")
    const needsAttention = data.filter(a => a.aiAnalysis.injuryRisk === "High" || a.aiAnalysis.overallScore < 70)

    return {
      potentialCounts,
      sportCounts,
      highPotential: highPotential.length,
      needsAttention: needsAttention.length,
      total: data.length
    }
  }, [data])

  function downloadReport(id: string, format: "pdf" | "csv" | "json") {
    const url = `/api/reports/${id}/${format}`
    const a = document.createElement("a")
    a.href = url
    a.download = `report-${id}.${format}`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  function downloadVideo(id: string) {
    const url = `/api/videos/${id}`
    const a = document.createElement("a")
    a.href = url
    a.download = `video-${id}.mp4`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  function saveCoachNotes() {
    if (selectedAthlete && coachNotes) {
      // In a real app, this would save to the backend
      console.log(`Saving notes for ${selectedAthlete.name}:`, coachNotes)
      alert("Coach notes saved successfully!")
      setCoachNotes("")
      setSelectedAthlete(null)
    }
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  return (
    <div className="mx-auto max-w-7xl">
      <Tabs defaultValue="athletes" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="athletes">My Athletes</TabsTrigger>
          <TabsTrigger value="talent-scout">Talent Scout</TabsTrigger>
          <TabsTrigger value="analytics">Coach Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="athletes" className="space-y-6">
          <div className="mb-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-2">
              <Label htmlFor="search">Search athlete</Label>
              <Input id="search" placeholder="Search by name" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>Location</Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Sport</Label>
              <Select value={sport} onValueChange={setSport}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {sports.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Potential Level</Label>
              <Select value={potentialLevel} onValueChange={setPotentialLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {potentialLevels.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <p className="text-muted-foreground">Loading athletes…</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((a) => (
                <Card key={a.id} className="flex flex-col">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-pretty">{a.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {a.location} • {a.sport}
                        </p>
                      </div>
                      <Badge variant={a.aiAnalysis.potentialLevel === "Elite" ? "default" : a.aiAnalysis.potentialLevel === "Advanced" ? "secondary" : "outline"}>
                        {a.aiAnalysis.potentialLevel}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>AI Score</span>
                        <span className="font-medium">{a.aiAnalysis.overallScore}/100</span>
                      </div>
                      <Progress value={a.aiAnalysis.overallScore} className="h-2" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Age:</span> {a.age}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Test:</span> {a.testType}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Risk:</span> 
                        <Badge variant={a.aiAnalysis.injuryRisk === "Low" ? "default" : a.aiAnalysis.injuryRisk === "Medium" ? "secondary" : "destructive"} className="ml-1 text-xs">
                          {a.aiAnalysis.injuryRisk}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Status:</span> {a.status}
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      <Link href={`/admin/athletes/${a.id}`} className="w-full sm:w-auto">
                        <Button className="w-full sm:w-auto">View details</Button>
                      </Link>
                      <Button variant="outline" onClick={() => {
                        setSelectedAthlete(a)
                        setCoachNotes(a.coachNotes || "")
                      }}>
                        Add notes
                      </Button>
                      <Button variant="outline" onClick={() => downloadVideo(a.id)}>
                        Video
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="talent-scout" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>High Potential Athletes</CardTitle>
              <p className="text-sm text-muted-foreground">Athletes with Elite or Advanced potential</p>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-muted-foreground">Loading...</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered
                    .filter(a => a.aiAnalysis.potentialLevel === "Elite" || a.aiAnalysis.potentialLevel === "Advanced")
                    .map((a) => (
                    <Card key={a.id} className="border-green-200 bg-green-50">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-pretty text-green-800">{a.name}</CardTitle>
                            <p className="text-sm text-green-600">
                              {a.location} • {a.sport}
                            </p>
                          </div>
                          <Badge variant="default" className="bg-green-600">
                            {a.aiAnalysis.potentialLevel}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>AI Score</span>
                            <span className="font-medium">{a.aiAnalysis.overallScore}/100</span>
                          </div>
                          <Progress value={a.aiAnalysis.overallScore} className="h-2" />
                        </div>
                        <div className="mt-3 text-xs text-green-700">
                          <strong>Strengths:</strong> {a.aiAnalysis.strengths.slice(0, 2).join(", ")}
                        </div>
                        <div className="mt-2 flex gap-2">
                          <Link href={`/admin/athletes/${a.id}`}>
                            <Button size="sm" className="w-full">View Profile</Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Athletes Needing Attention</CardTitle>
              <p className="text-sm text-muted-foreground">High injury risk or low performance scores</p>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-muted-foreground">Loading...</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered
                    .filter(a => a.aiAnalysis.injuryRisk === "High" || a.aiAnalysis.overallScore < 70)
                    .map((a) => (
                    <Card key={a.id} className="border-orange-200 bg-orange-50">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-pretty text-orange-800">{a.name}</CardTitle>
                            <p className="text-sm text-orange-600">
                              {a.location} • {a.sport}
                            </p>
                          </div>
                          <Badge variant="destructive">
                            {a.aiAnalysis.injuryRisk === "High" ? "High Risk" : "Low Score"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>AI Score</span>
                            <span className="font-medium">{a.aiAnalysis.overallScore}/100</span>
                          </div>
                          <Progress value={a.aiAnalysis.overallScore} className="h-2" />
                        </div>
                        <div className="mt-3 text-xs text-orange-700">
                          <strong>Focus Areas:</strong> {a.aiAnalysis.weaknesses.slice(0, 2).join(", ")}
                        </div>
                        <div className="mt-2 flex gap-2">
                          <Link href={`/admin/athletes/${a.id}`}>
                            <Button size="sm" className="w-full">View Profile</Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {coachAnalytics && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader>
                  <CardTitle>Total Athletes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{coachAnalytics.total}</div>
                  <p className="text-sm text-muted-foreground">Under your guidance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>High Potential</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{coachAnalytics.highPotential}</div>
                  <p className="text-sm text-muted-foreground">Elite/Advanced athletes</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Need Attention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">{coachAnalytics.needsAttention}</div>
                  <p className="text-sm text-muted-foreground">High risk or low scores</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">
                    {((coachAnalytics.highPotential / coachAnalytics.total) * 100).toFixed(1)}%
                  </div>
                  <p className="text-sm text-muted-foreground">High potential ratio</p>
                </CardContent>
              </Card>
            </div>
          )}

          {coachAnalytics && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Potential Level Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(coachAnalytics.potentialCounts).map(([key, value]) => ({ name: key, value }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(coachAnalytics.potentialCounts).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sport Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.entries(coachAnalytics.sportCounts).map(([name, value]) => ({ name, value }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Coach Notes Modal */}
      {selectedAthlete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Coach Notes</CardTitle>
              <p className="text-sm text-muted-foreground">for {selectedAthlete.name}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Enter your coaching notes, observations, or recommendations..."
                value={coachNotes}
                onChange={(e) => setCoachNotes(e.target.value)}
                rows={6}
              />
              <div className="flex gap-2">
                <Button onClick={saveCoachNotes} className="flex-1">
                  Save Notes
                </Button>
                <Button variant="outline" onClick={() => {
                  setSelectedAthlete(null)
                  setCoachNotes("")
                }}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}