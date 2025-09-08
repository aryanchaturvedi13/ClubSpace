"use client"

import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Users, Calendar, Search, ArrowRight, Filter } from "lucide-react"
import { getAllClubs } from "@/lib/club-data"
import { useState } from "react"
import Link from "next/link"
import { AnimatedCard } from "@/components/ui/animated-card"
import { GradientButton } from "@/components/ui/gradient-button"

export default function ClubsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isSearching, setIsSearching] = useState(false)

  const clubs = getAllClubs()
  const categories = ["all", ...Array.from(new Set(clubs.map((club) => club.category)))]

  const filteredClubs = clubs.filter((club) => {
    const matchesSearch =
      club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || club.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSearch = (value: string) => {
    setIsSearching(true)
    setSearchTerm(value)
    setTimeout(() => setIsSearching(false), 300)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              Explore Clubs
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-150">
              Discover amazing clubs and societies that match your interests and passions
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-300">
          <div className="relative flex-1 max-w-md">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 transition-all duration-200 ${isSearching ? "animate-spin" : ""}`}
            />
            <Input
              placeholder="Search clubs..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 bg-card/50 transition-all duration-200 focus:scale-[1.02] focus:shadow-lg hover:shadow-md"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground mt-2 mr-2" />
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-200 hover:scale-105 animate-in fade-in-0 slide-in-from-right-4 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                    : "bg-transparent hover:bg-muted/50"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {category === "all" ? "All Categories" : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatedCard className="border-0 shadow-lg bg-card/80 backdrop-blur-sm" hoverScale={true} glowEffect={true}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform duration-200 hover:scale-110">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{clubs.length}</h3>
              <p className="text-sm text-muted-foreground">Active Clubs</p>
            </CardContent>
          </AnimatedCard>

          <AnimatedCard className="border-0 shadow-lg bg-card/80 backdrop-blur-sm" hoverScale={true} glowEffect={true}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform duration-200 hover:scale-110">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                {clubs.reduce((total, club) => total + club.memberCount, 0)}
              </h3>
              <p className="text-sm text-muted-foreground">Total Members</p>
            </CardContent>
          </AnimatedCard>

          <AnimatedCard className="border-0 shadow-lg bg-card/80 backdrop-blur-sm" hoverScale={true} glowEffect={true}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform duration-200 hover:scale-110">
                <Calendar className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                {clubs.reduce((total, club) => total + club.events.filter((e) => e.type === "upcoming").length, 0)}
              </h3>
              <p className="text-sm text-muted-foreground">Upcoming Events</p>
            </CardContent>
          </AnimatedCard>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club, index) => (
            <AnimatedCard
              key={club.id}
              className="border-0 shadow-lg bg-card/80 backdrop-blur-sm group animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
              hoverScale={true}
              glowEffect={true}
            >
              <div style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative overflow-hidden">
                  <img
                    src={club.coverImage || "/placeholder.svg"}
                    alt={club.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${club.colors.primary} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-foreground hover:bg-white transition-all duration-200 hover:scale-105">
                      {club.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 transform group-hover:translate-y-[-4px] transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-1">{club.name}</h3>
                    <p className="text-white/90 text-sm">{club.description}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{club.memberCount} members</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Est. {club.foundedYear}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-1">Meeting Schedule</h4>
                      <p className="text-sm text-muted-foreground">{club.meetingSchedule}</p>
                    </div>

                    <Link href={`/clubs/${club.slug}`}>
                      <GradientButton className="w-full">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </GradientButton>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-12 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No clubs found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
