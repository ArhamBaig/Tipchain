export interface Creator {
  address: string
  displayName: string
  ensName?: string
  totalTipsReceived: string
  tipCount: number
  registeredAt: string
}

export interface Tip {
  id: string
  fromAddress: string
  toAddress: string
  amount: string
  timestamp: string
  txHash: string
}

// Local storage keys
const CREATORS_KEY = "tipchain_creators"
const TIPS_KEY = "tipchain_tips"

export class CreatorService {
  static getCreators(): Creator[] {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(CREATORS_KEY)
    return stored ? JSON.parse(stored) : []
  }

  static getCreator(address: string): Creator | null {
    const creators = this.getCreators()
    return creators.find((c) => c.address.toLowerCase() === address.toLowerCase()) || null
  }

  static registerCreator(creator: Omit<Creator, "totalTipsReceived" | "tipCount" | "registeredAt">): Creator {
    const creators = this.getCreators()

    // Check if creator already exists
    const existingIndex = creators.findIndex((c) => c.address.toLowerCase() === creator.address.toLowerCase())

    const newCreator: Creator = {
      ...creator,
      totalTipsReceived: "0",
      tipCount: 0,
      registeredAt: new Date().toISOString(),
    }

    if (existingIndex >= 0) {
      // Update existing creator
      creators[existingIndex] = { ...creators[existingIndex], ...newCreator }
    } else {
      // Add new creator
      creators.push(newCreator)
    }

    localStorage.setItem(CREATORS_KEY, JSON.stringify(creators))
    return newCreator
  }

  static getTips(): Tip[] {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(TIPS_KEY)
    return stored ? JSON.parse(stored) : []
  }

  static addTip(tip: Omit<Tip, "id" | "timestamp">): Tip {
    const tips = this.getTips()
    const newTip: Tip = {
      ...tip,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    }

    tips.push(newTip)
    localStorage.setItem(TIPS_KEY, JSON.stringify(tips))

    // Update creator's tip stats
    this.updateCreatorStats(tip.toAddress, tip.amount)

    return newTip
  }

  static getCreatorTips(creatorAddress: string): Tip[] {
    const tips = this.getTips()
    return tips.filter((tip) => tip.toAddress.toLowerCase() === creatorAddress.toLowerCase())
  }

  static getTopTippers(creatorAddress: string): Array<{ address: string; totalAmount: string; tipCount: number }> {
    const tips = this.getCreatorTips(creatorAddress)
    const tipperStats = new Map<string, { totalAmount: number; tipCount: number }>()

    tips.forEach((tip) => {
      const current = tipperStats.get(tip.fromAddress) || { totalAmount: 0, tipCount: 0 }
      current.totalAmount += Number.parseFloat(tip.amount)
      current.tipCount += 1
      tipperStats.set(tip.fromAddress, current)
    })

    return Array.from(tipperStats.entries())
      .map(([address, stats]) => ({
        address,
        totalAmount: stats.totalAmount.toString(),
        tipCount: stats.tipCount,
      }))
      .sort((a, b) => Number.parseFloat(b.totalAmount) - Number.parseFloat(a.totalAmount))
  }

  private static updateCreatorStats(creatorAddress: string, tipAmount: string) {
    const creators = this.getCreators()
    const creatorIndex = creators.findIndex((c) => c.address.toLowerCase() === creatorAddress.toLowerCase())

    if (creatorIndex >= 0) {
      const creator = creators[creatorIndex]
      creator.totalTipsReceived = (
        Number.parseFloat(creator.totalTipsReceived) + Number.parseFloat(tipAmount)
      ).toString()
      creator.tipCount += 1
      localStorage.setItem(CREATORS_KEY, JSON.stringify(creators))
    }
  }
}
