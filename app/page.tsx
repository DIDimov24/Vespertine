"use client"

import { motion } from 'framer-motion'
import { FeaturedHero, Manifesto, MoodStrip } from '@/features/home'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <FeaturedHero />
      <Manifesto />
      <MoodStrip />
    </motion.div>
  )
}
