"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Users,
  Calendar,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Clock,
  Trophy,
  CheckCircle,
  ArrowLeft,
  UserPlus,
} from "lucide-react"
import { getClubBySlug } from "@/lib/club-data"
import { notFound } from "next/navigation"
import Link from "next/link"

interface ClubPageProps {
  params: {
    slug: string
  }
}

export default function ClubPage({ params }: ClubPageProps) {
  const club = getClubBySlug(params.slug)

  if (!club) {
    notFound()
  }

  const upcomingEvents = club.events.filter((event) => event.type === "upcoming")
  const pastEvents = club.events.filter((event) => event.type === "past")

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Hero Section */}
      <div className="relative">
        <div className="h-96 overflow-hidden">
          <img src={club.coverImage || "/placeholder.svg"} alt={club.name} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-r ${club.colors.primary} opacity-70`} />
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <Link href="/clubs">
                <Button variant="ghost" className="text-white hover:bg-white/20 mb-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Clubs
                </Button>
              </Link>

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={club.logo || "/placeholder.svg"}
                  alt={`${club.name} logo`}
                  className="w-16 h-16 rounded-lg bg-white/10 backdrop-blur-sm p-2"
                />
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{club.name}</h1>
                  <p className="text-xl text-white/90">{club.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-white/90">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{club.memberCount} members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Founded {club.foundedYear}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{club.meetingSchedule}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>About {club.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{club.longDescription}</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-primary" />
                      Achievements
                    </h4>
                    <ul className="space-y-2">
                      {club.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <UserPlus className="w-4 h-4 text-accent" />
                      Requirements
                    </h4>
                    <ul className="space-y-2">
                      {club.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events Section */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Events & Activities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {upcomingEvents.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">Upcoming Events</h4>
                    <div className="space-y-4">
                      {upcomingEvents.map((event) => (
                        <div key={event.id} className="p-4 border rounded-lg bg-muted/30">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <h5 className="font-semibold text-foreground">{event.title}</h5>
                              <p className="text-sm text-muted-foreground">{event.description}</p>
                              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {event.date}
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {event.time}
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {event.location}
                                </div>
                              </div>
                            </div>
                            {event.registrationRequired && (
                              <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-white">
                                Register
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {pastEvents.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">Past Events</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {pastEvents.map((event) => (
                        <div key={event.id} className="p-3 border rounded-lg bg-muted/20">
                          <h5 className="font-medium text-foreground text-sm">{event.title}</h5>
                          <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Members Section */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  Club Leadership
                </CardTitle>
                <CardDescription>Meet the team leading {club.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {club.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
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
                          {member.course} • {member.year}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center space-y-4">
                <div
                  className={`w-16 h-16 ${club.colors.gradient} rounded-full flex items-center justify-center mx-auto`}
                >
                  <UserPlus className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">Join {club.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Ready to be part of our community? Apply now and start your journey with us.
                  </p>
                </div>
                <Button className="w-full bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90">
                  Apply to Join
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{club.contactEmail}</span>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Follow Us</h4>
                  <div className="flex gap-2">
                    {club.socialLinks.instagram && (
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Instagram className="w-4 h-4" />
                      </Button>
                    )}
                    {club.socialLinks.facebook && (
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Facebook className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <Badge variant="outline">{club.category}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Members</span>
                  <span className="text-sm font-semibold text-foreground">{club.memberCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Founded</span>
                  <span className="text-sm font-semibold text-foreground">{club.foundedYear}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Upcoming Events</span>
                  <span className="text-sm font-semibold text-foreground">{upcomingEvents.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
