import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-md">
        <div className="space-y-3">
          <h1 className="text-4xl font-light tracking-tight text-slate-900">Nova Trial</h1>
          <div className="w-12 h-px bg-slate-300 mx-auto"></div>
        </div>

        <div className="space-y-4 flex flex-col">
          <Link href="/cosmo">
            <Card className="hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="text-left">
                  <h3 className="font-medium text-slate-900 group-hover:text-slate-700">Cosmo Feed</h3>
                  <p className="text-sm text-slate-500 mt-1">Real-time token discovery</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/transfer">
            <Card className="hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
              <CardContent className="p-6">
                <div className="text-left">
                  <h3 className="font-medium text-slate-900 group-hover:text-slate-700">Transfer SOL</h3>
                  <p className="text-sm text-slate-500 mt-1">Send Solana tokens</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </main>
  )
}
