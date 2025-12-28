"use client"

import React, { useState, useEffect } from "react"
import { Loader2, Send, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import AnalysisResultView from "@/components/Show-data.jsx"
import { incrementUserUsage } from "@/app/actions"
import { useRouter } from "next/navigation"


const supabase = createClient()


export default function TextSupportBox() {
  const [text, setText] = useState("")
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState("idle")
  const [user, setUser] = useState(null)
  const [showRes, setShowRes] = useState(false)
  const [analysisData, setAnalysisData] = useState(null)
  // Added state to store response
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    fetchUser()
  }, [])

  const handleSendText = async () => {
    if (!text.trim() || !user) return // Ensure user exists before proceeding

    setUploading(true)
    setStatus("idle")

    const formData = new FormData()
    formData.append("text", text)

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      })

      if (res.ok) {
        const data = await res.json()

        if (!data || data.length === 0) {

          setStatus("non_valid");
          setText("")

          return;
        }

        // Calculate scores
        const scores = data.map(item => item.rate)
        const total = scores.reduce((sum, score) => sum + score, 0)
        const no_round_avg = data.length > 0 ? total / data.length : 0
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


        // Save to Supabase
        await supabase
          .from("Contracts")
          .insert([
            {
              contract_data: data,
              user_id: user.id,
              Score: avgScore
            }
          ])

        setAnalysisData(data) // Store data for the UI
        setShowRes(true)
        setStatus("success")
        setText("")
      } else {
        setStatus("error")
      }
    } catch (error) {
      console.error("Submission failed:", error)
      setStatus("error")
    } finally {
      setUploading(false)
    }
  }

  return (
    <>
      <div className="w-full max-w-md mx-auto space-y-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Paste text for analysis
          </label>
          <Textarea
            placeholder="Type or paste your content here..."
            value={text}
            onChange={e => setText(e.target.value)}
            className="min-h-[150px] resize-none focus-visible:ring-primary overflow-y-auto max-h-60"
          />
        </div>

        <Button
          onClick={handleSendText}
          disabled={uploading || !text.trim() || status === "success"}
          className="w-full transition-all"
          variant={status === "success" ? "outline" : "default"}
        >
          {uploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : status === "success" ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
              Analyzed!
            </>
          ) : status === "non_valid" ? (
            <>
              <Send className="mr-2 h-4 w-4" />
              Analyze Text
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Analyze Text
            </>
          )}
        </Button>

        {status === "error" && (
          <p className="text-red-500 text-xs text-center font-medium">
            Upload failed. Please try again.
          </p>
        )}

        {status === "non_valid" && (
          <p className="text-red-500 text-xs text-center font-medium">
            Please send a valid contract.
          </p>
        )}

        {status === "success" && (
          <button
            onClick={() => {
              setStatus("idle")
              setShowRes(false)
              router.refresh()
            }}
            className="text-xs text-zinc-500 w-full text-center hover:underline"
          >
            Send another piece of text
          </button>
        )}</div>

      <div className="w-full p-2"></div>
      {/* Pass the stored state analysisData instead of the local variable res */}
      {showRes && analysisData && <AnalysisResultView data={analysisData} />}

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