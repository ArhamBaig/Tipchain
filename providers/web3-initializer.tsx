"use client"
import { useEffect } from "react"
import { web3Service } from "@/lib/web3"
import { useWeb3Store } from "../stores/web3-store"

export function Web3Initializer() {
  const connectWallet = useWeb3Store((s) => s.connectWallet)
  const disconnectWallet = useWeb3Store((s) => s.disconnectWallet)

  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum && web3Service.isConnected()) {
        try {
          await connectWallet()
        } catch (err) {
          console.log("Auto-connect failed:", err)
        }
      }
    }

    checkConnection()

    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else {
          connectWallet().catch(console.error)
        }
      }

      window.ethereum.on("accountsChanged", handleAccountsChanged)
      return () => {
        window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      }
    }
  }, [connectWallet, disconnectWallet])

  return null
}
