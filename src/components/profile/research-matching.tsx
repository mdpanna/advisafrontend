"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { TrendingUp, Users, Target } from "lucide-react"

interface MatchingData {
  professorName: string
  university: string
  matchPercentage: number
  matchedInterests: string[]
  professorInterests: string[]
  userInterests: string[]
}

interface ResearchMatchingProps {
  matchingData: MatchingData
}

export function ResearchMatching({ matchingData }: ResearchMatchingProps) {
  // Prepare data for pie chart
  const pieData = [
    {
      name: 'Matched Interests',
      value: matchingData.matchedInterests.length,
      color: '#10b981'
    },
    {
      name: 'Professor Only',
      value: matchingData.professorInterests.filter(
        interest => !matchingData.userInterests.includes(interest)
      ).length,
      color: '#f59e0b'
    },
    {
      name: 'Your Unique',
      value: matchingData.userInterests.filter(
        interest => !matchingData.professorInterests.includes(interest)
      ).length,
      color: '#3b82f6'
    }
  ]

  const getMatchingColor = (percentage: number) => {
    if (percentage >= 70) return 'text-green-600'
    if (percentage >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getMatchingBadgeVariant = (percentage: number) => {
    if (percentage >= 70) return 'default'
    if (percentage >= 50) return 'secondary'
    return 'destructive'
  }

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Research Interest Match
          </CardTitle>
          <CardDescription>
            Compatibility analysis with {matchingData.professorName}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">{matchingData.professorName}</h3>
                <p className="text-sm text-gray-500">{matchingData.university}</p>
              </div>
              <Badge 
                variant={getMatchingBadgeVariant(matchingData.matchPercentage)}
                className="text-lg px-3 py-1"
              >
                {matchingData.matchPercentage}% Match
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Compatibility Score</span>
                <span className={getMatchingColor(matchingData.matchPercentage)}>
                  {matchingData.matchPercentage}%
                </span>
              </div>
              <Progress value={matchingData.matchPercentage} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Interest Distribution
          </CardTitle>
          <CardDescription>
            Visual breakdown of research interest overlap
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Matched Interests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">Matched Interests</CardTitle>
            <CardDescription>
              Research areas you both share ({matchingData.matchedInterests.length})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {matchingData.matchedInterests.length > 0 ? (
                matchingData.matchedInterests.map((interest, index) => (
                  <Badge key={index} variant="default" className="bg-green-100 text-green-800">
                    {interest}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-gray-500">No matching interests found</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Unique Interests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-blue-600">Your Unique Interests</CardTitle>
            <CardDescription>
              Areas where you could bring new perspectives
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {matchingData.userInterests
                .filter(interest => !matchingData.professorInterests.includes(interest))
                .map((interest, index) => (
                  <Badge key={index} variant="outline" className="border-blue-200 text-blue-600">
                    {interest}
                  </Badge>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Professor's Focus Areas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Professor&apos;s Research Focus
          </CardTitle>
          <CardDescription>
            {matchingData.professorName}&apos;s areas of expertise
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {matchingData.professorInterests.map((interest, index) => (
              <Badge 
                key={index} 
                variant={matchingData.matchedInterests.includes(interest) ? "default" : "secondary"}
                className={
                  matchingData.matchedInterests.includes(interest) 
                    ? "bg-green-100 text-green-800" 
                    : ""
                }
              >
                {interest}
                {matchingData.matchedInterests.includes(interest) && " ✓"}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900 mb-2">Recommendations</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                {matchingData.matchPercentage >= 70 && (
                  <li>• Excellent match! This professor aligns well with your interests.</li>
                )}
                {matchingData.matchPercentage >= 50 && matchingData.matchPercentage < 70 && (
                  <li>• Good compatibility. Consider highlighting overlapping areas in your application.</li>
                )}
                {matchingData.matchPercentage < 50 && (
                  <li>• Limited overlap. Focus on how your unique perspective could contribute.</li>
                )}
                <li>• Emphasize your experience in: {matchingData.matchedInterests.slice(0, 2).join(', ')}</li>
                <li>• Research the professor&apos;s recent work in shared interest areas</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}