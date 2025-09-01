"use client"

import { create } from "zustand"
import { web3Service, type WalletInfo } from "@/lib/web3"

interface Web3State {
  wallet: WalletInfo | null
  isConnecting: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  sendTip: (toAddress: string, amount: string) => Promise<string>
}

export const useWeb3Store = create<Web3State>((set) => ({
  wallet: null,
  isConnecting: false,

  connectWallet: async () => {
    set({ isConnecting: true })
    try {
      const walletInfo = await web3Service.connectWallet()
      set({ wallet: walletInfo })
    } catch (error) {
      console.error("Failed to connect wallet:", error)
      throw error
    } finally {
      set({ isConnecting: false })
    }
  },

  disconnectWallet: () => {
    set({ wallet: null })
  },

  sendTip: async (toAddress: string, amount: string) => {
    return await web3Service.sendTip(toAddress, amount)
  },
}))
