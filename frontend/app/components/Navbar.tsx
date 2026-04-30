"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full px-4 py-4">
      
      <div className="max-w-6xl mx-auto flex items-center justify-between 
        bg-white/10 backdrop-blur-xl border border-white/20 
        rounded-2xl px-6 py-3 shadow-lg">

        {/* 🔥 Logo */}
        <h1 className="text-xl font-bold text-white tracking-wide cursor-pointer">
          Resumind_AI
        </h1>

        {/* 🔗 Menu */}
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

      </div>
    </nav>
  )
}