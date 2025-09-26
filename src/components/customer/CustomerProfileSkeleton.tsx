'use client'

function SkeletonBox({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
  )
}

function HeaderSkeleton() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <SkeletonBox className="w-6 h-6" />
          <div className="flex items-center space-x-4">
            <SkeletonBox className="w-16 h-16 rounded-2xl" />
            <div>
              <SkeletonBox className="w-48 h-6 mb-2" />
              <div className="flex items-center space-x-4">
                <SkeletonBox className="w-32 h-4" />
                <SkeletonBox className="w-24 h-4" />
                <SkeletonBox className="w-20 h-6 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <SkeletonBox className="w-24 h-9 rounded-lg" />
          <SkeletonBox className="w-32 h-9 rounded-lg" />
          <SkeletonBox className="w-20 h-9 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

function TabsSkeleton() {
  return (
    <div className="border-b border-gray-200 bg-white">
      <nav className="flex space-x-0 px-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="px-6 py-4">
            <SkeletonBox className="w-24 h-5" />
          </div>
        ))}
      </nav>
    </div>
  )
}

function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <SkeletonBox className="w-32 h-6" />
        <SkeletonBox className="w-8 h-8 rounded-lg" />
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i}>
            <SkeletonBox className="w-20 h-4 mb-1" />
            <SkeletonBox className="w-full h-5" />
          </div>
        ))}
      </div>
    </div>
  )
}

function FinancialCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <SkeletonBox className="w-12 h-12 rounded-2xl bg-white/20" />
            <SkeletonBox className="w-16 h-4 bg-white/20" />
          </div>
          <SkeletonBox className="w-20 h-8 mb-1 bg-white/20" />
          <SkeletonBox className="w-24 h-4 bg-white/20" />
        </div>
      ))}
    </div>
  )
}

function ContentSkeleton() {
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
          
          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <FinancialCardsSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CustomerProfileSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar Skeleton */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <SkeletonBox className="w-8 h-8" />
            <SkeletonBox className="w-32 h-6" />
          </div>
          <div className="flex items-center space-x-4">
            <SkeletonBox className="w-8 h-8 rounded-full" />
            <SkeletonBox className="w-24 h-6" />
          </div>
        </div>
      </div>

      {/* Header Skeleton */}
      <HeaderSkeleton />

      {/* Tabs Skeleton */}
      <TabsSkeleton />

      {/* Content Skeleton */}
      <ContentSkeleton />
    </div>
  )
}
