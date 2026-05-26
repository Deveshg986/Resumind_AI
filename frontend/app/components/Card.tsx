'use client'
import {motion} from "framer-motion"
type CardProps = {
  title: string
  content: string
  button?: string
  className?: string
  children?: React.ReactNode
}

export default function Card({ title, content, button, className, children }: CardProps) {
  return (
    <motion.div 
      className={`p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      
      <motion.h2 className="text-lg font-semibold"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      >{title}</motion.h2>
      <p className="mt-2 text-sm opacity-80">{content}</p>

      {/* 👇 Inject extra UI */}
      {children}

      {button && (
        <button className="mt-4 px-4 py-2 bg-blue-500 rounded-lg">
          {button}
        </button>
      )}

    </motion.div>
  )
}