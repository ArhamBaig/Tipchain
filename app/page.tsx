"use client"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useAppKit } from "@reown/appkit/react";

export default function HomePage() {
   const { open } = useAppKit();
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      {/* Navigation */}
      <nav className="glass-strong border-b border-border/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                TipChain
              </h1>
            </div>
               <button
      onClick={() => open({ view: "Connect", namespace: "eip155" })}
      className="px-4 py-2 rounded-lg bg-blue-600 text-white"
    >
      Connect Wallet
    </button>
            <WalletConnectButton />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-strong rounded-2xl p-8 sm:p-12 mb-12">
            <h2 className="text-4xl sm:text-6xl font-bold text-balance mb-6">
              Decentralized Tipping
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent block">
                Made Simple
              </span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
              Connect your wallet, support creators, and earn tips in a trustless, decentralized environment. Built on
              Ethereum with MetaMask integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:scale-105"
              >
                <Link href="/register">Become a Creator</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="glass border-border/30 hover:bg-accent/10 font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:scale-105 bg-transparent"
              >
                <Link href="/explore">Explore Creators</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Elements for Visual Interest */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose TipChain?</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of digital tipping with blockchain technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass border-border/20 hover:border-primary/30 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <CardTitle>Secure & Trustless</CardTitle>
                <CardDescription>
                  Built on Ethereum blockchain with smart contract security. No intermediaries, no fees.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass border-border/20 hover:border-secondary/30 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <CardTitle>Instant Transactions</CardTitle>
                <CardDescription>
                  Send tips instantly with MetaMask. Track all transactions on the blockchain.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass border-border/20 hover:border-primary/30 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <CardTitle>Creator Economy</CardTitle>
                <CardDescription>
                  Support your favorite creators directly. View leaderboards and tip histories.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h3>
            <p className="text-lg text-muted-foreground">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="glass-strong w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-primary">
                1
              </div>
              <h4 className="text-xl font-semibold mb-3">Connect Wallet</h4>
              <p className="text-muted-foreground">
                Connect your MetaMask wallet to get started with secure Web3 transactions
              </p>
            </div>

            <div className="text-center">
              <div className="glass-strong w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-secondary">
                2
              </div>
              <h4 className="text-xl font-semibold mb-3">Register or Explore</h4>
              <p className="text-muted-foreground">
                Register as a creator to receive tips, or explore existing creators to support
              </p>
            </div>

            <div className="text-center">
              <div className="glass-strong w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-primary">
                3
              </div>
              <h4 className="text-xl font-semibold mb-3">Send Tips</h4>
              <p className="text-muted-foreground">
                Send ETH tips instantly and track your contributions on the leaderboard
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-strong rounded-2xl p-8 sm:p-12">
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Join the Future of Tipping?</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect your wallet and start participating in the decentralized creator economy today.
            </p>
            <WalletConnectButton />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-strong border-t border-border/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                TipChain
              </h1>
              <span className="ml-2 text-sm text-muted-foreground">Decentralized Tipping Platform</span>
            </div>
            <div className="text-sm text-muted-foreground">Built with Next.js, Ethers.js & MetaMask</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
