"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Bell, AlertTriangle, Calendar, FileText } from "lucide-react"
import type { Notification } from "@/lib/notifications-data"

interface NotificationToastProps {
  notification: Notification
  onDismiss: () => void
  onAction?: () => void
}

export function NotificationToast({ notification, onDismiss, onAction }: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onDismiss, 300) // Wait for animation to complete
    }, 5000) // Auto-dismiss after 5 seconds

    return () => clearTimeout(timer)
  }, [onDismiss])

  const getIcon = () => {
    switch (notification.type) {
      case "urgent":
        return AlertTriangle
      case "event":
        return Calendar
      case "form":
        return FileText
      default:
        return Bell
    }
  }

  const getColorScheme = () => {
    switch (notification.priority) {
      case "urgent":
        return "border-red-500 bg-red-50"
      case "high":
        return "border-orange-500 bg-orange-50"
      default:
        return "border-primary bg-primary/5"
    }
  }

  const IconComponent = getIcon()

  return (
    <div
      className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <Card className={`w-96 border-l-4 ${getColorScheme()} shadow-lg`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
              <IconComponent className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  {notification.clubName}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsVisible(false)
                    setTimeout(onDismiss, 300)
                  }}
                  className="h-6 w-6 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <h4 className="font-semibold text-sm text-foreground">{notification.title}</h4>
              <p className="text-xs text-muted-foreground line-clamp-2">{notification.message}</p>
              {notification.actionRequired && onAction && (
                <Button
                  size="sm"
                  onClick={onAction}
                  className="w-full bg-gradient-to-r from-primary to-accent text-white"
                >
                  {notification.actionText}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
