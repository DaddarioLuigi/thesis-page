"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { Play, Pause, Square, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TextToSpeechProps {
  getText: () => string
}

export function TextToSpeech({ getText }: TextToSpeechProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoice, setSelectedVoice] = useState("")
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  useEffect(() => {
    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices()
      if (available.length > 0) {
        setVoices(available)
        // Try to find a good Italian voice, or fallback to any good voice
        const italianVoice = available.find(
          (v) => v.lang.startsWith("it") && v.name.toLowerCase().includes("google")
        ) || available.find(
          (v) => v.lang.startsWith("it")
        ) || available.find(
          (v) => v.name.toLowerCase().includes("google") || v.name.toLowerCase().includes("samantha")
        ) || available[0]
        if (italianVoice) {
          setSelectedVoice(italianVoice.name)
        }
      }
    }
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  const handlePlay = useCallback(() => {
    if (isPaused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
      setIsPlaying(true)
      return
    }

    const text = getText()
    if (!text.trim()) return

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const voice = voices.find((v) => v.name === selectedVoice)
    if (voice) utterance.voice = voice
    utterance.rate = 0.95
    utterance.pitch = 1.0
    utterance.volume = isMuted ? 0 : 1

    utterance.onend = () => {
      setIsPlaying(false)
      setIsPaused(false)
    }
    utterance.onerror = () => {
      setIsPlaying(false)
      setIsPaused(false)
    }

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
    setIsPlaying(true)
    setIsPaused(false)
  }, [getText, isPaused, voices, selectedVoice, isMuted])

  const handlePause = useCallback(() => {
    window.speechSynthesis.pause()
    setIsPaused(true)
    setIsPlaying(false)
  }, [])

  const handleStop = useCallback(() => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setIsPaused(false)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m)
  }, [])

  return (
    <div className="flex flex-col gap-3 p-5 rounded-lg border border-border bg-card">
      <div className="flex items-center gap-2 mb-1">
        <Volume2 className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-sans font-medium text-card-foreground">
          Ascolta i ringraziamenti
        </h3>
      </div>

      {voices.length > 0 && (
        <select
          value={selectedVoice}
          onChange={(e) => setSelectedVoice(e.target.value)}
          className="w-full text-xs p-2 rounded border border-input bg-background text-foreground font-sans focus:outline-none focus:ring-2 focus:ring-ring"
          disabled={isPlaying}
        >
          {voices.map((voice) => (
            <option key={voice.name} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      )}

      <div className="flex items-center gap-2">
        {!isPlaying ? (
          <Button
            size="sm"
            onClick={handlePlay}
            className="gap-2 flex-1"
          >
            <Play className="w-4 h-4" />
            {isPaused ? "Riprendi" : "Ascolta"}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            onClick={handlePause}
            className="gap-2 flex-1"
          >
            <Pause className="w-4 h-4" />
            Pausa
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          onClick={handleStop}
          disabled={!isPlaying && !isPaused}
          className="gap-2"
        >
          <Square className="w-4 h-4" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={toggleMute}
          className="gap-2"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </Button>
      </div>

      {(isPlaying || isPaused) && (
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-1 rounded-full ${
                  isPlaying ? "bg-primary animate-pulse" : "bg-muted-foreground/30"
                }`}
                style={{
                  height: `${12 + Math.random() * 12}px`,
                  animationDelay: `${i * 150}ms`,
                }}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-sans">
            {isPlaying ? "In riproduzione..." : "In pausa"}
          </span>
        </div>
      )}
    </div>
  )
}
