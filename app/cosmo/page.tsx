"use client"

import { useEffect, useRef, useState } from "react"
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { useCosmoTokenFeed } from "@/hooks/useCosmoTokenFeed"

export default function Cosmo() {
  const { tokens, mounted } = useCosmoTokenFeed()

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
          >
            ← Back to Nova
          </Link>
          <div className="space-y-2">
            <h1 className="text-3xl font-light tracking-tight text-slate-900">Cosmo</h1>
            <p className="text-slate-500">Real-time new token discovery</p>
            <div className="w-8 h-px bg-slate-300"></div>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent>
            {mounted && (
              <WalletMultiButton className="!bg-slate-900 hover:!bg-slate-800 !rounded-lg !font-medium !text-sm !transition-colors" />
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          {tokens.map((token, i) => (
            <Card key={i} className="hover:shadow-sm transition-all duration-200">
              <CardContent>
                <div className="flex items-start space-x-4">
                  {token.metadata?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={(token.metadata.image as string) || "/placeholder.svg"}
                      alt={`${token.name} logo`}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center">
                      <span className="text-xs text-slate-400 font-medium">IMG</span>
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h2 className="font-medium text-slate-900 truncate">{token.name}</h2>
                      <span className="text-sm text-slate-500 font-mono">({token.symbol})</span>
                    </div>

                    <p className="text-xs text-slate-400 font-mono mb-2">
                      {token.mint.slice(0, 8)}...{token.mint.slice(-6)}
                    </p>

                    {token.metadata?.description && (
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {token.metadata.description}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {!tokens.length && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-8 h-8 border-2 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-500">Connecting to token stream...</p>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
