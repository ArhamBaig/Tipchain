import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { from, amount, txHash, creatorAddress } = await req.json()

  // find or create creator
  let creator = await prisma.creator.upsert({
    where: { address: creatorAddress },
    update: {},
    create: { address: creatorAddress },
  })

  // save tip
  const tip = await prisma.tip.create({
    data: {
      from,
      amount,
      txHash,
      creatorId: creator.id,
    },
  })

  return NextResponse.json(tip)
}

export async function GET() {
  // leaderboard: sum of tips per creator
  const leaderboard = await prisma.creator.findMany({
    include: {
      tips: true,
    },
  })

  return NextResponse.json(leaderboard)
}
