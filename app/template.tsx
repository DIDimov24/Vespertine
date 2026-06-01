"use client"

import { motion } from "framer-motion"

// Re-mounts on every route change, giving each page an enter transition
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  )
}
