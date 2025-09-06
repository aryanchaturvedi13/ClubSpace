"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  Building2,
  Clock,
  TrendingUp,
  Plus,
  CheckCircle,
  XCircle,
  Eye,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"
import { getAllClubs } from "@/lib/club-data"
import { useState } from "react"

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const clubs = getAllClubs()

  const stats = [
    {
      title: "Total Clubs",
      value: clubs.length.toString(),
      icon: Building2,
      change: "+0%",
      trend: "stable",
      description: "Active registered clubs",
    },
    {
      title: "Total Students",
      value: clubs.reduce((total, club) => total + club.memberCount, 0).toString(),
      icon: Users,
      change: "+12%",
      trend: "up",
      description: "Across all clubs",
    },
    {
      title: "Pending Applications",
      value: "8",
      icon: Clock,
      change: "+3",
      trend: "up",
      description: "Awaiting review",
    },
    {
      title: "This Month Joins",
      value: "156",
      icon: TrendingUp,
      change: "+23%",
      trend: "up",
      description: "New memberships",
    },
  ]

  const pendingApplications = [
    {
      id: 1,
      clubName: "Photography Club",
      applicant: "Sarah Johnson",
      applicantEmail: "sarah.j@college.edu",
      date: "2024-01-15",
      type: "New Club",
      description: "A club for photography enthusiasts to share techniques and organize photo walks",
      expectedMembers: 25,
      faculty: "Prof. Michael Davis",
    },
    {
      id: 2,
      clubName: "Robotics Society",
      applicant: "Mike Chen",
      applicantEmail: "mike.c@college.edu",
      date: "2024-01-14",
      type: "New Club",
      description: "Building and programming robots for competitions and learning",
      expectedMembers: 30,
      faculty: "Dr. Lisa Wang",
    },
    {
      id: 3,
      clubName: "Debate Club",
      applicant: "Emma Wilson",
      applicantEmail: "emma.w@college.edu",
      date: "2024-01-13",
      type: "New Club",
      description: "Developing public speaking and argumentation skills through structured debates",
      expectedMembers: 20,
      faculty: "Prof. James Rodriguez",
    },
  ]

  const clubAnalytics = clubs.map((club) => ({
    name: club.name,
    members: club.memberCount,
    growth: Math.floor(Math.random() * 30) + 5, // Mock growth percentage
    events: club.events.length,
    category: club.category,
    engagement: Math.floor(Math.random() * 40) + 60, // Mock engagement score
  }))

  const categoryStats = clubs.reduce(
    (acc, club) => {
      acc[club.category] = (acc[club.category] || 0) + club.memberCount
      return acc
    },
    {} as Record<string, number>,
  )

  const handleApproveApplication = (id: number) => {
    console.log(`Approving application ${id}`)
    // In real app, this would make API call
  }

  const handleRejectApplication = (id: number) => {
    console.log(`Rejecting application ${id}`)
    // In real app, this would make API call
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage clubs and oversee platform activity</p>
            </div>
            <Button className="bg-gradient-to-r from-primary to-accent text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add New Club
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="clubs">Club Management</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <Card
                    key={index}
                    className="border-0 shadow-lg bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                          <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-medium ${
                                stat.trend === "up"
                                  ? "text-green-600"
                                  : stat.trend === "down"
                                    ? "text-red-600"
                                    : "text-muted-foreground"
                              }`}
                            >
                              {stat.change}
                            </span>
                            <span className="text-xs text-muted-foreground">{stat.description}</span>
                          </div>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">New member joined Tech Club</p>
                        <p className="text-xs text-muted-foreground">2 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">Dance Club scheduled new event</p>
                        <p className="text-xs text-muted-foreground">1 hour ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">Photography Club application submitted</p>
                        <p className="text-xs text-muted-foreground">3 hours ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-accent" />
                    Category Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(categoryStats).map(([category, count]) => {
                      const percentage = (count / clubs.reduce((total, club) => total + club.memberCount, 0)) * 100
                      return (
                        <div key={category} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-foreground">{category}</span>
                            <span className="text-muted-foreground">{count} members</span>
                          </div>
                          <Progress value={percentage} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Pending Club Applications
                </CardTitle>
                <CardDescription>Review and approve new club registration requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {pendingApplications.map((app) => (
                    <Card key={app.id} className="border bg-muted/30">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <h4 className="text-lg font-semibold text-foreground">{app.clubName}</h4>
                              <p className="text-sm text-muted-foreground">{app.description}</p>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span>
                                  Applied by: <strong>{app.applicant}</strong>
                                </span>
                                <span>Email: {app.applicantEmail}</span>
                                <span>Date: {app.date}</span>
                              </div>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {app.type}
                            </Badge>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4 p-4 bg-background/50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-foreground">Expected Members</p>
                              <p className="text-sm text-muted-foreground">{app.expectedMembers}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">Faculty Advisor</p>
                              <p className="text-sm text-muted-foreground">{app.faculty}</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-muted-foreground hover:text-foreground bg-transparent"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRejectApplication(app.id)}
                              className="text-destructive border-destructive hover:bg-destructive hover:text-white bg-transparent"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleApproveApplication(app.id)}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Club Performance
                  </CardTitle>
                  <CardDescription>Member count and engagement metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clubAnalytics.map((club, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-foreground">{club.name}</span>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{club.members} members</span>
                            <span className="text-green-600">+{club.growth}%</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Progress value={(club.members / 100) * 100} className="flex-1 h-2" />
                          <Progress value={club.engagement} className="flex-1 h-2" />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Members: {club.members}</span>
                          <span>Engagement: {club.engagement}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent" />
                    Growth Trends
                  </CardTitle>
                  <CardDescription>Monthly membership growth across categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {Object.entries(categoryStats).map(([category, count]) => {
                      const growth = Math.floor(Math.random() * 25) + 5
                      return (
                        <div key={category} className="space-y-3">
                          <div className="flex justify-between items-center">
                            <h4 className="font-medium text-foreground">{category}</h4>
                            <div className="text-right">
                              <p className="text-sm font-semibold text-foreground">{count}</p>
                              <p className="text-xs text-green-600">+{growth}%</p>
                            </div>
                          </div>
                          <Progress value={(count / Math.max(...Object.values(categoryStats))) * 100} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="clubs" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  Active Clubs Management
                </CardTitle>
                <CardDescription>Overview and management of all registered clubs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {clubs.map((club) => (
                    <div
                      key={club.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 ${club.colors.gradient} rounded-lg flex items-center justify-center`}
                        >
                          <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{club.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {club.category} • {club.memberCount} members
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Active
                        </Badge>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
