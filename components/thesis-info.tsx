import { BookOpen, GraduationCap, Users, FlaskConical } from "lucide-react"

const details = [
  {
    icon: GraduationCap,
    label: "Programma",
    value: "MSc Artificial Intelligence for Science and Technology",
  },
  {
    icon: Users,
    label: "Relatore",
    value: "Prof. Paolo Napoletano",
  },
  {
    icon: Users,
    label: "Co-relatore",
    value: "Alex Graudenzi",
  },
  {
    icon: BookOpen,
    label: "Titolo",
    value: "Comprehensive assessment of MNCA for modeling complex biological systems",
  },
  {
    icon: FlaskConical,
    label: "Tema",
    value: "Mixture Neural Cellular Automata, modellazione di dinamiche tessutali, segmentazione microscopica",
  },
]

export function ThesisInfo() {
  return (
    <aside className="border border-border rounded-lg bg-card p-6">
      <h2 className="font-serif text-xl font-semibold text-card-foreground mb-5">
        La Tesi
      </h2>
      <dl className="flex flex-col gap-4">
        {details.map((d) => (
          <div key={d.label} className="flex items-start gap-3">
            <d.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground font-sans">
                {d.label}
              </dt>
              <dd className="text-sm text-card-foreground font-sans leading-relaxed mt-0.5">
                {d.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-6 pt-5 border-t border-border">
        <blockquote className="text-sm text-muted-foreground font-serif leading-relaxed">
          {'"Nothing is as practical as a good theory."'}
          <span className="block mt-1 text-xs text-muted-foreground/70">
            {"— Kurt Lewin"}
          </span>
        </blockquote>
      </div>
    </aside>
  )
}
