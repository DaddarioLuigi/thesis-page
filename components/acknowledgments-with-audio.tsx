"use client"

import { useCallback, useRef, useState } from "react"
import { AcknowledgmentsContent } from "./acknowledgments-content"
import { TextToSpeech } from "./text-to-speech"

export function AcknowledgmentsWithAudio() {
  const contentRef = useRef<HTMLDivElement>(null)
  const [, setTick] = useState(0)

  const getText = useCallback(() => {
    if (!contentRef.current) return ""
    const paragraphs = contentRef.current.querySelectorAll("p")
    return Array.from(paragraphs)
      .map((p) => p.textContent || "")
      .filter((t) => t.trim())
      .join(". ")
  }, [])

  return (
    <div className="flex flex-col gap-8">
      <div ref={contentRef} onChange={() => setTick((t) => t + 1)}>
        <AcknowledgmentsContent />
      </div>
      <TextToSpeech getText={getText} />
    </div>
  )
}
