'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const demoData = Array.from({length:12}).map((_,i) => ({
  month: `M${i+1}`,
  value: Math.round(100 + Math.random()*200)
}))

export default function YieldChart(){
  const [data, setData] = useState(demoData)

  useEffect(()=> {
    // progressive drawing simulation
    const t = setInterval(()=> {
      setData(prev => prev.map(d => ({...d, value: Math.round(d.value * (0.995 + Math.random()*0.01))})))
    }, 1400)
    return ()=> clearInterval(t)
  },[])

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}}>
      <div style={{width:'100%', height:260}}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#DC143C" strokeWidth={2} dot={false} isAnimationActive={true} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}