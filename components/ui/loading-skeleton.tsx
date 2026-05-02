"use client"

import { cn } from "@/lib/utils"

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-muted",
        className
      )}
    />
  )
}

export function CropCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
      <Skeleton className="h-32 w-full rounded-none" />
      <div className="p-4">
        <Skeleton className="mb-2 h-6 w-3/4" />
        <Skeleton className="mb-2 h-8 w-1/2" />
        <Skeleton className="mb-2 h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="border-t border-border p-4">
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}

export function WeatherCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card p-6 shadow-lg">
      <Skeleton className="mb-4 h-6 w-1/3" />
      <div className="flex items-center gap-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="flex-1">
          <Skeleton className="mb-2 h-10 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
      </div>
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-16 pt-8">
        <div className="mx-auto max-w-7xl">
          <Skeleton className="mb-2 h-10 w-2/3 bg-primary-foreground/20" />
          <Skeleton className="h-6 w-1/2 bg-primary-foreground/20" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="-mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-4 shadow-lg">
              <Skeleton className="mb-2 h-12 w-12 rounded-xl" />
              <Skeleton className="mb-1 h-8 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <WeatherCardSkeleton />
          <WeatherCardSkeleton />
        </div>
      </div>
    </div>
  )
}

export function MarketplaceSkeleton() {
  return (
    <div className="min-h-screen pb-8">
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-8 pt-6">
        <div className="mx-auto max-w-7xl">
          <Skeleton className="mb-2 h-8 w-1/3 bg-primary-foreground/20" />
          <Skeleton className="h-5 w-1/2 bg-primary-foreground/20" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="-mt-4 mb-6 flex gap-3">
          <Skeleton className="h-12 flex-1" />
          <Skeleton className="h-12 w-12" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <CropCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
