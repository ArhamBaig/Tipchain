"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CreatorService, type Creator } from "@/lib/creators"
import Link from "next/link"
import { useWeb3Store } from "@/stores/web3-store"

export default function ExplorePage() {
  const { wallet } = useWeb3Store()
  const [creators, setCreators] = useState<Creator[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>([])

  useEffect(() => {
    const allCreators = CreatorService.getCreators()
    setCreators(allCreators)
    setFilteredCreators(allCreators)
  }, [])

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = creators.filter(
        (creator) =>
          creator.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          creator.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
          creator.ensName?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setFilteredCreators(filtered)
    } else {
      setFilteredCreators(creators)
    }
  }, [searchTerm, creators])

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const sortedCreators = [...filteredCreators].sort(
    (a, b) => Number.parseFloat(b.totalTipsReceived) - Number.parseFloat(a.totalTipsReceived),
  )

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
                <Link href="/register">Become Creator</Link>
              </Button>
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

      <div className="max-w-6xl mx-auto p-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Explore Creators</h2>
          <p className="text-lg text-muted-foreground mb-8">Discover and support amazing creators on TipChain</p>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <Input
              placeholder="Search creators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass"
            />
          </div>
        </div>

        {/* Creators Grid */}
        {sortedCreators.length === 0 ? (
          <Card className="glass-strong max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle>No Creators Found</CardTitle>
              <CardDescription>
                {searchTerm ? "No creators match your search" : "No creators have registered yet"}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild>
                <Link href="/register">Be the First Creator</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCreators.map((creator) => (
              <Card
                key={creator.address}
                className="glass-strong hover:border-primary/30 transition-all duration-300 hover:scale-105"
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-white">{creator.displayName.charAt(0).toUpperCase()}</span>
                  </div>
                  <CardTitle className="text-xl">{creator.displayName}</CardTitle>
                  <CardDescription>{creator.ensName || formatAddress(creator.address)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-primary">{creator.totalTipsReceived}</div>
                      <div className="text-xs text-muted-foreground">ETH</div>
                    </div>
                    <div className="glass p-3 rounded-lg text-center">
                      <div className="text-lg font-bold text-secondary">{creator.tipCount}</div>
                      <div className="text-xs text-muted-foreground">Tips</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild className="flex-1" size="sm">
                      <Link href={`/tip/${creator.address}`}>Send Tip</Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Link href={`/creator/${creator.address}`}>View Profile</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
