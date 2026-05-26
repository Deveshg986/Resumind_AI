"use client"

import Link from "next/link"
import { motion} from 'framer-motion'
import { Brain } from "lucide-react"
export default function Navbar() {
  return (
  <nav className="sticky top-0 z-50 w-full px-4 py-4">

    <motion.div
      className="max-w-6xl mx-auto flex items-center justify-between 
      bg-white/10 backdrop-blur-xl border border-white/20 
      rounded-2xl px-6 py-3 shadow-lg"
    >

      {/* 🔥 Left Side */}
      <div className="flex items-center gap-3">

        <Brain className="text-white" />

        <motion.h1
          className="text-xl font-bold text-white tracking-wide cursor-pointer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Resumind_AI
        </motion.h1>

      </div>

      {/* 🔗 Right Menu */}
      <div className="flex items-center gap-6 text-sm font-medium text-white">

        <Link
          href="/"
          className="transition hover:text-blue-400 hover:scale-105"
        >
          Home
        </Link>

        <Link
          href="/uploads"
          className="transition hover:text-yellow-400 hover:scale-105"
        >
          Uploads
        </Link>

        <Link
          href="/result"
          className="transition hover:text-purple-400 hover:scale-105"
        >
          Result
        </Link>

      </div>

    </motion.div>

  </nav>
)
}