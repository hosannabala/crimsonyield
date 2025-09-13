'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import YieldChart from '../../components/charts/yield-chart'
import { fetchPortfolioMock, PortfolioItem } from '../../lib/ai'
import { Button } from '../../components/ui/button'

export default function DashboardPage() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    fetchPortfolioMock().then(data => {
      if(!mounted) return
      setPortfolio(data)
      setLoading(false)
    })
    return () => { mounted = false }
  },[])

  return (
    <div className="container">
      <motion.header initial={{opacity:0}} animate={{opacity:1}} className="flex items-center justify-between py-6">
        <h2 className="text-xl font-semibold">Dashboard</h2>
        <div className="flex gap-3">
          <Button>Sync</Button>
        </div>
      </motion.header>

      <section className="grid gap-6 md:grid-cols-2">
        <motion.div className="card" initial={{opacity:0, y:6}} animate={{opacity:1, y:0}}>
          <h4 className="font-medium">Portfolio</h4>
          {loading ? (
            <div className="mt-4 space-y-3">
              <div className="h-8 w-full skeleton rounded" />
              <div className="h-8 w-3/4 skeleton rounded" />
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {portfolio.map(p => (
                <motion.div key={p.id} whileHover={{ y:-4 }} className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.protocol}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold">{p.amount} sBTC</div>
                    <div className="text-xs text-slate-500">{p.apy}% APY</div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div className="card" initial={{opacity:0, y:6}} animate={{opacity:1, y:0}}>
          <h4 className="font-medium">Yield projection</h4>
          <div className="mt-4">
            <YieldChart />
          </div>
        </motion.div>
      </section>
    </div>
  )
}