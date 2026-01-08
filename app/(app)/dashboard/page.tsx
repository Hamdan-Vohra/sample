"use client"
import Link from "next/link"
import { Plus, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AppHeader } from "@/components/app-header"
import { AdCard } from "@/components/ad-card"
import { useEffect, useState } from "react"
import { listProjects } from "@/lib/services/projects"

export default function DashboardPage() {
  const [ads, setAds] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const res = await listProjects()
        if (!mounted) return
        const projects = res?.projects || []
        // map projects to ad-like shape for existing AdCard
        const mapped = projects.map((p: any) => ({
          id: p.id,
          name: p.name,
          thumbnail: p?.thumbnail || '/placeholder-template.jpg',
          status: p?.status || 'draft',
          createdAt: p?.createdAt,
          updatedAt: p?.updatedAt,
          templateId: p?.templateId || null,
          aspectRatio: (p?.config?.aspectRatio as any) || '9:16',
        }))
        setAds(mapped)
      } catch (e) {
        console.error('Failed to load projects', e)
      } finally {
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])
  return (
    <>
      <AppHeader title="Dashboard" />
      <main className="flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-7xl">
          {/* Hero Section */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Welcome back, John</h2>
              <p className="text-muted-foreground">Create stunning social ads in minutes</p>
            </div>
            <div className="flex gap-2">
              <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent">
                <Link href="/templates">
                  <Plus className="h-4 w-4" />
                  Create from Template
                </Link>
              </Button>
              <Button asChild size="lg" className="gap-2">
                <Link href="/create/from-url">
                  <Globe className="h-4 w-4" />
                  Create from URL
                </Link>
              </Button>
            </div>
          </div>

          {/* Recent Ads Section */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium">Recent Ads</h3>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/ads">View all</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {ads.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
              {loading && <div className="col-span-full text-center text-sm text-muted-foreground">Loading recent ads...</div>}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border bg-card p-4">
              <p className="text-sm text-muted-foreground">Total Ads</p>
              <p className="text-2xl font-semibold">{ads.length}</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <p className="text-sm text-muted-foreground">Renders This Month</p>
              <p className="text-2xl font-semibold">156</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <p className="text-sm text-muted-foreground">Storage Used</p>
              <p className="text-2xl font-semibold">2.4 GB</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
