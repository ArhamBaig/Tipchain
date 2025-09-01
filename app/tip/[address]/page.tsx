"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { CreatorService, type Creator } from "@/lib/creators"
import { Leaderboard } from "@/components/leaderboard"
import Link from "next/link"
import { useWeb3Store } from "@/stores/web3-store"

const PRESET_AMOUNTS = ["0.01", "0.05", "0.1"]

export default function TipPage() {
  const params = useParams()
  const { wallet, sendTip } = useWeb3Store()
  const { toast } = useToast()

  const [creator, setCreator] = useState<Creator | null>(null)
  const [selectedAmount, setSelectedAmount] = useState("")
  const [customAmount, setCustomAmount] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [recentTips, setRecentTips] = useState<any[]>([])

  const creatorAddress = params.address as string

  useEffect(() => {
    if (creatorAddress) {
      const foundCreator = CreatorService.getCreator(creatorAddress)
      setCreator(foundCreator)

      // Load recent tips for this creator
      const tips = CreatorService.getCreatorTips(creatorAddress)
      setRecentTips(tips.slice(-5).reverse()) // Show last 5 tips
    }
  }, [creatorAddress])

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount)
    setCustomAmount("")
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount("")
  }

  const getCurrentAmount = () => {
    return selectedAmount || customAmount
  }

  const handleSendTip = async () => {
    if (!wallet) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet to send tips",
        variant: "destructive",
      })
      return
    }

    if (!creator) {
      toast({
        title: "Creator Not Found",
        description: "Unable to find creator information",
        variant: "destructive",
      })
      return
    }

    const amount = getCurrentAmount()
    if (!amount || Number.parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid tip amount",
        variant: "destructive",
      })
      return
    }

    if (wallet.address.toLowerCase() === creator.address.toLowerCase()) {
      toast({
        title: "Cannot Tip Yourself",
        description: "You cannot send tips to your own address",
        variant: "destructive",
      })
      return
    }

    setIsSending(true)

    try {
      const txHash = await sendTip(creator.address, amount)

      // Record the tip locally
      CreatorService.addTip({
        fromAddress: wallet.address,
        toAddress: creator.address,
        amount,
        txHash,
      })

      toast({
        title: "Tip Sent Successfully!",
        description: `Sent ${amount} ETH to ${creator.displayName}`,
      })

      // Reset form
      setSelectedAmount("")
      setCustomAmount("")

      // Refresh creator data and recent tips
      const updatedCreator = CreatorService.getCreator(creatorAddress)
      setCreator(updatedCreator)
      const tips = CreatorService.getCreatorTips(creatorAddress)
      setRecentTips(tips.slice(-5).reverse())
    } catch (error) {
      console.error("Tip failed:", error)
      toast({
        title: "Tip Failed",
        description: error instanceof Error ? error.message : "Transaction failed",
        variant: "destructive",
      })
    } finally {
      setIsSending(false)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (!creator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 flex items-center justify-center p-4">
        <Card className="glass-strong max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Creator Not Found</CardTitle>
            <CardDescription>The creator you're looking for doesn't exist or hasn't registered yet</CardDescription>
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
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Creator Profile */}
          <Card className="glass-strong">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">{creator.displayName.charAt(0).toUpperCase()}</span>
              </div>
              <CardTitle className="text-2xl">{creator.displayName}</CardTitle>
              <CardDescription className="text-base">
                {creator.ensName || formatAddress(creator.address)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-primary">{creator.totalTipsReceived}</div>
                  <div className="text-sm text-muted-foreground">ETH Received</div>
                </div>
                <div className="glass p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-secondary">{creator.tipCount}</div>
                  <div className="text-sm text-muted-foreground">Total Tips</div>
                </div>
              </div>

              {/* Recent Tips */}
              {recentTips.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Recent Tips</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {recentTips.map((tip) => (
                      <div key={tip.id} className="glass p-2 rounded text-xs flex justify-between items-center">
                        <span>{formatAddress(tip.fromAddress)}</span>
                        <span className="font-medium text-primary">{tip.amount} ETH</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tipping Interface */}
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Tip</CardTitle>
              <CardDescription>Support {creator.displayName} with ETH</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!wallet && (
                <div className="glass p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground mb-3">Connect your wallet to send tips</p>
                  <Button asChild className="w-full">
                    <Link href="/">Connect Wallet</Link>
                  </Button>
                </div>
              )}

              {wallet && (
                <>
                  {/* Preset Amounts */}
                  <div className="space-y-3">
                    <Label>Quick Amounts</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {PRESET_AMOUNTS.map((amount) => (
                        <Button
                          key={amount}
                          variant={selectedAmount === amount ? "default" : "outline"}
                          onClick={() => handleAmountSelect(amount)}
                          className="glass transition-all duration-200 hover:scale-105"
                        >
                          {amount} ETH
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="customAmount">Custom Amount (ETH)</Label>
                    <Input
                      id="customAmount"
                      type="number"
                      step="0.001"
                      min="0"
                      placeholder="0.0"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      className="glass"
                    />
                  </div>

                  {/* Current Selection Display */}
                  {getCurrentAmount() && (
                    <div className="glass p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Tip Amount:</span>
                        <span className="text-lg font-bold text-primary">{getCurrentAmount()} ETH</span>
                      </div>
                    </div>
                  )}

                  {/* Send Button */}
                  <Button
                    onClick={handleSendTip}
                    disabled={isSending || !getCurrentAmount() || Number.parseFloat(getCurrentAmount()) <= 0}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all duration-200 hover:scale-105"
                  >
                    {isSending ? "Sending Tip..." : `Send ${getCurrentAmount() || "0"} ETH`}
                  </Button>

                  {/* Wallet Balance */}
                  <div className="text-center text-sm text-muted-foreground">
                    Your balance: {Number.parseFloat(wallet.balance).toFixed(4)} ETH
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard Section */}
        <div className="mt-8">
          <Leaderboard creatorAddress={creatorAddress} maxEntries={5} />
        </div>
      </div>
    </div>
  )
}
