'use client'
import { motion } from 'framer-motion'
import React from 'react'
import clsx from 'clsx'

export const Button = ({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 600, damping: 20 }}
      className={clsx('px-4 py-2 rounded-md inline-flex items-center justify-center', className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button