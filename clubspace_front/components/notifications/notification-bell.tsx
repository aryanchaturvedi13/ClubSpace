"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getRecentNotifications, getNotificationStats, markNotificationAsRead } from "@/lib/notifications-data"
import { useState, useEffect } from "react"
import Link from "next/link"

interface NotificationBellProps {
  userId?: number
  userClubs?: number[]
}

export function NotificationBell({ userId = 1, userClubs = [] }: NotificationBellProps) {
  const [stats, setStats] = useState(getNotificationStats(userId, userClubs))
  const [recentNotifications, setRecentNotifications] = useState(getRecentNotifications(userId, userClubs))

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(getNotificationStats(userId, userClubs))
      setRecentNotifications(getRecentNotifications(userId, userClubs))
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [userId, userClubs])

  const handleNotificationClick = (notificationId: number) => {
    markNotificationAsRead(notificationId, userId)
    setStats(getNotificationStats(userId, userClubs))
    setRecentNotifications(getRecentNotifications(userId, userClubs))
  }

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const notificationDate = new Date(dateString)
    const diffInHours = Math.floor((now.getTime() - notificationDate.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "text-red-600"
      case "high":
        return "text-orange-600"
      case "normal":
        return "text-blue-600"
      case "low":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="w-5 h-5" />
          {stats.unread > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
            >
              {stats.unread > 99 ? "99+" : stats.unread}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuHeader className="p-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Notifications</h4>
            <Badge variant="secondary">{stats.unread} unread</Badge>
          </div>
        </DropdownMenuHeader>
        <DropdownMenuSeparator />

        {recentNotifications.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No notifications yet</p>
          </div>
        ) : (
          <>
            {recentNotifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="p-4 cursor-pointer hover:bg-muted/50"
                onClick={() => handleNotificationClick(notification.id)}
              >
                <div className="space-y-2 w-full">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          notification.readBy.includes(userId) ? "bg-gray-300" : "bg-primary"
                        }`}
                      />
                      <Badge variant="outline" className="text-xs">
                        {notification.clubName}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatTimeAgo(notification.createdAt)}</span>
                  </div>
                  <div>
                    <h5 className="font-medium text-sm line-clamp-1">{notification.title}</h5>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{notification.message}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={`text-xs ${getPriorityColor(notification.priority)}`}>
                      {notification.priority}
                    </Badge>
                    {notification.actionRequired && (
                      <Badge variant="secondary" className="text-xs">
                        Action Required
                      </Badge>
                    )}
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/notifications" className="p-4 text-center w-full">
                <Button variant="ghost" size="sm" className="w-full">
                  View All Notifications
                </Button>
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
