"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts"
import type { Athlete } from "@/types/athlete"

export default function AthleteDetails({ athlete }: { athlete: Athlete }) {
  function download(format: "pdf" | "csv" | "json") {
    const a = document.createElement("a")
    a.href = `/api/reports/${athlete.id}/${format}`
    a.download = `report-${athlete.id}.${format}`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  
  function downloadVideo() {
    const a = document.createElement("a")
    a.href = `/api/videos/${athlete.id}`
    a.download = `video-${athlete.id}.mp4`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const radarData = [
    { subject: 'Speed', A: athlete.metrics.speed * 10, fullMark: 100 },
    { subject: 'Power', A: athlete.metrics.power * 10, fullMark: 100 },
    { subject: 'Endurance', A: athlete.metrics.endurance * 5, fullMark: 100 },
    { subject: 'Biomechanics', A: athlete.aiAnalysis.biomechanicsScore, fullMark: 100 },
    { subject: 'Technique', A: athlete.aiAnalysis.techniqueScore, fullMark: 100 },
  ]

  const metricsData = [
    { name: 'Speed', value: athlete.metrics.speed, unit: 'm/s' },
    { name: 'Power', value: athlete.metrics.power, unit: 'score' },
    { name: 'Endurance', value: athlete.metrics.endurance, unit: 'min' },
    { name: 'Flexibility', value: athlete.metrics.flexibility, unit: 'grade' },
    { name: 'Coordination', value: athlete.metrics.coordination, unit: 'grade' },
  ]

  return (
    <div className="mx-auto max-w-6xl grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-pretty">{athlete.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {athlete.location} • {athlete.sport} • {athlete.testType}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge variant={athlete.status === "Approved" ? "default" : athlete.status === "Pending" ? "secondary" : "outline"}>
                {athlete.status}
              </Badge>
              <Badge variant="outline">{athlete.aiAnalysis.potentialLevel}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="video">Video Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Age:</span> {athlete.age}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Gender:</span> {athlete.gender}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Sport:</span> {athlete.sport}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Test Type:</span> {athlete.testType}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Submitted:</span> {new Date(athlete.submittedAt).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Injury Risk:</span> 
                        <Badge variant={athlete.aiAnalysis.injuryRisk === "Low" ? "default" : athlete.aiAnalysis.injuryRisk === "Medium" ? "secondary" : "destructive"} className="ml-2">
                          {athlete.aiAnalysis.injuryRisk}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AI Overall Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center space-y-4">
                      <div className="text-4xl font-bold">{athlete.aiAnalysis.overallScore}/100</div>
                      <Progress value={athlete.aiAnalysis.overallScore} className="h-3" />
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Biomechanics:</span> {athlete.aiAnalysis.biomechanicsScore}/100
                        </div>
                        <div>
                          <span className="text-muted-foreground">Technique:</span> {athlete.aiAnalysis.techniqueScore}/100
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {athlete.coachNotes && (
                <Card>
                  <CardHeader>
                    <CardTitle>Coach Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{athlete.coachNotes}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="ai-analysis" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Strengths</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {athlete.aiAnalysis.strengths.map((strength, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Areas for Improvement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {athlete.aiAnalysis.weaknesses.map((weakness, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-orange-500 rounded-full" />
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>AI Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {athlete.aiAnalysis.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={metricsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [`${value}`, name]} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Radar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar name="Performance" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Video</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <video 
                    controls 
                    className="w-full rounded-md border" 
                    src={athlete.videoUrl} 
                    crossOrigin="anonymous" 
                  />
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={downloadVideo}>Download video</Button>
                    <Button variant="outline" onClick={() => download("pdf")}>
                      Download AI Report (PDF)
                    </Button>
                    <Button variant="outline" onClick={() => download("csv")}>
                      Download Data (CSV)
                    </Button>
                    <Button variant="outline" onClick={() => download("json")}>
                      Download Raw Data (JSON)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-medium">{value}</p>
    </div>
  )
}
