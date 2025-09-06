"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Bell,
  Search,
  Heart,
  Clock,
  Calendar,
  MapPin,
  Star,
  Filter,
  Plus,
  CheckCircle,
  XCircle,
  Eye,
  UserPlus,
} from "lucide-react"
import { getAllClubs } from "@/lib/club-data"
import { useState } from "react"
import Link from "next/link"

export default function StudentDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [selectedNotificationClub, setSelectedNotificationClub] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const clubs = getAllClubs()

  const myClubs = [
    {
      id: 1,
      name: "Dance Club",
      role: "Member",
      status: "active",
      joinDate: "2023-09-15",
      color: "bg-gradient-to-r from-pink-500 to-purple-500",
      upcomingEvents: 2,
      notifications: 3,
    },
    {
      id: 2,
      name: "Tech Club",
      role: "Member",
      status: "active",
      joinDate: "2023-10-01",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      upcomingEvents: 1,
      notifications: 2,
    },
  ]

  const applications = [
    {
      id: 1,
      club: "Music Club",
      status: "pending",
      appliedDate: "2024-01-10",
      clubId: 3,
      description: "Application under review by club leadership",
      estimatedResponse: "2024-01-20",
    },
    {
      id: 2,
      club: "Sports Club",
      status: "approved",
      appliedDate: "2024-01-08",
      clubId: 4,
      description: "Congratulations! You've been accepted",
      approvedDate: "2024-01-12",
    },
    {
      id: 3,
      club: "Dramatics Club",
      status: "rejected",
      appliedDate: "2024-01-05",
      clubId: 1,
      description: "Unfortunately, we couldn't accept your application this time",
      rejectedDate: "2024-01-10",
      feedback: "Consider gaining more experience and reapplying next semester",
    },
  ]

  const notifications = [
    {
      id: 1,
      club: "Dance Club",
      clubId: 1,
      title: "Weekly practice session tomorrow at 4 PM",
      message: "Don't forget to bring your dance shoes and water bottle. We'll be working on the competition routine.",
      time: "2 hours ago",
      type: "event",
      priority: "normal",
      actionRequired: false,
    },
    {
      id: 2,
      club: "Tech Club",
      clubId: 2,
      title: "New workshop on React development this Friday",
      message: "Join us for an intensive React workshop. Bring your laptops and be ready to code!",
      time: "1 day ago",
      type: "announcement",
      priority: "high",
      actionRequired: true,
      actionText: "Register Now",
    },
    {
      id: 3,
      club: "Dance Club",
      clubId: 1,
      title: "Competition team selection next week",
      message: "Auditions for the inter-college competition team will be held next Monday. Prepare a 2-minute routine.",
      time: "2 days ago",
      type: "announcement",
      priority: "high",
      actionRequired: true,
      actionText: "Sign Up",
    },
    {
      id: 4,
      club: "Tech Club",
      clubId: 2,
      title: "Hackathon registration is now open",
      message: "48-hour hackathon starting March 1st. Form your teams and register before February 25th.",
      time: "3 days ago",
      type: "event",
      priority: "normal",
      actionRequired: true,
      actionText: "Register Team",
    },
    {
      id: 5,
      club: "Music Club",
      clubId: 3,
      title: "Your application has been approved!",
      message: "Welcome to the Music Club! Please attend the orientation session this Saturday at 3 PM.",
      time: "2 days ago",
      type: "application",
      priority: "high",
      actionRequired: false,
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Dance Practice Session",
      club: "Dance Club",
      date: "2024-01-17",
      time: "4:00 PM",
      location: "Dance Studio A",
      type: "practice",
      registered: true,
    },
    {
      id: 2,
      title: "React Workshop",
      club: "Tech Club",
      date: "2024-01-19",
      time: "6:00 PM",
      location: "Computer Lab",
      type: "workshop",
      registered: false,
      registrationRequired: true,
    },
    {
      id: 3,
      title: "Inter-College Dance Competition",
      club: "Dance Club",
      date: "2024-01-25",
      time: "6:00 PM",
      location: "Main Auditorium",
      type: "competition",
      registered: false,
      registrationRequired: true,
    },
  ]

  const recommendedClubs = clubs.filter((club) => !myClubs.some((myClub) => myClub.name === club.name)).slice(0, 6)

  const filteredNotifications =
    selectedNotificationClub === "all"
      ? notifications
      : notifications.filter((notification) => notification.clubId.toString() === selectedNotificationClub)

  const clubsWithNotifications = ["all", ...Array.from(new Set(notifications.map((n) => n.clubId)))]

  const getClubName = (clubId: number) => {
    const club = clubs.find((c) => c.id === clubId)
    return club ? club.name : "Unknown Club"
  }

  const handleJoinEvent = (eventId: number) => {
    console.log(`Joining event ${eventId}`)
  }

  const handleApplyToClub = (clubId: number) => {
    console.log(`Applying to club ${clubId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
              <p className="text-muted-foreground">Explore clubs, track applications, and stay connected</p>
            </div>
            <Link href="/clubs">
              <Button className="bg-slate-800 hover:bg-slate-900 text-white shadow-lg">
                <Search className="w-4 h-4 mr-2" />
                Explore Clubs
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-fit">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="my-clubs">My Clubs</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="discover">Discover</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">My Clubs</p>
                      <p className="text-2xl font-bold text-foreground">{myClubs.length}</p>
                    </div>
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Notifications</p>
                      <p className="text-2xl font-bold text-foreground">{notifications.length}</p>
                    </div>
                    <Bell className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Applications</p>
                      <p className="text-2xl font-bold text-foreground">{applications.length}</p>
                    </div>
                    <Clock className="w-8 h-8 text-secondary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Events</p>
                      <p className="text-2xl font-bold text-foreground">{upcomingEvents.length}</p>
                    </div>
                    <Calendar className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Overview Cards */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    My Active Clubs
                  </CardTitle>
                  <CardDescription>Clubs you're currently a member of</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {myClubs.map((club) => (
                      <div
                        key={club.id}
                        className="p-4 border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 ${club.color} rounded-lg flex items-center justify-center`}>
                              <Users className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground">{club.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {club.role} • Joined {club.joinDate}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline" className="text-green-600 border-green-600 mb-1">
                              {club.status}
                            </Badge>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                              <span>{club.upcomingEvents} events</span>
                              <span>{club.notifications} notifications</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Link href="/clubs">
                      <Button variant="outline" className="w-full border-dashed bg-transparent">
                        <Plus className="w-4 h-4 mr-2" />
                        Explore More Clubs
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-600" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>Events from your clubs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="p-4 border rounded-lg bg-muted/30">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground text-sm">{event.title}</h4>
                              <p className="text-xs text-muted-foreground">{event.club}</p>
                            </div>
                            {event.registrationRequired && !event.registered && (
                              <Button
                                size="sm"
                                onClick={() => handleJoinEvent(event.id)}
                                className="bg-slate-800 hover:bg-slate-900 text-white shadow-lg"
                              >
                                Join
                              </Button>
                            )}
                            {event.registered && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                Registered
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {event.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="my-clubs" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  My Clubs ({myClubs.length})
                </CardTitle>
                <CardDescription>Manage your club memberships and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {myClubs.map((club) => (
                    <Card key={club.id} className="border bg-muted/30">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-16 h-16 ${club.color} rounded-xl flex items-center justify-center`}>
                              <Users className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-foreground">{club.name}</h3>
                              <p className="text-sm text-primary font-medium">{club.role}</p>
                              <p className="text-xs text-muted-foreground">Member since {club.joinDate}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="p-3 bg-background/50 rounded-lg">
                              <p className="text-lg font-bold text-foreground">{club.upcomingEvents}</p>
                              <p className="text-xs text-muted-foreground">Upcoming Events</p>
                            </div>
                            <div className="p-3 bg-background/50 rounded-lg">
                              <p className="text-lg font-bold text-foreground">{club.notifications}</p>
                              <p className="text-xs text-muted-foreground">New Notifications</p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Link href={`/clubs/${club.name.toLowerCase().replace(" ", "-")}`} className="flex-1">
                              <Button variant="outline" className="w-full bg-transparent">
                                <Eye className="w-4 h-4 mr-2" />
                                View Club
                              </Button>
                            </Link>
                            <Button variant="outline" className="bg-transparent">
                              <Bell className="w-4 h-4" />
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

          <TabsContent value="applications" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-secondary" />
                  Application Status
                </CardTitle>
                <CardDescription>Track your club membership applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {applications.map((app) => (
                    <Card key={app.id} className="border bg-muted/30">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-lg font-semibold text-foreground">{app.club}</h4>
                              <p className="text-sm text-muted-foreground">Applied on {app.appliedDate}</p>
                              <p className="text-sm text-muted-foreground mt-1">{app.description}</p>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                app.status === "approved"
                                  ? "text-green-600 border-green-600"
                                  : app.status === "rejected"
                                    ? "text-red-600 border-red-600"
                                    : "text-yellow-600 border-yellow-600"
                              }
                            >
                              {app.status}
                            </Badge>
                          </div>

                          {app.status === "pending" && app.estimatedResponse && (
                            <div className="p-3 bg-background/50 rounded-lg">
                              <p className="text-sm text-muted-foreground">
                                <Clock className="w-4 h-4 inline mr-1" />
                                Expected response by: {app.estimatedResponse}
                              </p>
                            </div>
                          )}

                          {app.status === "approved" && app.approvedDate && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <p className="text-sm text-green-800">
                                <CheckCircle className="w-4 h-4 inline mr-1" />
                                Approved on {app.approvedDate}
                              </p>
                            </div>
                          )}

                          {app.status === "rejected" && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                              <p className="text-sm text-red-800">
                                <XCircle className="w-4 h-4 inline mr-1" />
                                Rejected on {app.rejectedDate}
                              </p>
                              {app.feedback && <p className="text-sm text-red-700 mt-2">Feedback: {app.feedback}</p>}
                            </div>
                          )}

                          <div className="flex gap-2">
                            <Link href={`/clubs/${app.club.toLowerCase().replace(" ", "-")}`}>
                              <Button variant="outline" size="sm" className="bg-transparent">
                                <Eye className="w-4 h-4 mr-2" />
                                View Club
                              </Button>
                            </Link>
                            {app.status === "rejected" && (
                              <Button
                                size="sm"
                                onClick={() => handleApplyToClub(app.clubId)}
                                className="bg-slate-800 hover:bg-slate-900 text-white shadow-lg"
                              >
                                <UserPlus className="w-4 h-4 mr-2" />
                                Reapply
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-accent" />
                      Notifications ({filteredNotifications.length})
                    </CardTitle>
                    <CardDescription>Latest updates from your clubs</CardDescription>
                  </div>
                  <Select value={selectedNotificationClub} onValueChange={setSelectedNotificationClub}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by club" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Clubs</SelectItem>
                      {clubsWithNotifications.slice(1).map((clubId) => (
                        <SelectItem key={clubId} value={clubId.toString()}>
                          {getClubName(Number(clubId))}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredNotifications.map((notification) => (
                    <Card key={notification.id} className="border bg-muted/30">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {notification.club}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    notification.priority === "high"
                                      ? "text-red-600 border-red-600"
                                      : "text-muted-foreground"
                                  }`}
                                >
                                  {notification.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{notification.time}</span>
                              </div>
                              <h4 className="font-semibold text-foreground">{notification.title}</h4>
                              <p className="text-sm text-muted-foreground">{notification.message}</p>
                            </div>
                            {notification.priority === "high" && (
                              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                            )}
                          </div>

                          {notification.actionRequired && (
                            <div className="flex gap-2">
                              <Button size="sm" className="bg-slate-800 hover:bg-slate-900 text-white shadow-lg">
                                {notification.actionText}
                              </Button>
                              <Button variant="outline" size="sm" className="bg-transparent">
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="discover" className="space-y-8">
            {/* Search and Filter */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex gap-4 items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search clubs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-background/50"
                    />
                  </div>
                  <Button variant="outline" className="bg-transparent">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Clubs */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Recommended for You
                </CardTitle>
                <CardDescription>Discover clubs that match your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendedClubs
                    .filter(
                      (club) =>
                        searchTerm === "" ||
                        club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        club.description.toLowerCase().includes(searchTerm.toLowerCase()),
                    )
                    .map((club) => (
                      <Card key={club.id} className="border bg-muted/30 hover:bg-muted/50 transition-colors">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-12 h-12 ${club.colors.gradient} rounded-lg flex items-center justify-center`}
                              >
                                <Users className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-foreground">{club.name}</h4>
                                <p className="text-xs text-muted-foreground">{club.category}</p>
                              </div>
                            </div>

                            <p className="text-sm text-muted-foreground">{club.description}</p>

                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {club.memberCount} members
                              </span>
                              <span className="flex items-center gap-1">
                                <Star className="w-3 h-3" />
                                Est. {club.foundedYear}
                              </span>
                            </div>

                            <div className="flex gap-2">
                              <Link href={`/clubs/${club.slug}`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full bg-transparent">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </Button>
                              </Link>
                              <Button
                                size="sm"
                                onClick={() => handleApplyToClub(club.id)}
                                className="bg-slate-800 hover:bg-slate-900 text-white shadow-lg"
                              >
                                <UserPlus className="w-4 h-4 mr-2" />
                                Apply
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
        </Tabs>
      </div>
    </div>
  )
}
