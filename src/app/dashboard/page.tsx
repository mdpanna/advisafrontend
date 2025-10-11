import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Target, 
  FileText, 
  Mail, 
  BookOpen, 
  TrendingUp, 
  Users, 
  Clock,
  CheckCircle
} from "lucide-react"

export default function DashboardPage() {
  // Mock data
  const stats = {
    opportunities: 5,
    cvs: 3,
    sops: 2,
    emails: 12,
    blogs: 1,
    acceptances: 1,
    pending: 3,
    rejected: 1
  }

  const recentActivities = [
    {
      type: "opportunity",
      title: "Added Dr. Smith - Stanford University",
      time: "2 hours ago",
      status: "pending"
    },
    {
      type: "email",
      title: "Sent follow-up to Dr. Johnson",
      time: "1 day ago",
      status: "sent"
    },
    {
      type: "cv",
      title: "Updated CV for MIT Applications",
      time: "2 days ago",
      status: "completed"
    },
    {
      type: "opportunity",
      title: "Received acceptance from Dr. Wilson",
      time: "3 days ago",
      status: "accepted"
    }
  ]

  const creditsUsed = 3 // out of initial 2 + purchased
  const totalCredits = 5

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John! 👋</h1>
        <p className="text-blue-100">
          You have {stats.pending} applications pending and {stats.acceptances} acceptance so far. Keep going!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{stats.opportunities}</p>
                <p className="text-sm text-muted-foreground">Opportunities</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{stats.cvs}</p>
                <p className="text-sm text-muted-foreground">CVs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Mail className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{stats.emails}</p>
                <p className="text-sm text-muted-foreground">Emails</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-emerald-600" />
              <div>
                <p className="text-2xl font-bold">{stats.acceptances}</p>
                <p className="text-sm text-muted-foreground">Acceptances</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Application Status */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Application Status Overview
            </CardTitle>
            <CardDescription>
              Track the progress of your funding applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Accepted</span>
                </div>
                <Badge variant="default">{stats.acceptances}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Pending</span>
                </div>
                <Badge variant="secondary">{stats.pending}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Rejected</span>
                </div>
                <Badge variant="destructive">{stats.rejected}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Credits Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Credits Usage
            </CardTitle>
            <CardDescription>
              Monitor your monthly credit consumption
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Used this month</span>
                  <span>{creditsUsed}/{totalCredits}</span>
                </div>
                <Progress value={(creditsUsed / totalCredits) * 100} className="h-2" />
              </div>
              <Button className="w-full" variant="outline">
                Upgrade Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Your latest updates and actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg border">
                <div className="flex-shrink-0">
                  {activity.type === 'opportunity' && <Target className="h-5 w-5 text-blue-600" />}
                  {activity.type === 'email' && <Mail className="h-5 w-5 text-purple-600" />}
                  {activity.type === 'cv' && <FileText className="h-5 w-5 text-green-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge 
                  variant={
                    activity.status === 'accepted' ? 'default' : 
                    activity.status === 'pending' ? 'secondary' : 
                    'outline'
                  }
                  className="text-xs"
                >
                  {activity.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Get started with common tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Button className="h-auto p-4 flex-col gap-2">
              <Target className="h-6 w-6" />
              <span className="text-sm">Add Opportunity</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Upload CV</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <Mail className="h-6 w-6" />
              <span className="text-sm">Send Email</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <BookOpen className="h-6 w-6" />
              <span className="text-sm">Write Blog</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}