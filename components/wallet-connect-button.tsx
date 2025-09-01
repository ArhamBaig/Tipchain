"use client"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useWeb3Store } from "@/stores/web3-store"

export function WalletConnectButton() {
  const { wallet, isConnecting, connectWallet, disconnectWallet } = useWeb3Store()
  const { toast } = useToast()

  const handleConnect = async () => {
    try {
      await connectWallet()
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to MetaMask",
      })
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Failed to connect wallet",
        variant: "destructive",
      })
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (wallet) {
    return (
      <div className="flex items-center gap-3">
        <div className="glass px-4 py-2 rounded-lg">
          <div className="text-sm font-medium">{wallet.ensName || formatAddress(wallet.address)}</div>
          <div className="text-xs text-muted-foreground">{Number.parseFloat(wallet.balance).toFixed(4)} ETH</div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={disconnectWallet}
          className="hover:bg-destructive hover:text-destructive-foreground transition-colors bg-transparent"
        >
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isConnecting}
      className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105"
    >
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}
