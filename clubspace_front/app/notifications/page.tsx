"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Search, Clock, AlertTriangle, CheckCircle, FileText, Calendar, Users, ExternalLink } from "lucide-react"
import {
  getNotificationsByRecipient,
  getNotificationStats,
  markNotificationAsRead,
  type Notification,
} from "@/lib/notifications-data"
import { useState, useEffect } from "react"

export default function NotificationsPage() {
  // Mock user data - in real app, this would come from auth context
  const userId = 1
  const userClubs = [1, 2, 3, 4, 5]

  const [selectedTab, setSelectedTab] = useState("all")
  const [selectedClub, setSelectedClub] = useState("all")
  const [selectedPriority, setSelectedPriority] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [stats, setStats] = useState(getNotificationStats(userId, userClubs))

  useEffect(() => {
    const allNotifications = getNotificationsByRecipient(userId, userClubs)
    setNotifications(allNotifications)
    setStats(getNotificationStats(userId, userClubs))
  }, [userId, userClubs])

  const filteredNotifications = notifications.filter((notification) => {
    const matchesTab =
      selectedTab === "all" ||
      (selectedTab === "unread" && !notification.readBy.includes(userId)) ||
      (selectedTab === "action" && notification.actionRequired) ||
      notification.type === selectedTab

    const matchesClub = selectedClub === "all" || notification.clubId.toString() === selectedClub
    const matchesPriority = selectedPriority === "all" || notification.priority === selectedPriority
    const matchesSearch =
      searchTerm === "" ||
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.clubName.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesTab && matchesClub && matchesPriority && matchesSearch
  })

  const handleMarkAsRead = (notificationId: number) => {
    markNotificationAsRead(notificationId, userId)
    setNotifications(getNotificationsByRecipient(userId, userClubs))
    setStats(getNotificationStats(userId, userClubs))
  }

  const handleMarkAllAsRead = () => {
    filteredNotifications.forEach((notification) => {
      if (!notification.readBy.includes(userId)) {
        markNotificationAsRead(notification.id, userId)
      }
    })
    setNotifications(getNotificationsByRecipient(userId, userClubs))
    setStats(getNotificationStats(userId, userClubs))
  }

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const notificationDate = new Date(dateString)
    const diffInHours = Math.floor((now.getTime() - notificationDate.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    const diffInWeeks = Math.floor(diffInDays / 7)
    return `${diffInWeeks}w ago`
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "event":
        return Calendar
      case "announcement":
        return Bell
      case "reminder":
        return Clock
      case "urgent":
        return AlertTriangle
      case "application":
        return CheckCircle
      case "form":
        return FileText
      default:
        return Bell
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-red-500 bg-red-50"
      case "high":
        return "border-orange-500 bg-orange-50"
      case "normal":
        return "border-blue-500 bg-blue-50"
      case "low":
        return "border-gray-500 bg-gray-50"
      default:
        return "border-gray-500 bg-gray-50"
    }
  }

  const uniqueClubs = Array.from(new Set(notifications.map((n) => ({ id: n.clubId, name: n.clubName }))))

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground">Stay updated with your club activities and announcements</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleMarkAllAsRead} className="bg-transparent">
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark All Read
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                </div>
                <Bell className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Unread</p>
                  <p className="text-2xl font-bold text-foreground">{stats.unread}</p>
                </div>
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Urgent</p>
                  <p className="text-2xl font-bold text-foreground">{stats.byPriority.urgent}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Action Required</p>
                  <p className="text-2xl font-bold text-foreground">
                    {notifications.filter((n) => n.actionRequired && !n.readBy.includes(userId)).length}
                  </p>
                </div>
                <FileText className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>

              <Select value={selectedClub} onValueChange={setSelectedClub}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by club" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Clubs</SelectItem>
                  {uniqueClubs.map((club) => (
                    <SelectItem key={club.id} value={club.id.toString()}>
                      {club.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-fit">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="action">Action Required</TabsTrigger>
            <TabsTrigger value="event">Events</TabsTrigger>
            <TabsTrigger value="announcement">Announcements</TabsTrigger>
            <TabsTrigger value="urgent">Urgent</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <Bell className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No notifications found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || selectedClub !== "all" || selectedPriority !== "all"
                      ? "Try adjusting your filters or search terms"
                      : "You're all caught up! No new notifications at the moment."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredNotifications.map((notification) => {
                const IconComponent = getNotificationIcon(notification.type)
                const isUnread = !notification.readBy.includes(userId)

                return (
                  <Card
                    key={notification.id}
                    className={`border-0 shadow-lg bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 ${
                      isUnread ? "border-l-4 border-l-primary" : ""
                    } ${notification.priority === "urgent" ? getPriorityColor(notification.priority) : ""}`}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                isUnread ? "bg-primary/20" : "bg-muted"
                              }`}
                            >
                              <IconComponent
                                className={`w-5 h-5 ${isUnread ? "text-primary" : "text-muted-foreground"}`}
                              />
                            </div>
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant="outline" className="text-xs">
                                  {notification.clubName}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    notification.priority === "urgent"
                                      ? "text-red-600 border-red-600"
                                      : notification.priority === "high"
                                        ? "text-orange-600 border-orange-600"
                                        : "text-muted-foreground"
                                  }`}
                                >
                                  {notification.priority}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {notification.type}
                                </Badge>
                                {isUnread && <Badge className="text-xs bg-primary">New</Badge>}
                              </div>
                              <h3
                                className={`text-lg font-semibold ${
                                  isUnread ? "text-foreground" : "text-muted-foreground"
                                }`}
                              >
                                {notification.title}
                              </h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">{notification.message}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {notification.senderName} ({notification.senderRole})
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatTimeAgo(notification.createdAt)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {isUnread && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleMarkAsRead(notification.id)}
                                className="bg-transparent"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Mark Read
                              </Button>
                            )}
                          </div>
                        </div>

                        {notification.actionRequired && (
                          <div className="flex gap-3 pt-2 border-t">
                            <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-white">
                              {notification.actionText}
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        )}

                        {notification.attachments && notification.attachments.length > 0 && (
                          <div className="pt-2 border-t">
                            <h4 className="text-sm font-medium text-foreground mb-2">Attachments</h4>
                            <div className="flex gap-2">
                              {notification.attachments.map((attachment) => (
                                <Button key={attachment.id} variant="outline" size="sm" className="bg-transparent">
                                  <FileText className="w-4 h-4 mr-2" />
                                  {attachment.name}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
