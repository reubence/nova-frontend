"use client"

import { useEffect, useRef, useState } from "react"

export interface RawToken {
  name: string
  symbol: string
  uri?: string
  mint: string
  [key: string]: any
}

export interface EnrichedToken extends RawToken {
  metadata: {
    description?: string
    image?: string
    [key: string]: any
  } | null
}

export function useCosmoTokenFeed() {
  const [tokens, setTokens] = useState<EnrichedToken[]>([])
  const [mounted, setMounted] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectAttemptsRef = useRef(0)
  const shouldReconnectRef = useRef(true)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const connect = () => {
      const websocket = new WebSocket("ws://127.0.0.1:8080/connect")
      wsRef.current = websocket

      websocket.onopen = () => {
        reconnectAttemptsRef.current = 0
        // console.log("WS Connected")
      }

      websocket.onmessage = async (event) => {
        try {
          const rawData: RawToken = JSON.parse(event.data)

          let metadata: EnrichedToken["metadata"] = null
          if (rawData.uri) {
            try {
              const proxyUrl = `/api/metadata?url=${encodeURIComponent(rawData.uri)}`
              const res = await fetch(proxyUrl, { cache: "no-store" })
              if (res.ok) {
                metadata = await res.json()
              }
            } catch {
              // ignore
            }
          }

          const enriched: EnrichedToken = { ...rawData, metadata }
          setTokens((prev) => [enriched, ...prev].slice(0, 50))
        } catch {
            // nonthing
        }
      }

      websocket.onerror = () => {
        // nothing
      }

      websocket.onclose = () => {
        if (shouldReconnectRef.current) {
          const timeout = Math.min(5000, 500 * 2 ** reconnectAttemptsRef.current)
          reconnectAttemptsRef.current += 1
          setTimeout(connect, timeout)
        }
      }
    }

    connect()

    return () => {
      shouldReconnectRef.current = false
      wsRef.current?.close()
      wsRef.current = null
    }
  }, [mounted])

  return { tokens, mounted }
}


