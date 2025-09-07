"use client"

import { useEffect } from "react"
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"
import { toast } from "sonner"
import { getSolPrice } from "@/lib/solPrice"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useSolTransfer } from "@/hooks/useSolTransfer"

export default function TransferPage() {
  const {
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
  } = useSolTransfer()

  useEffect(() => {
    getSolPrice()
      .then(setUsdPrice)
      .catch(() => setUsdPrice(0))
  }, [])

  const handleSubmit = async () => {
    try {
      const signature = await sendSol()
      toast.success(`Transaction sent: ${signature}`)
    } catch (err) {
      console.error(err)
      toast.error("Transaction failed")
    }
  }

  const solValue = Number.parseFloat(amount) || 0
  const usdValue = solValue * usdPrice

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
          >
            ← Back to Nova
          </Link>
          <div className="space-y-2">
            <h1 className="text-3xl font-light tracking-tight text-slate-900">Transfer SOL</h1>
            <div className="w-8 h-px bg-slate-300"></div>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent>
            {mounted && (
              <WalletMultiButton className="!bg-slate-900 hover:!bg-slate-800 !rounded-lg !font-medium !text-sm !transition-colors" />
            )}
            {!publicKey && <p className="text-slate-500 text-sm mt-4">Connect your wallet to start transferring SOL</p>}
          </CardContent>
        </Card>

        {publicKey && (
          <Card>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (SOL)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="font-mono text-lg"
                    disabled={!publicKey}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipient">Recipient Address</Label>
                  <Input
                    id="recipient"
                    type="text"
                    placeholder="Enter Solana wallet address"
                    value={toAddress}
                    onChange={(e) => setToAddress(e.target.value)}
                    className="font-mono text-sm"
                    disabled={!publicKey}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="show-usd" checked={showUsd} onCheckedChange={(v) => setShowUsd(!!v)} />
                    <Label htmlFor="show-usd" className="text-sm cursor-pointer">
                      Show USD estimate
                    </Label>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">[SOL ~${usdPrice.toFixed(2)}]</span>
                </div>

                {showUsd && (
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600">
                      Estimated: <span className="font-mono font-medium">${usdValue.toFixed(2)} USD</span>
                    </p>
                  </div>
                )}
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!publicKey || loading || !validateSolAddress(toAddress) || !amount}
                className="w-full"
                size="lg"
              >
                {loading ? "Sending Transaction..." : "Send SOL"}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
