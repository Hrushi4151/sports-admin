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
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import type { Athlete } from "@/types/athlete"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function AdminDashboard() {
  const { data, isLoading } = useSWR<Athlete[]>("/api/athletes", fetcher)
  const [q, setQ] = useState("")
  const [location, setLocation] = useState<string>("all")
  const [testType, setTestType] = useState<string>("all")
  const [sport, setSport] = useState<string>("all")
  const [status, setStatus] = useState<string>("all")
  const [potentialLevel, setPotentialLevel] = useState<string>("all")

  const locations = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.location))).sort(), [data])
  const testTypes = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.testType))).sort(), [data])
  const sports = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.sport))).sort(), [data])
  const statuses = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.status))).sort(), [data])
  const potentialLevels = useMemo(() => Array.from(new Set((data ?? []).map((a) => a.aiAnalysis.potentialLevel))).sort(), [data])

  const filtered = useMemo(() => {
    const list = data ?? []
    return list.filter((a) => {
      const matchesQ = q.trim().length === 0 || a.name.toLowerCase().includes(q.toLowerCase())
      const matchesLoc = location === "all" || a.location === location
      const matchesType = testType === "all" || a.testType === testType
      const matchesSport = sport === "all" || a.sport === sport
      const matchesStatus = status === "all" || a.status === status
      const matchesPotential = potentialLevel === "all" || a.aiAnalysis.potentialLevel === potentialLevel
      return matchesQ && matchesLoc && matchesType && matchesSport && matchesStatus && matchesPotential
    })
  }, [data, q, location, testType, sport, status, potentialLevel])

  // Analytics data
  const analyticsData = useMemo(() => {
    if (!data) return null
    
    const statusCounts = data.reduce((acc, athlete) => {
      acc[athlete.status] = (acc[athlete.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const potentialCounts = data.reduce((acc, athlete) => {
      acc[athlete.aiAnalysis.potentialLevel] = (acc[athlete.aiAnalysis.potentialLevel] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const sportCounts = data.reduce((acc, athlete) => {
      acc[athlete.sport] = (acc[athlete.sport] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const avgScores = data.reduce((acc, athlete) => {
      acc.overall += athlete.aiAnalysis.overallScore
      acc.biomechanics += athlete.aiAnalysis.biomechanicsScore
      acc.technique += athlete.aiAnalysis.techniqueScore
      return acc
    }, { overall: 0, biomechanics: 0, technique: 0 })

    return {
      statusCounts,
      potentialCounts,
      sportCounts,
      averages: {
        overall: avgScores.overall / data.length,
        biomechanics: avgScores.biomechanics / data.length,
        technique: avgScores.technique / data.length
      },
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

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  return (
    <div className="mx-auto max-w-7xl">
      <Tabs defaultValue="athletes" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="athletes">Athletes</TabsTrigger>
          <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="athletes" className="space-y-6">
          <div className="mb-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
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
              <Label>Test Type</Label>
              <Select value={testType} onValueChange={setTestType}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {testTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {statuses.map((s) => (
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
                      <Badge variant={a.status === "Approved" ? "default" : a.status === "Pending" ? "secondary" : "outline"}>
                        {a.status}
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
                        <span className="text-muted-foreground">Potential:</span> {a.aiAnalysis.potentialLevel}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Risk:</span> {a.aiAnalysis.injuryRisk}
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      <Link href={`/admin/athletes/${a.id}`} className="w-full sm:w-auto">
                        <Button className="w-full sm:w-auto">View details</Button>
                      </Link>
                      <Button variant="outline" onClick={() => downloadVideo(a.id)}>
                        Download video
                      </Button>
                      <Select onValueChange={(v) => downloadReport(a.id, v as any)}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Download report" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pdf">PDF</SelectItem>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="json">JSON</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {analyticsData && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Total Athletes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analyticsData.total}</div>
                  <p className="text-sm text-muted-foreground">Registered athletes</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Average AI Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analyticsData.averages.overall.toFixed(1)}</div>
                  <p className="text-sm text-muted-foreground">Overall performance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Elite Athletes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analyticsData.potentialCounts.Elite || 0}</div>
                  <p className="text-sm text-muted-foreground">Elite potential level</p>
                </CardContent>
              </Card>
            </div>
          )}

          {analyticsData && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Athlete Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(analyticsData.statusCounts).map(([key, value]) => ({ name: key, value }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(analyticsData.statusCounts).map((entry, index) => (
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
                    <BarChart data={Object.entries(analyticsData.sportCounts).map(([name, value]) => ({ name, value }))}>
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
    </div>
  )
}
