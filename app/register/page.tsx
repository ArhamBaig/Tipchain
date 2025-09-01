"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { CreatorService } from "@/lib/creators"
import Link from "next/link"
import { useWeb3Store } from "@/stores/web3-store"

export default function RegisterPage() {
  const { wallet } = useWeb3Store()
  const { toast } = useToast()
  const router = useRouter()
  const [displayName, setDisplayName] = useState("")
  const [isRegistering, setIsRegistering] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!wallet) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet first",
        variant: "destructive",
      })
      return
    }

    if (!displayName.trim()) {
      toast({
        title: "Display Name Required",
        description: "Please enter a display name",
        variant: "destructive",
      })
      return
    }

    setIsRegistering(true)

    try {
      const creator = CreatorService.registerCreator({
        address: wallet.address,
        displayName: displayName.trim(),
        ensName: wallet.ensName,
      })

      toast({
        title: "Registration Successful!",
        description: `Welcome to TipChain, ${creator.displayName}!`,
      })

      // Redirect to creator dashboard
      router.push(`/creator/${wallet.address}`)
    } catch (error) {
      console.error("Registration failed:", error)
      toast({
        title: "Registration Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsRegistering(false)
    }
  }

  if (!wallet) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 flex items-center justify-center p-4">
        <Card className="glass-strong max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Connect Wallet Required</CardTitle>
            <CardDescription>You need to connect your wallet before registering as a creator</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild className="w-full">
              <Link href="/">Go Back Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Check if already registered
  const existingCreator = CreatorService.getCreator(wallet.address)
  if (existingCreator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80 flex items-center justify-center p-4">
        <Card className="glass-strong max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Already Registered</CardTitle>
            <CardDescription>You're already registered as a creator on TipChain</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="glass p-4 rounded-lg text-center">
              <h3 className="font-semibold text-lg">{existingCreator.displayName}</h3>
              <p className="text-sm text-muted-foreground">
                {existingCreator.ensName ||
                  `${existingCreator.address.slice(0, 6)}...${existingCreator.address.slice(-4)}`}
              </p>
              <div className="mt-2 text-sm">
                <span className="text-primary font-medium">{existingCreator.totalTipsReceived} ETH</span> received
                <span className="text-muted-foreground"> • </span>
                <span className="text-secondary font-medium">{existingCreator.tipCount}</span> tips
              </div>
            </div>
            <Button asChild className="w-full">
              <Link href={`/creator/${wallet.address}`}>View Dashboard</Link>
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
            <div className="glass px-4 py-2 rounded-lg">
              <div className="text-sm font-medium">
                {wallet.ensName || `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`}
              </div>
              <div className="text-xs text-muted-foreground">{Number.parseFloat(wallet.balance).toFixed(4)} ETH</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Registration Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <Card className="glass-strong max-w-lg w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Become a Creator</CardTitle>
            <CardDescription className="text-lg">Register to start receiving tips from your supporters</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-6">
              {/* Wallet Address (Read-only) */}
              <div className="space-y-2">
                <Label htmlFor="address">Wallet Address</Label>
                <Input id="address" value={wallet.address} readOnly className="glass bg-muted/20 cursor-not-allowed" />
                <p className="text-xs text-muted-foreground">This is automatically filled from your connected wallet</p>
              </div>

              {/* ENS Name (Read-only if available) */}
              {wallet.ensName && (
                <div className="space-y-2">
                  <Label htmlFor="ens">ENS Name</Label>
                  <Input id="ens" value={wallet.ensName} readOnly className="glass bg-muted/20 cursor-not-allowed" />
                  <p className="text-xs text-muted-foreground">Your ENS name will be displayed to tippers</p>
                </div>
              )}

              {/* Display Name */}
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name *</Label>
                <Input
                  id="displayName"
                  placeholder="Enter your creator name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="glass"
                  required
                />
                <p className="text-xs text-muted-foreground">This name will be shown to people who want to tip you</p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isRegistering || !displayName.trim()}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all duration-200 hover:scale-105"
              >
                {isRegistering ? "Registering..." : "Register as Creator"}
              </Button>
            </form>

            {/* Additional Info */}
            <div className="mt-6 p-4 glass rounded-lg">
              <h4 className="font-semibold mb-2 text-sm">What happens next?</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Your creator profile will be created</li>
                <li>• You'll get a unique creator dashboard</li>
                <li>• People can start tipping you immediately</li>
                <li>• Track your earnings and top supporters</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
