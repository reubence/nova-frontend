"use client"

import { useEffect, useState } from "react"
import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js"

export function useSolTransfer() {
  const { connection } = useConnection()
  const { publicKey, sendTransaction } = useWallet()

  const [amount, setAmount] = useState("")
  const [toAddress, setToAddress] = useState("")
  const [usdPrice, setUsdPrice] = useState(0)
  const [showUsd, setShowUsd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const validateSolAddress = (addr: string): boolean => {
    try {
      // eslint-disable-next-line no-new
      new PublicKey(addr)
      return true
    } catch {
      return false
    }
  }

  const sendSol = async (): Promise<string | null> => {
    if (!publicKey || !amount || !toAddress) throw new Error("Missing fields")
    if (Number.parseFloat(amount) <= 0) throw new Error("Invalid amount")
    if (!validateSolAddress(toAddress)) throw new Error("Invalid address")

    setLoading(true)
    try {
      const lamports = Math.floor(Number.parseFloat(amount) * LAMPORTS_PER_SOL)
      const toPubkey = new PublicKey(toAddress)

      const transaction = new Transaction().add(
        SystemProgram.transfer({ fromPubkey: publicKey, toPubkey, lamports })
      )

      const latestBlockhash = await connection.getLatestBlockhash()
      transaction.recentBlockhash = latestBlockhash.blockhash
      transaction.feePayer = publicKey

      const signature = await sendTransaction(transaction, connection, { preflightCommitment: "confirmed" })
      await connection.confirmTransaction({
        signature,
        blockhash: latestBlockhash.blockhash,
        lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
      }, "confirmed")

      setAmount("")
      return signature
    } finally {
      setLoading(false)
    }
  }

  return {
    publicKey,
    amount,
    setAmount,
    toAddress,
    setToAddress,
    usdPrice,
    setUsdPrice,
    showUsd,
    setShowUsd,
    loading,
    mounted,
    validateSolAddress,
    sendSol,
  }
}


