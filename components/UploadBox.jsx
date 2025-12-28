"use client"

import React, { useState, useEffect, useCallback } from "react"
import {
  Loader2,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  X
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import AnalysisResultView from "@/components/Show-data.jsx"
import { incrementUserUsage } from "@/app/actions"

export default function UploadBox() {
  const [file, setFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isInvalid, setIsInvalid] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState("idle") // idle | success | error
  const [user, setUser] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)
  const [showRes, setShowRes] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    fetchUser()
  }, [supabase])

  // Helper to format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)

    const items = e.dataTransfer.items
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].kind === "file" && items[i].type === "") {
          setIsInvalid(true)
          return
        }
      }
    }
    setIsInvalid(false)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    setIsInvalid(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    setIsInvalid(false)

    const item = e.dataTransfer.items[0]
    if (item) {
      const entry = item.webkitGetAsEntry()
      if (entry && entry.isDirectory) {
        setIsInvalid(true)
        return
      }

      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) {
        setFile(droppedFile)
        setStatus("idle")
      }
    }
  }, [])

  const handleFileSelect = (e) => {
    const selected = e.target.files?.[0]
    if (selected) {
      setFile(selected)
      setStatus("idle")
      setIsInvalid(false)
    }
  }

  const handleUpload = async () => {
    if (!file || !user) return

    setUploading(true)
    setStatus("idle")
    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      })

      if (res.ok) {
        const data = await res.json()

        if (!data || data.length === 0) {

          setStatus("non_valid");
          setFile("")

          return;
        }

        const scores = data.map(item => item.rate)
        const total = scores.reduce((sum, score) => sum + score, 0)
        const no_round_avg = total / data.length
        const avgScore = +no_round_avg.toFixed(1)

        // Inside handleSendText
        const result = await incrementUserUsage();

        if (result.success) {
          // Lock the UI instantly using the number we just got back
          if (result.newCount >= 2) {
            sethitLim(true);
          }
        } else {
          // Handle the error (maybe show a toast)
          console.error("Couldn't update usage:", result.error);
        }
        await supabase
          .from("Contracts")
          .insert([{
            contract_data: data,
            user_id: user.id,
            Score: avgScore
          }])

        setStatus("success")
        setAnalysisData(data)
        setShowRes(true)
      } else {
        setStatus("error")
      }
    } catch (error) {
      console.error("Upload error:", error)
      setStatus("error")
    } finally {
      setUploading(false)
    }
  }

  return (
    <>
      <div className="w-full max-w-md mx-auto animate-in fade-in duration-500">
        <div className="space-y-4">
          <label
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative group border-2 border-dashed rounded-2xl p-8 text-center block transition-all duration-200 
            ${isInvalid
                ? "border-destructive bg-destructive/5"
                : isDragging
                  ? "border-primary bg-primary/5 scale-[1.02] shadow-lg"
                  : "border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 bg-card"
              } ${file ? "border-solid" : "cursor-pointer"}`}
          >
            {!file && (
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileSelect}
                accept=".pdf,.docx,.txt"
              />
            )}

            <div className="flex flex-col items-center gap-4">
              {isInvalid ? (
                <>
                  <div className="p-3 bg-destructive/10 text-destructive rounded-full">
                    <AlertCircle className="size-8" />
                  </div>
                  <div>
                    <p className="text-destructive font-semibold">Invalid Selection</p>
                    <p className="text-destructive/70 text-sm">Folders are not supported.</p>
                  </div>
                </>
              ) : !file ? (
                <>
                  <div className="p-4 bg-primary/10 text-primary rounded-full group-hover:scale-110 transition-transform">
                    <UploadCloud className="size-8" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium text-lg">Analyze Contract</p>
                    <p className="text-muted-foreground text-sm">
                      Drag & drop or <span className="text-primary underline">browse</span>
                    </p>
                    <p className="mt-2 text-xs text-zinc-400">PDF, DOCX, TXT up to 10MB</p>
                  </div>
                </>
              ) : (
                <div className="w-full flex items-center gap-4 p-2">
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl">
                    <FileText className="size-8" />
                  </div>
                  <div className="flex-1 text-left overflow-hidden">
                    <p className="text-foreground font-medium truncate">{file.name}</p>
                    <p className="text-zinc-500 text-xs">{formatFileSize(file.size)}</p>
                  </div>
                  {!uploading && status !== "success" && (
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        setFile(null)
                      }}
                      className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-destructive transition-colors"
                    >
                      <X className="size-5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </label>

          {file && !isInvalid && (
            <button
              onClick={handleUpload}
              disabled={uploading || status === "success" || !user}
              className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]
              ${status === "success"
                  ? "bg-green-600 text-white shadow-green-500/20 shadow-lg"
                  : "bg-primary text-primary-foreground hover:brightness-110 shadow-primary/20 shadow-lg"
                } disabled:opacity-50 disabled:pointer-events-none`}
            >
              {uploading ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  <span>Processing Document...</span>
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle2 className="size-5" />
                  <span>Analysis Complete</span>
                </>
              ) : (
                <span>Upload & Analyze</span>
              )}
            </button>
          )}

          {status === "error" && (
            <div className="text-red flex items-center justify-center gap-2 text-destructive text-sm font-medium ">
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-red-500">Upload failed. Please try again.</span>
            </div>
          )}

          {status === "non_valid" && (
            <div className="flex items-center justify-center gap-2 text-destructive text-sm font-medium ">
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-red-500 ">Please send a valid contract.</span>
            </div>
          )}


        </div>
      </div>

      {showRes && analysisData && (
        <div className="mt-8 animate-in slide-in-from-bottom-4 duration-700">
          <AnalysisResultView data={analysisData} />
        </div>
      )}
      {uploading && (
        <div className="fixed inset-0 z-[100] cursor-wait bg-background/20 ">
          {/* Optional: Add a centered loader so the user knows why they are blocked */}
          <div className="flex h-full w-full items-center justify-center">

          </div>
        </div>
      )}
    </>
  )
}