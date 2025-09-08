"use client"

import type React from "react"
"use client"
import { supabase } from "@/lib/supabaseClient"

import { useState } from "react"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, GraduationCap, Shield, ArrowRight, Sparkles, Eye, EyeOff } from "lucide-react"
import { AnimatedCard } from "@/components/ui/animated-card"
import { GradientButton } from "@/components/ui/gradient-button"
import { LoadingSpinner } from "@/components/ui/loading-spinner"

export default function LoginPage() {
  const [userType, setUserType] = useState<"student" | "club-head" | "admin">("student")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage]= useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else setMessage("Logged in!")

    // Redirect based on user type
    if (userType === "admin") {
      window.location.href = "/admin/dashboard"
    } else if (userType === "club-head") {
      window.location.href = "/club-head/dashboard"
    } else {
      window.location.href = "/student/dashboard"
    }
  }

  const userTypeConfig = {
    student: {
      icon: GraduationCap,
      title: "Student Login",
      description: "Explore clubs, apply to join, and track your involvement",
      gradient: "from-primary/20 to-accent/20",
    },
    "club-head": {
      icon: Users,
      title: "Club Head Login",
      description: "Manage your club, events, and member applications",
      gradient: "from-accent/20 to-secondary/20",
    },
    admin: {
      icon: Shield,
      title: "Admin Login",
      description: "Oversee all clubs and approve new club applications",
      gradient: "from-secondary/20 to-primary/20",
    },
  }

  const currentConfig = userTypeConfig[userType]
  const IconComponent = currentConfig.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ClubSpace
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-md mx-auto lg:mx-0">
              Connecting college clubs and societies in one modern, interactive platform
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto lg:mx-0">
            <AnimatedCard className="border-2 hover:border-primary/50 transition-colors" hoverScale={true}>
              <CardContent className="p-4 text-center">
                <GraduationCap className="w-8 h-8 text-primary mx-auto mb-2 transition-transform duration-200 group-hover:scale-110" />
                <h3 className="font-semibold text-sm">Students</h3>
                <p className="text-xs text-muted-foreground">Explore & Join</p>
              </CardContent>
            </AnimatedCard>
            <AnimatedCard className="border-2 hover:border-accent/50 transition-colors" hoverScale={true}>
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2 transition-transform duration-200 group-hover:scale-110" />
                <h3 className="font-semibold text-sm">Club Heads</h3>
                <p className="text-xs text-muted-foreground">Manage & Grow</p>
              </CardContent>
            </AnimatedCard>
            <AnimatedCard className="border-2 hover:border-secondary/50 transition-colors" hoverScale={true}>
              <CardContent className="p-4 text-center">
                <Shield className="w-8 h-8 text-secondary mx-auto mb-2 transition-transform duration-200 group-hover:scale-110" />
                <h3 className="font-semibold text-sm">Admins</h3>
                <p className="text-xs text-muted-foreground">Oversee & Approve</p>
              </CardContent>
            </AnimatedCard>
          </div>
        </div>

        {/* Right side - Login Form */}
        <AnimatedCard
          className="w-full max-w-md mx-auto shadow-2xl border-0 bg-card/80 backdrop-blur-sm"
          hoverScale={false}
          glowEffect={true}
        >
          <CardHeader className="space-y-4">
            <div
              className={`w-full h-24 bg-gradient-to-r ${currentConfig.gradient} rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg`}
            >
              <IconComponent className="w-12 h-12 text-primary transition-transform duration-200 hover:scale-110" />
            </div>
            <div className="text-center">
              <CardTitle className="text-2xl font-bold">{currentConfig.title}</CardTitle>
              <CardDescription className="text-sm mt-2">{currentConfig.description}</CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <Tabs value={userType} onValueChange={(value) => setUserType(value as any)} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="student" className="text-xs transition-all duration-200 hover:scale-105">
                  Student
                </TabsTrigger>
                <TabsTrigger value="club-head" className="text-xs transition-all duration-200 hover:scale-105">
                  Club Head
                </TabsTrigger>
                <TabsTrigger value="admin" className="text-xs transition-all duration-200 hover:scale-105">
                  Admin
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-input/50 transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    className="bg-input/50 pr-10 transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <GradientButton onClick={handleLogin} disabled={isLoading} className="w-full font-semibold py-2.5">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <LoadingSpinner size="sm" />
                    <span>Signing In...</span>
                  </div>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </GradientButton>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <button className="text-primary hover:underline font-medium transition-all duration-200 hover:scale-105 inline-block">
                Contact your admin
              </button>
            </div>
          </CardContent>
        </AnimatedCard>
      </div>
    </div>
  )
}
