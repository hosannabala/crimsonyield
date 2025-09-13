import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const Card = ({ children, className = '' }: { children: ReactNode, className?: string }) => {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 400 }} className={`card ${className}`}>
      {children}
    </motion.div>
  )
}
export default Card