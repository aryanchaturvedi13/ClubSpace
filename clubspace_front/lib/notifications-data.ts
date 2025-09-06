export interface Notification {
  id: number
  title: string
  message: string
  type: "announcement" | "event" | "reminder" | "urgent" | "application" | "form"
  priority: "low" | "normal" | "high" | "urgent"
  clubId: number
  clubName: string
  senderId: number
  senderName: string
  senderRole: string
  recipients: "all" | "leadership" | "new" | "active" | number[]
  createdAt: string
  readBy: number[]
  actionRequired: boolean
  actionText?: string
  actionUrl?: string
  expiresAt?: string
  attachments?: {
    id: number
    name: string
    type: "form" | "document" | "image"
    url: string
  }[]
}

export interface NotificationStats {
  total: number
  unread: number
  byPriority: {
    urgent: number
    high: number
    normal: number
    low: number
  }
  byType: {
    announcement: number
    event: number
    reminder: number
    urgent: number
    application: number
    form: number
  }
}

// Mock notifications data
export const notificationsData: Notification[] = [
  {
    id: 1,
    title: "Weekly Dance Practice - Tomorrow 4 PM",
    message:
      "Don't forget about our weekly practice session tomorrow at 4 PM in Dance Studio A. We'll be working on the competition routine for the inter-college championship. Please bring your dance shoes and water bottle.",
    type: "event",
    priority: "normal",
    clubId: 2,
    clubName: "Dance Club",
    senderId: 1,
    senderName: "Priya Sharma",
    senderRole: "Captain",
    recipients: "all",
    createdAt: "2024-01-16T10:30:00Z",
    readBy: [1, 3, 5],
    actionRequired: false,
  },
  {
    id: 2,
    title: "React Workshop Registration Open",
    message:
      "Join us for an intensive React development workshop this Friday at 6 PM in the Computer Lab. This is a hands-on session where you'll build a complete web application. Bring your laptops and be ready to code!",
    type: "announcement",
    priority: "high",
    clubId: 5,
    clubName: "Tech Club",
    senderId: 2,
    senderName: "Alex Kim",
    senderRole: "President",
    recipients: "all",
    createdAt: "2024-01-15T14:20:00Z",
    readBy: [2, 4],
    actionRequired: true,
    actionText: "Register Now",
    actionUrl: "/events/react-workshop/register",
  },
  {
    id: 3,
    title: "Competition Team Auditions Next Week",
    message:
      "Auditions for the inter-college dance competition team will be held next Monday at 5 PM. Prepare a 2-minute routine in any style. This is your chance to represent our college!",
    type: "announcement",
    priority: "high",
    clubId: 2,
    clubName: "Dance Club",
    senderId: 1,
    senderName: "Priya Sharma",
    senderRole: "Captain",
    recipients: "all",
    createdAt: "2024-01-14T16:45:00Z",
    readBy: [1, 2],
    actionRequired: true,
    actionText: "Sign Up for Auditions",
    actionUrl: "/events/competition-auditions/signup",
  },
  {
    id: 4,
    title: "Hackathon Team Registration Deadline",
    message:
      "Reminder: The deadline for hackathon team registration is February 25th. Our 48-hour hackathon starts March 1st. Form your teams of 3-4 members and register before it's too late!",
    type: "reminder",
    priority: "urgent",
    clubId: 5,
    clubName: "Tech Club",
    senderId: 2,
    senderName: "Alex Kim",
    senderRole: "President",
    recipients: "all",
    createdAt: "2024-01-13T09:15:00Z",
    readBy: [],
    actionRequired: true,
    actionText: "Register Team",
    actionUrl: "/events/hackathon/register",
    expiresAt: "2024-02-25T23:59:59Z",
  },
  {
    id: 5,
    title: "New Member Orientation - Music Club",
    message:
      "Welcome to the Music Club! Please attend our orientation session this Saturday at 3 PM in the Music Room. We'll introduce you to our activities, upcoming events, and help you get started.",
    type: "application",
    priority: "high",
    clubId: 3,
    clubName: "Music Club",
    senderId: 3,
    senderName: "Ryan Martinez",
    senderRole: "Band Leader",
    recipients: "new",
    createdAt: "2024-01-14T11:30:00Z",
    readBy: [6],
    actionRequired: false,
  },
  {
    id: 6,
    title: "Volunteer Form for Annual Sports Day",
    message:
      "We need volunteers for the Annual Sports Day event on March 22nd. Please fill out the volunteer form if you're interested in helping with event organization, registration, or coordination.",
    type: "form",
    priority: "normal",
    clubId: 4,
    clubName: "Sports Club",
    senderId: 4,
    senderName: "Marcus Johnson",
    senderRole: "Captain",
    recipients: "all",
    createdAt: "2024-01-12T13:20:00Z",
    readBy: [1, 2, 3],
    actionRequired: true,
    actionText: "Fill Volunteer Form",
    actionUrl: "/forms/sports-day-volunteer",
    attachments: [
      {
        id: 1,
        name: "Volunteer Information Form",
        type: "form",
        url: "/forms/sports-day-volunteer.pdf",
      },
    ],
  },
  {
    id: 7,
    title: "Emergency: Practice Session Cancelled",
    message:
      "Due to unforeseen circumstances, today's practice session has been cancelled. We'll resume our regular schedule next week. Stay tuned for updates.",
    type: "urgent",
    priority: "urgent",
    clubId: 2,
    clubName: "Dance Club",
    senderId: 1,
    senderName: "Priya Sharma",
    senderRole: "Captain",
    recipients: "all",
    createdAt: "2024-01-16T15:45:00Z",
    readBy: [],
    actionRequired: false,
  },
  {
    id: 8,
    title: "Photography Exhibition Planning Meeting",
    message:
      "All photography club members are invited to attend the planning meeting for our upcoming exhibition. We'll discuss themes, venue, and timeline. Your creative input is valuable!",
    type: "announcement",
    priority: "normal",
    clubId: 6,
    clubName: "Photography Club",
    senderId: 5,
    senderName: "Sarah Johnson",
    senderRole: "President",
    recipients: "all",
    createdAt: "2024-01-11T10:00:00Z",
    readBy: [1, 2, 3, 4, 5],
    actionRequired: false,
  },
]

