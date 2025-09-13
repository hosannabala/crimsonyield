import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="container">
      <header className="flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <div style={{width:44,height:44,background:'#DC143C',borderRadius:10}} />
          <h1 className="text-xl font-semibold">Crimsonyield</h1>
        </div>
        <nav className="flex gap-3 items-center">
          <Link href="/dashboard" className="text-sm">Dashboard</Link>
          <Link href="/dashboard" className="btn-crimson px-4 py-2 rounded-md text-sm">Get started</Link>
        </nav>
      </header>

      <section className="grid gap-10 py-12">
        <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{staggerChildren:0.1}}>
          <h2 className="text-4xl font-bold">AI-powered Bitcoin yield optimizer</h2>
          <p className="mt-3 text-slate-600 max-w-xl">
            Aggregate staking protocols (Babylon, Lombard, ...) and optimize yield across strategies with sBTC & Stacks integration.
          </p>

          <div className="mt-6 flex gap-3">
            <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="#features" className="btn-crimson px-5 py-3 rounded-md inline-flex items-center gap-2">
              Start optimizing <ArrowRight size={16}/>
            </motion.a>
            <Link href="/dashboard" className="px-5 py-3 border rounded-md inline-flex items-center">View demo</Link>
          </div>
        </motion.div>

        <section id="features" className="grid md:grid-cols-3 gap-6">
          <motion.article className="card" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.1}}>
            <h3 className="font-semibold">Aggregate</h3>
            <p className="mt-2 text-sm text-slate-600">Bring together multiple staking protocols into a single view.</p>
          </motion.article>
          <motion.article className="card" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.2}}>
            <h3 className="font-semibold">Optimize</h3>
            <p className="mt-2 text-sm text-slate-600">AI-driven allocation suggestions to maximize yield vs risk.</p>
          </motion.article>
          <motion.article className="card" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.3}}>
            <h3 className="font-semibold">Integrate</h3>
            <p className="mt-2 text-sm text-slate-600">Native Stacks wallet support and sBTC interactions.</p>
          </motion.article>
        </section>
      </section>
    </div>
  )
}