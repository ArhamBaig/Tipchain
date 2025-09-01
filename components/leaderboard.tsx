"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreatorService } from "@/lib/creators"

interface LeaderboardProps {
  creatorAddress: string
  title?: string
  maxEntries?: number
}

export function Leaderboard({ creatorAddress, title = "Top Supporters", maxEntries = 10 }: LeaderboardProps) {
  const [topTippers, setTopTippers] = useState<Array<{ address: string; totalAmount: string; tipCount: number }>>([])

  useEffect(() => {
    const tippers = CreatorService.getTopTippers(creatorAddress)
    setTopTippers(tippers.slice(0, maxEntries))
  }, [creatorAddress, maxEntries])

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (topTippers.length === 0) {
    return (
      <Card className="glass-strong">
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>No tips received yet</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
            <p>Be the first to support this creator!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-strong">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>Showing top {topTippers.length} supporters</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {topTippers.map((tipper, index) => (
            <div
              key={tipper.address}
              className="glass p-4 rounded-lg flex items-center justify-between hover:border-primary/30 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                {/* Rank Badge */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0
                      ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
                      : index === 1
                        ? "bg-gradient-to-r from-gray-300 to-gray-500 text-black"
                        : index === 2
                          ? "bg-gradient-to-r from-amber-600 to-amber-800 text-white"
                          : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>

                {/* Tipper Info */}
                <div>
                  <div className="font-medium">{formatAddress(tipper.address)}</div>
                  <div className="text-sm text-muted-foreground">{tipper.tipCount} tips</div>
                </div>
              </div>

              {/* Amount */}
              <div className="text-right">
                <div className="text-lg font-bold text-primary">{Number.parseFloat(tipper.totalAmount).toFixed(4)}</div>
                <div className="text-sm text-muted-foreground">ETH</div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 pt-4 border-t border-border/20">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-secondary">
                {topTippers.reduce((sum, tipper) => sum + tipper.tipCount, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Tips</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {topTippers.reduce((sum, tipper) => sum + Number.parseFloat(tipper.totalAmount), 0).toFixed(4)}
              </div>
              <div className="text-sm text-muted-foreground">Total ETH</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
