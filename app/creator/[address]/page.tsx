"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { CreatorService, type Creator, type Tip } from "@/lib/creators"
import { Leaderboard } from "@/components/leaderboard"
import Link from "next/link"
import { useWeb3Store } from "@/stores/web3-store"

export default function CreatorDashboard() {
  const params = useParams()
  const { wallet } = useWeb3Store()
  const { toast } = useToast()

  const [creator, setCreator] = useState<Creator | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [isOwner, setIsOwner] = useState(false)

  const creatorAddress = params.address as string

  useEffect(() => {
    if (creatorAddress) {
      const foundCreator = CreatorService.getCreator(creatorAddress)
      setCreator(foundCreator)

      const creatorTips = CreatorService.getCreatorTips(creatorAddress)
      setTips(creatorTips.reverse()) // Most recent first

      // Check if current wallet is the creator
      if (wallet && foundCreator) {
        setIsOwner(wallet.address.toLowerCase() === foundCreator.address.toLowerCase())
      }
    }
  }, [creatorAddress, wallet])

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const copyShareLink = () => {
    const shareUrl = `${window.location.origin}/tip/${creatorAddress}`
    navigator.clipboard.writeText(shareUrl)
    toast({
      title: "Link Copied!",
      description: "Share this link to receive tips",
    })
  }

  const getRecentTips = () => {
    return tips.slice(0, 10) // Show last 10 tips
  }

  const getTipStats = () => {
    const last7Days = tips.filter((tip) => {
      const tipDate = new Date(tip.timestamp)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return tipDate >= weekAgo
    })

    const last30Days = tips.filter((tip) => {
      const tipDate = new Date(tip.timestamp)
      const monthAgo = new Date()
      monthAgo.setDate(monthAgo.getDate() - 30)
      return tipDate >= monthAgo
    })

    return {
      last7Days: {
        count: last7Days.length,
        amount: last7Days.reduce((sum, tip) => sum + Number.parseFloat(tip.amount), 0),
      },
      last30Days: {
        count: last30Days.length,
        amount: last30Days.reduce((sum, tip) => sum + Number.parseFloat(tip.amount), 0),
      },
    }
  }

  if (!creator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 flex items-center justify-center p-4">
        <Card className="glass-strong max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Creator Not Found</CardTitle>
            <CardDescription>This creator profile doesn't exist or hasn't been registered yet</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Button asChild className="w-full">
              <Link href="/explore">Browse Creators</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/">Go Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const stats = getTipStats()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      {/* Navigation */}
      <nav className="glass-strong border-b border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                TipChain
              </h1>
            </Link>
            <div className="flex items-center gap-4">
              <Button asChild variant="outline" size="sm">
                <Link href="/explore">Browse Creators</Link>
              </Button>
              {!isOwner && (
                <Button asChild size="sm">
                  <Link href={`/tip/${creatorAddress}`}>Send Tip</Link>
                </Button>
              )}
              {wallet && (
                <div className="glass px-4 py-2 rounded-lg">
                  <div className="text-sm font-medium">{wallet.ensName || formatAddress(wallet.address)}</div>
                  <div className="text-xs text-muted-foreground">
                    {Number.parseFloat(wallet.balance).toFixed(4)} ETH
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl font-bold text-white">{creator.displayName.charAt(0).toUpperCase()}</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">{creator.displayName}</h1>
          <p className="text-lg text-muted-foreground mb-4">{creator.ensName || formatAddress(creator.address)}</p>
          {isOwner && (
            <div className="flex justify-center gap-4">
              <Button onClick={copyShareLink} variant="outline" className="bg-transparent">
                Copy Share Link
              </Button>
              <Button asChild>
                <Link href={`/tip/${creatorAddress}`}>Preview Tip Page</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-strong">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Earned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{creator.totalTipsReceived} ETH</div>
            </CardContent>
          </Card>

          <Card className="glass-strong">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{creator.tipCount}</div>
            </CardContent>
          </Card>

          <Card className="glass-strong">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Last 7 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.last7Days.amount.toFixed(4)} ETH</div>
              <div className="text-sm text-muted-foreground">{stats.last7Days.count} tips</div>
            </CardContent>
          </Card>

          <Card className="glass-strong">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Last 30 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.last30Days.amount.toFixed(4)} ETH</div>
              <div className="text-sm text-muted-foreground">{stats.last30Days.count} tips</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Tips */}
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle className="text-xl">Recent Tips</CardTitle>
              <CardDescription>Latest tips received</CardDescription>
            </CardHeader>
            <CardContent>
              {getRecentTips().length === 0 ? (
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
                  <p>No tips received yet</p>
                  {isOwner && <p className="text-sm mt-2">Share your tip link to start receiving support!</p>}
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {getRecentTips().map((tip) => (
                    <div key={tip.id} className="glass p-4 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{formatAddress(tip.fromAddress)}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(tip.timestamp).toLocaleDateString()} at{" "}
                            {new Date(tip.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">{tip.amount} ETH</div>
                          <a
                            href={`https://etherscan.io/tx/${tip.txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-muted-foreground hover:text-primary transition-colors"
                          >
                            View on Etherscan
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Leaderboard creatorAddress={creatorAddress} title="Top Supporters" maxEntries={8} />
        </div>

        {/* Creator Info */}
        {isOwner && (
          <Card className="glass-strong mt-8">
            <CardHeader>
              <CardTitle className="text-xl">Creator Information</CardTitle>
              <CardDescription>Your profile details and sharing information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Wallet Address</label>
                  <div className="glass p-3 rounded-lg font-mono text-sm">{creator.address}</div>
                </div>
                {creator.ensName && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">ENS Name</label>
                    <div className="glass p-3 rounded-lg text-sm">{creator.ensName}</div>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Display Name</label>
                  <div className="glass p-3 rounded-lg text-sm">{creator.displayName}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Registered</label>
                  <div className="glass p-3 rounded-lg text-sm">
                    {new Date(creator.registeredAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Your Tip Link</label>
                <div className="flex gap-2 mt-1">
                  <div className="glass p-3 rounded-lg text-sm flex-1 font-mono">
                    {window.location.origin}/tip/{creator.address}
                  </div>
                  <Button onClick={copyShareLink} size="sm">
                    Copy
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Share this link with your supporters to receive tips
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
