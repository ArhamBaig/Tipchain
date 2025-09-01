import { ethers } from "ethers"

export interface WalletInfo {
  address: string
  ensName?: string
  balance: string
}

let provider: ethers.BrowserProvider | null = null
let signer: ethers.JsonRpcSigner | null = null

export const web3Service = {
  async connectWallet(): Promise<WalletInfo> {
    if (!window.ethereum) {
      throw new Error("MetaMask not installed")
    }

    try {
      // Request account access
      await window.ethereum.request({ method: "eth_requestAccounts" })

      provider = new ethers.BrowserProvider(window.ethereum)
      signer = await provider.getSigner()

      const address = await signer.getAddress()
      const balance = await provider.getBalance(address)

      // Try to resolve ENS name
      let ensName: string | undefined
      try {
        ensName = (await provider.lookupAddress(address)) || undefined
      } catch (error) {
        console.log("ENS lookup failed:", error)
      }

      return {
        address,
        ensName,
        balance: ethers.formatEther(balance),
      }
    } catch (error) {
      console.error("Wallet connection failed:", error)
      throw error
    }
  },

  async sendTip(toAddress: string, amount: string): Promise<string> {
    if (!signer) {
      throw new Error("Wallet not connected")
    }

    try {
      const tx = await signer.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amount),
      })

      return tx.hash
    } catch (error) {
      console.error("Tip transaction failed:", error)
      throw error
    }
  },

  async getBalance(address: string): Promise<string> {
    if (!provider) {
      throw new Error("Provider not initialized")
    }

    const balance = await provider.getBalance(address)
    return ethers.formatEther(balance)
  },

  isConnected(): boolean {
    return signer !== null
  },

  getAddress(): string | null {
    return signer?.address || null
  },
}

// Types for window.ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>
      on: (event: string, callback: (...args: any[]) => void) => void
      removeListener: (event: string, callback: (...args: any[]) => void) => void
    }
  }
}
