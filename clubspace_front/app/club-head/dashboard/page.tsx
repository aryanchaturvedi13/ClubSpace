"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Calendar,
  Bell,
  UserPlus,
  Settings,
  Send,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  MapPin,
} from "lucide-react"
import { useState } from "react"

export default function ClubHeadDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false)
  const [isNotificationDialogOpen, setIsNotificationDialogOpen] = useState(false)
  const [isMemberDialogOpen, setIsMemberDialogOpen] = useState(false)

  // Mock data - in real app, this would come from API
  const clubInfo = {
    name: "Dance Club",
    description: "Move to the rhythm and express yourself through dance",
    memberCount: 47,
    category: "Arts & Culture",
    established: "2017",
  }

  const clubStats = [
    { title: "Total Members", value: "47", icon: Users, change: "+5 this week", color: "from-blue-500 to-cyan-500" },
    {
      title: "Pending Applications",
      value: "12",
      icon: UserPlus,
      change: "3 new today",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Upcoming Events",
      value: "3",
      icon: Calendar,
      change: "Next: Tomorrow",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Notifications Sent",
      value: "28",
      icon: Bell,
      change: "This month",
      color: "from-purple-500 to-pink-500",
    },
  ]

  const recentApplications = [
    {
      id: 1,
      name: "Alex Rodriguez",
      email: "alex.r@college.edu",
      course: "Computer Science",
      year: "2nd Year",
      status: "pending",
      appliedDate: "2024-01-15",
      experience: "2 years of hip-hop dancing",
      motivation: "I want to improve my dance skills and perform in competitions",
    },
    {
      id: 2,
      name: "Maya Patel",
      email: "maya.p@college.edu",
      course: "Business Admin",
      year: "1st Year",
      status: "pending",
      appliedDate: "2024-01-14",
      experience: "Classical dance background",
      motivation: "Looking to explore contemporary dance styles",
    },
    {
      id: 3,
      name: "James Wilson",
      email: "james.w@college.edu",
      course: "Engineering",
      year: "3rd Year",
      status: "pending",
      appliedDate: "2024-01-13",
      experience: "Breakdancing for 3 years",
      motivation: "Want to teach others and learn new styles",
    },
  ]

  const clubMembers = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Captain",
      year: "3rd Year",
      course: "Performing Arts",
      joinDate: "2022-09-01",
      status: "active",
    },
    {
      id: 2,
      name: "Alex Thompson",
      role: "Vice Captain",
      year: "2nd Year",
      course: "Music",
      joinDate: "2023-01-15",
      status: "active",
    },
    {
      id: 3,
      name: "Maya Patel",
      role: "Choreographer",
      year: "4th Year",
      course: "Dance Studies",
      joinDate: "2021-08-20",
      status: "active",
    },
    {
      id: 4,
      name: "Jordan Lee",
      role: "Treasurer",
      year: "2nd Year",
      course: "Business",
      joinDate: "2023-02-10",
      status: "active",
    },
    {
      id: 5,
      name: "Sarah Kim",
      role: "Member",
      year: "1st Year",
      course: "Arts",
      joinDate: "2023-09-05",
      status: "active",
    },
    {
      id: 6,
      name: "David Chen",
      role: "Member",
      year: "2nd Year",
      course: "Media Studies",
      joinDate: "2023-08-15",
      status: "active",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Weekly Practice Session",
      date: "2024-01-17",
      time: "4:00 PM",
      location: "Dance Studio A",
      type: "practice",
      attendees: 25,
    },
    {
      id: 2,
      title: "Inter-College Competition",
      date: "2024-01-25",
      time: "6:00 PM",
      location: "Main Auditorium",
      type: "competition",
      attendees: 15,
    },
    {
      id: 3,
      title: "New Member Orientation",
      date: "2024-01-30",
      time: "5:00 PM",
      location: "Club Room",
      type: "orientation",
      attendees: 12,
    },
  ]

  const recentNotifications = [
    {
      id: 1,
      title: "Practice Session Reminder",
      message: "Don't forget about tomorrow's practice at 4 PM",
      sent: "2 hours ago",
      recipients: 47,
    },
    {
      id: 2,
      title: "Competition Registration",
      message: "Sign up for the inter-college dance competition",
      sent: "1 day ago",
      recipients: 47,
    },
    {
      id: 3,
      title: "New Member Welcome",
      message: "Welcome our new members to the dance family!",
      sent: "3 days ago",
      recipients: 47,
    },
  ]

  const handleApproveApplication = (id: number) => {
    console.log(`Approving application ${id}`)
  }

  const handleRejectApplication = (id: number) => {
    console.log(`Rejecting application ${id}`)
  }

  const handleCreateEvent = (eventData: any) => {
    console.log("Creating event:", eventData)
    setIsEventDialogOpen(false)
  }

  const handleSendNotification = (notificationData: any) => {
    console.log("Sending notification:", notificationData)
    setIsNotificationDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{clubInfo.name} Dashboard</h1>
              <p className="text-muted-foreground">Manage your club members, events, and activities</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                <Settings className="w-4 h-4 mr-2" />
                Club Settings
              </Button>
              <Dialog open={isNotificationDialogOpen} onOpenChange={setIsNotificationDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-accent to-secondary text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Send Notification
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Send Notification</DialogTitle>
                    <DialogDescription>Send a message to all club members</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="notification-title">Title</Label>
                      <Input id="notification-title" placeholder="Notification title" />
                    </div>
                    <div>
                      <Label htmlFor="notification-message">Message</Label>
                      <Textarea id="notification-message" placeholder="Your message..." rows={4} />
                    </div>
                    <div>
                      <Label htmlFor="notification-type">Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select notification type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="announcement">Announcement</SelectItem>
                          <SelectItem value="event">Event</SelectItem>
                          <SelectItem value="reminder">Reminder</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={() => handleSendNotification({})} className="w-full">
                      Send to All Members
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-fit">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {clubStats.map((stat, index) => {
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
                          <p className="text-xs text-accent font-medium">{stat.change}</p>
                        </div>
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${stat.color} opacity-20 rounded-lg flex items-center justify-center`}
                        >
                          <IconComponent className="w-6 h-6 text-accent" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Overview Cards */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-accent" />
                    Recent Applications
                  </CardTitle>
                  <CardDescription>Latest membership applications requiring review</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentApplications.slice(0, 3).map((app) => (
                      <div key={app.id} className="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{app.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {app.course} • {app.year}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-yellow-600 border-yellow-600 text-xs">
                          Pending
                        </Badge>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-3 bg-transparent">
                      View All Applications
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>Your scheduled club activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="p-3 border rounded-lg bg-muted/30">
                        <h4 className="font-semibold text-foreground text-sm">{event.title}</h4>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {event.time}
                          </span>
                        </div>
                      </div>
                    ))}
                    <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full mt-3 border-dashed bg-transparent">
                          <Plus className="w-4 h-4 mr-2" />
                          Create New Event
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Create New Event</DialogTitle>
                          <DialogDescription>Schedule a new club activity or meeting</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="event-title">Event Title</Label>
                            <Input id="event-title" placeholder="Enter event title" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="event-date">Date</Label>
                              <Input id="event-date" type="date" />
                            </div>
                            <div>
                              <Label htmlFor="event-time">Time</Label>
                              <Input id="event-time" type="time" />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="event-location">Location</Label>
                            <Input id="event-location" placeholder="Event location" />
                          </div>
                          <div>
                            <Label htmlFor="event-description">Description</Label>
                            <Textarea id="event-description" placeholder="Event description..." rows={3} />
                          </div>
                          <Button onClick={() => handleCreateEvent({})} className="w-full">
                            Create Event
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-accent" />
                  Membership Applications
                </CardTitle>
                <CardDescription>Review and manage student applications to join your club</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentApplications.map((app) => (
                    <Card key={app.id} className="border bg-muted/30">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                              <Avatar className="w-12 h-12">
                                <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-primary font-semibold">
                                  {app.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-semibold text-foreground">{app.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {app.course} • {app.year}
                                </p>
                                <p className="text-xs text-muted-foreground">{app.email}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                                {app.status}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">Applied: {app.appliedDate}</p>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4 p-4 bg-background/50 rounded-lg">
                            <div>
                              <h5 className="font-medium text-foreground text-sm mb-1">Experience</h5>
                              <p className="text-sm text-muted-foreground">{app.experience}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-foreground text-sm mb-1">Motivation</h5>
                              <p className="text-sm text-muted-foreground">{app.motivation}</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-muted-foreground hover:text-foreground bg-transparent"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Full Application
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
                              Accept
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

          <TabsContent value="members" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      Club Members ({clubMembers.length})
                    </CardTitle>
                    <CardDescription>Manage your club members and their roles</CardDescription>
                  </div>
                  <Dialog open={isMemberDialogOpen} onOpenChange={setIsMemberDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-accent text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Member</DialogTitle>
                        <DialogDescription>Add a member directly to the club</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="member-name">Full Name</Label>
                          <Input id="member-name" placeholder="Enter member name" />
                        </div>
                        <div>
                          <Label htmlFor="member-email">Email</Label>
                          <Input id="member-email" type="email" placeholder="member@college.edu" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="member-year">Year</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select year" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1st">1st Year</SelectItem>
                                <SelectItem value="2nd">2nd Year</SelectItem>
                                <SelectItem value="3rd">3rd Year</SelectItem>
                                <SelectItem value="4th">4th Year</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="member-role">Role</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select role" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="member">Member</SelectItem>
                                <SelectItem value="coordinator">Coordinator</SelectItem>
                                <SelectItem value="treasurer">Treasurer</SelectItem>
                                <SelectItem value="secretary">Secretary</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="member-course">Course</Label>
                          <Input id="member-course" placeholder="Course of study" />
                        </div>
                        <Button className="w-full">Add Member</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clubMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-primary font-semibold">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-foreground">{member.name}</h4>
                          <p className="text-sm text-primary font-medium">{member.role}</p>
                          <p className="text-xs text-muted-foreground">
                            {member.course} • {member.year} • Joined {member.joinDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          {member.status}
                        </Badge>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive border-destructive hover:bg-destructive hover:text-white bg-transparent"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      Event Management
                    </CardTitle>
                    <CardDescription>Create and manage club events and activities</CardDescription>
                  </div>
                  <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-accent text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Event
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create New Event</DialogTitle>
                        <DialogDescription>Schedule a new club activity or meeting</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="event-title">Event Title</Label>
                          <Input id="event-title" placeholder="Enter event title" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="event-date">Date</Label>
                            <Input id="event-date" type="date" />
                          </div>
                          <div>
                            <Label htmlFor="event-time">Time</Label>
                            <Input id="event-time" type="time" />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="event-location">Location</Label>
                          <Input id="event-location" placeholder="Event location" />
                        </div>
                        <div>
                          <Label htmlFor="event-type">Event Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="practice">Practice Session</SelectItem>
                              <SelectItem value="competition">Competition</SelectItem>
                              <SelectItem value="workshop">Workshop</SelectItem>
                              <SelectItem value="social">Social Event</SelectItem>
                              <SelectItem value="meeting">Meeting</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="event-description">Description</Label>
                          <Textarea id="event-description" placeholder="Event description..." rows={3} />
                        </div>
                        <Button onClick={() => handleCreateEvent({})} className="w-full">
                          Create Event
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <Card key={event.id} className="border bg-muted/30">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h4 className="font-semibold text-foreground">{event.title}</h4>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {event.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {event.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {event.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {event.attendees} attending
                              </span>
                            </div>
                            <Badge variant="outline" className="w-fit">
                              {event.type}
                            </Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-destructive border-destructive hover:bg-destructive hover:text-white bg-transparent"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Cancel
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

          <TabsContent value="notifications" className="space-y-8">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-accent" />
                      Notification Center
                    </CardTitle>
                    <CardDescription>Send announcements and updates to your members</CardDescription>
                  </div>
                  <Dialog open={isNotificationDialogOpen} onOpenChange={setIsNotificationDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-accent to-secondary text-white">
                        <Send className="w-4 h-4 mr-2" />
                        Send Notification
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Send Notification</DialogTitle>
                        <DialogDescription>Send a message to all club members</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="notification-title">Title</Label>
                          <Input id="notification-title" placeholder="Notification title" />
                        </div>
                        <div>
                          <Label htmlFor="notification-message">Message</Label>
                          <Textarea id="notification-message" placeholder="Your message..." rows={4} />
                        </div>
                        <div>
                          <Label htmlFor="notification-type">Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select notification type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="announcement">Announcement</SelectItem>
                              <SelectItem value="event">Event</SelectItem>
                              <SelectItem value="reminder">Reminder</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="notification-recipients">Recipients</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select recipients" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Members</SelectItem>
                              <SelectItem value="leadership">Leadership Team</SelectItem>
                              <SelectItem value="new">New Members</SelectItem>
                              <SelectItem value="active">Active Members</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button onClick={() => handleSendNotification({})} className="w-full">
                          Send Notification
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentNotifications.map((notification) => (
                    <Card key={notification.id} className="border bg-muted/30">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h4 className="font-semibold text-foreground">{notification.title}</h4>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {notification.sent}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {notification.recipients} recipients
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-destructive border-destructive hover:bg-destructive hover:text-white bg-transparent"
                            >
                              <Trash2 className="w-4 h-4" />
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