export function getNotificationsByClub(clubId: number): Notification[] {
  return notificationsData.filter((notification) => notification.clubId === clubId)
}

export function getNotificationsByRecipient(userId: number, userClubs: number[]): Notification[] {
  if (!userClubs || !Array.isArray(userClubs)) {
    return []
  }

  return notificationsData.filter(
    (notification) =>
      userClubs.includes(notification.clubId) &&
      (notification.recipients === "all" ||
        notification.recipients === "active" ||
        (Array.isArray(notification.recipients) && notification.recipients.includes(userId))),
  )
}

export function getUnreadNotifications(userId: number, userClubs: number[]): Notification[] {
  if (!userClubs || !Array.isArray(userClubs)) {
    return []
  }

  return getNotificationsByRecipient(userId, userClubs).filter((notification) => !notification.readBy.includes(userId))
}

export function getNotificationStats(userId: number, userClubs: number[]): NotificationStats {
  if (!userClubs || !Array.isArray(userClubs)) {
    return {
      total: 0,
      unread: 0,
      byPriority: { urgent: 0, high: 0, normal: 0, low: 0 },
      byType: { announcement: 0, event: 0, reminder: 0, urgent: 0, application: 0, form: 0 },
    }
  }

  const userNotifications = getNotificationsByRecipient(userId, userClubs)
  const unreadNotifications = getUnreadNotifications(userId, userClubs)

  return {
    total: userNotifications.length,
    unread: unreadNotifications.length,
    byPriority: {
      urgent: unreadNotifications.filter((n) => n.priority === "urgent").length,
      high: unreadNotifications.filter((n) => n.priority === "high").length,
      normal: unreadNotifications.filter((n) => n.priority === "normal").length,
      low: unreadNotifications.filter((n) => n.priority === "low").length,
    },
    byType: {
      announcement: unreadNotifications.filter((n) => n.type === "announcement").length,
      event: unreadNotifications.filter((n) => n.type === "event").length,
      reminder: unreadNotifications.filter((n) => n.type === "reminder").length,
      urgent: unreadNotifications.filter((n) => n.type === "urgent").length,
      application: unreadNotifications.filter((n) => n.type === "application").length,
      form: unreadNotifications.filter((n) => n.type === "form").length,
    },
  }
}

export function markNotificationAsRead(notificationId: number, userId: number): void {
  const notification = notificationsData.find((n) => n.id === notificationId)
  if (notification && !notification.readBy.includes(userId)) {
    notification.readBy.push(userId)
  }
}

export function getRecentNotifications(userId: number, userClubs: number[], limit = 5): Notification[] {
  if (!userClubs || !Array.isArray(userClubs)) {
    return []
  }

  return getNotificationsByRecipient(userId, userClubs)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}
