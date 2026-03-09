export function Footer() {
  return (
    <footer className="border-t border-border py-10 mt-16">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <p className="text-sm font-sans text-muted-foreground">
            MSc Artificial Intelligence for Science and Technology
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            UniMi &middot; UniMiB &middot; UniPV &middot; A.A. 2024/2025
          </p>
        </div>
        <p className="text-xs text-muted-foreground/60 font-sans">
          Luigi Daddario &middot; Matricola 908294
        </p>
      </div>
    </footer>
  )
}
