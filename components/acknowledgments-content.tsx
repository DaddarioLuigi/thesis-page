"use client"

import { useState } from "react"
import { Pencil, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const defaultText = `Scrivi qui i tuoi ringraziamenti...

Questo spazio e' dedicato a te. Ringrazia chi ti ha supportato durante il percorso di tesi: il tuo relatore Prof. Paolo Napoletano, il co-relatore Alex Graudenzi, i compagni di corso, la famiglia, gli amici.

Racconta il tuo viaggio attraverso il mondo degli automi cellulari neurali, le notti passate a debuggare codice, le soddisfazioni dei risultati ottenuti.`

export function AcknowledgmentsContent() {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(defaultText)
  const [editBuffer, setEditBuffer] = useState(defaultText)

  const handleSave = () => {
    setText(editBuffer)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditBuffer(text)
    setIsEditing(false)
  }

  return (
    <article className="relative">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">
          I miei ringraziamenti
        </h2>
        {!isEditing ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditBuffer(text)
              setIsEditing(true)
            }}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Pencil className="w-4 h-4" />
            <span className="hidden sm:inline">Modifica</span>
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
              className="gap-1 text-muted-foreground"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Annulla</span>
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              className="gap-1"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Salva</span>
            </Button>
          </div>
        )}
      </div>

      {isEditing ? (
        <textarea
          value={editBuffer}
          onChange={(e) => setEditBuffer(e.target.value)}
          className="w-full min-h-[400px] p-5 rounded-lg border border-input bg-card text-card-foreground font-serif text-lg leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Scrivi i tuoi ringraziamenti qui..."
          autoFocus
        />
      ) : (
        <div className="prose-custom">
          {text.split("\n").map((paragraph, i) => (
            <p
              key={i}
              className="font-serif text-lg leading-relaxed text-foreground/90 mb-5 last:mb-0"
            >
              {paragraph || "\u00A0"}
            </p>
          ))}
        </div>
      )}
    </article>
  )
}
