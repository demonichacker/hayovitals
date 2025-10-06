"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Activity, Shield, Zap, Bell, Users, BarChart3, Lock, Clock, CheckCircle2, TrendingUp } from "lucide-react"
import { isAuthenticated } from "@/lib/storage"
import LoaderSpinner from "@/components/loader-spinner"
import { AnimatedStat } from "@/components/animated-stat"
import Image from "next/image"

export default function LandingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
    }
  }, [router])

  if (loading) {
    return <LoaderSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-teal-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-teal-200/50 bg-white/80 backdrop-blur-sm dark:border-teal-900/50 dark:bg-slate-900/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">HayoVitals</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <Button variant="ghost" onClick={() => router.push("/login")}>
              Login
            </Button>
            <Button onClick={() => router.push("/signup")}>Get Started</Button>
          </div>
          <div className="sm:hidden">
            <Button variant="outline" size="sm" onClick={() => router.push("/signup")}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/60 px-4 py-2 text-sm font-medium text-teal-700 backdrop-blur-sm dark:border-teal-800 dark:bg-slate-800/60 dark:text-teal-400">
            <Shield className="h-4 w-4" />
            HIPAA Compliant & Secure
          </div>

          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Monitor patients remotely,{" "}
            <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-blue-400">
              in real time
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg md:text-xl">
            Advanced remote patient monitoring that helps healthcare providers track vital signs, receive instant
            alerts, and deliver better care from anywhere.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => router.push("/signup")}>
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Request Demo
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative mx-auto mt-12 aspect-video max-w-4xl overflow-hidden rounded-2xl border border-teal-200 bg-white shadow-2xl dark:border-teal-800 dark:bg-slate-800">
            <Image
              src="/modern-medical-dashboard-with-patient-vitals-chart.jpg"
              alt="HayoVitals Dashboard Preview"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-teal-200/50 bg-white/60 backdrop-blur-sm py-12 dark:border-teal-900/50 dark:bg-slate-900/60">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <AnimatedStat value="10K+" label="Patients Monitored" />
            <AnimatedStat value="500+" label="Healthcare Providers" />
            <AnimatedStat value="99.9%" label="Uptime Reliability" />
            <AnimatedStat value="24/7" label="Real-Time Monitoring" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to monitor patient health
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Real-Time Monitoring</h3>
              <p className="text-muted-foreground">
                Track heart rate, SpO2, temperature, and more with live updates every 5 seconds.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
                <Bell className="h-6 w-6 text-amber-600 dark:text-amber-500" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Intelligent Alerts</h3>
              <p className="text-muted-foreground">
                Receive instant notifications when patient vitals exceed customizable thresholds.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                <Zap className="h-6 w-6 text-blue-600 dark:text-blue-500" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Visualize trends and patterns with comprehensive charts and historical data analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white/60 backdrop-blur-sm py-20 dark:bg-slate-900/60">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-foreground md:text-4xl">How HayoVitals Works</h2>
            <p className="mb-12 text-center text-lg text-muted-foreground">
              Get started in minutes with our simple three-step process
            </p>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="relative">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  1
                </div>
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">Connect Devices</h3>
                <p className="text-muted-foreground">
                  Pair wearable devices with your patients. Compatible with major health monitoring devices and sensors.
                </p>
              </div>

              <div className="relative">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  2
                </div>
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">Monitor in Real-Time</h3>
                <p className="text-muted-foreground">
                  View live vitals on your dashboard. Set custom thresholds and receive instant alerts for anomalies.
                </p>
              </div>

              <div className="relative">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  3
                </div>
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">Deliver Better Care</h3>
                <p className="text-muted-foreground">
                  Make informed decisions with comprehensive analytics and historical data at your fingertips.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
            Why Healthcare Providers Choose HayoVitals
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/10">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Reduce Hospital Readmissions</h3>
                <p className="text-sm text-muted-foreground">
                  Early detection of health deterioration helps prevent emergency situations and costly readmissions.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Scale Your Practice</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor more patients efficiently without compromising quality of care or increasing staff.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Improve Patient Outcomes</h3>
                <p className="text-sm text-muted-foreground">
                  Proactive monitoring and timely interventions lead to better health outcomes and patient satisfaction.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Save Time & Resources</h3>
                <p className="text-sm text-muted-foreground">
                  Automated monitoring and intelligent alerts reduce manual check-ins and administrative burden.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Data-Driven Decisions</h3>
                <p className="text-sm text-muted-foreground">
                  Access comprehensive analytics and historical trends to make informed clinical decisions.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">Enterprise-Grade Security</h3>
                <p className="text-sm text-muted-foreground">
                  HIPAA compliant with end-to-end encryption, ensuring patient data is always protected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white/60 backdrop-blur-sm py-20 dark:bg-slate-900/60">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
              Trusted by Healthcare Professionals
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">
                  "HayoVitals has transformed how we care for our chronic disease patients. The real-time alerts have
                  helped us prevent several emergency situations."
                </p>
                <div className="font-semibold text-card-foreground">Dr. Sarah Chen</div>
                <div className="text-sm text-muted-foreground">Cardiologist, Metro Health</div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">
                  "The analytics dashboard gives us insights we never had before. We can now identify trends and
                  intervene proactively."
                </p>
                <div className="font-semibold text-card-foreground">Dr. Michael Rodriguez</div>
                <div className="text-sm text-muted-foreground">Chief Medical Officer, CareFirst</div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">
                  "Easy to use and incredibly reliable. Our patients love the peace of mind, and we love the efficiency
                  it brings to our practice."
                </p>
                <div className="font-semibold text-card-foreground">Dr. Emily Thompson</div>
                <div className="text-sm text-muted-foreground">Family Medicine, Wellness Clinic</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-blue-50 p-12 text-center dark:border-teal-800 dark:from-teal-950 dark:to-blue-950">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Ready to Transform Patient Care?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join hundreds of healthcare providers using HayoVitals to deliver better outcomes.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => router.push("/signup")}>
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Schedule a Demo
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-6 sm:py-8">
        <div className="container mx-auto px-4 text-center text-xs sm:text-sm text-muted-foreground">
          <p className="mb-2 font-semibold text-amber-600 dark:text-amber-500">
            ⚠️ Security Disclaimer: Demo purposes only - Not for real patient use
          </p>
          <p>&copy; 2025 HayoVitals. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
