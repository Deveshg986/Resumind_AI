"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import JobRole from "./JobRole"

type ResultType = {
  score: number
}

export default function UploadBox() {
  const [file, setFile] = useState<File | null>(null)
  const [jobRole, setJobRole] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ResultType | null>(null)

  // ✅ File Input Ref
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  // 🟦 Drag Enter
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  // 📦 Drag Over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  // 🚪 Drag Leave
  const handleDragLeave = () => {
    setIsDragging(false)
  }

  // 📥 Drop file
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  // 🚀 Submit
  const handleSubmit = async () => {
    if (!file || !jobRole) return

    if (file.type !== "application/pdf") {
      alert("Only PDF allowed")
      return
    }

    try {
      setLoading(true)

      const formData = new FormData()
      formData.append("file", file)
      formData.append("jobRole", jobRole)

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      })

      let data

      try {
        data = await res.json()
      } catch {
        alert("Server returned invalid response")
        return
      }

      if (!res.ok) {
        alert(data.error || "API Error")
        return
      }

      setResult({
        score: 0,
      })

      // ✅ Clear Inputs
      setFile(null)
      setJobRole("")

      // ✅ Reset File Input
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }

    } catch (err) {
      console.error("🔥 Error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div className="mt-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >

      {/* 🔥 Drag & Drop Box */}
      <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`p-6 border-2 border-dashed rounded-xl text-center cursor-pointer transition
          ${isDragging 
            ? "border-blue-400 bg-blue-500/10" 
            : "border-white/30 hover:border-blue-400"
          }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          id="fileUpload"
          onChange={handleChange}
        />

        <label htmlFor="fileUpload" className="cursor-pointer">
          {isDragging ? (
            <p className="text-blue-400">Drop your file here...</p>
          ) : file ? (
            <p className="text-green-400">📄 {file.name}</p>
          ) : (
            <p className="opacity-70">
              Drag & Drop your resume or click to upload
            </p>
          )}
        </label>
      </motion.div>

      {/* Job Role Input */}
      <JobRole
        value={jobRole}
        onChange={setJobRole}
      />

      {/* Button */}
      <button
        onClick={handleSubmit}
        disabled={!file || !jobRole || loading}
        className="mt-4 px-4 py-2 bg-blue-500 rounded-lg disabled:opacity-50"
      >
        {loading ? (
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            repeat: Infinity,
            duration: 1.2
          }}
        >
          Analyzing...
        </motion.span>
      ) : (
        "Analyze Resume"
      )}
      </button>

      {/* Result */}
      {result && (
        <div className="mt-4">
          <p>Score: {result.score}</p>
        </div>
      )}

    </motion.div>
  )
}