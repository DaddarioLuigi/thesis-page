"use client"

const ACKNOWLEDGMENTS_TEXT = `Sarà molto complesso ringraziare le stesse persone che ho ringraziato solo poco più di un paio di anni fa, ma proverò comunque a farlo nel modo migliore possibile.

Grazie zio e zia per essere qui oggi, in un giorno così importante per me. Anche se da tre anni la distanza ci separa, il nostro rapporto non è mai cambiato e questo, per me, significa davvero tantissimo. Io sono cresciuto, ma in fondo resto sempre lo stesso ragazzino che in campeggio vi dava fastidio e cercava in tutti i modi di farvi sorridere. Voi, però, siete sempre rimasti gli stessi. E per questo vi ringrazio davvero, di cuore.

Grazie a Renzo, Angela e Pietta per tutto il supporto che ci avete dato in questi anni, per l'interesse e l'attenzione che avete sempre dimostrato nei nostri confronti e per avermi fatto sentire, in ogni momento, quanto mi vogliate bene. Vorrei che sapeste quanto io sia felice e profondamente grato per questo.

Ringrazio Andrea per tutto il bene che riesce a trasmettere senza nemmeno accorgersene. Non posso che ringraziarti per esserci sempre stato. Sarò sempre pronto a supportarti, così come tu hai sempre fatto con me. Ti scrivo questi ringraziamenti mentre guardo la nostra foto in riva al mare e penso a quanto sia bello riuscire a sentire così tanto affetto, con una semplicità che solo i rapporti veri riescono ad avere.


Grazie Lilla. Scrivo queste parole con tanto orgoglio, e sono sicuro che tu lo sia tanto quanto lo sono io. In questi tre anni a Milano sono cambiate tante cose e ormai non viviamo più sotto lo stesso tetto. Le cose evolvono, cambiano, prendono nuove strade, ma, come tu mi hai sempre insegnato, le emozioni più pure e sincere rimangono. Molte cose, invece, non sono cambiate: il nostro rapporto, nonostante la distanza, è rimasto sempre lo stesso e, se possibile, si è rafforzato ancora di più. Sarai sempre una parte della mia casa e il mio principale punto di riferimento. Ti voglio tanto bene. Tuo figlio. Sono fiero di esserlo e ti ringrazio per la costanza e l'amore con cui riesci a dedicarmi ogni momento della tua vita.

Grazie papà. So che sei felice di essere qui oggi, e io lo sono altrettanto. Sono davvero contento che tu ci sia. Ti voglio bene.

Grazie Nina, che nonostante l'età riesce ancora ad amarci con la stessa presenza, la stessa dolcezza e lo stesso affetto di sempre.

Gabriele, il tempo passa ma il tuo orologio impermeabile è ancora pieno d'acqua e fermo a quel giorno in cui ci siamo conosciuti. Grazie per tutto l'entusiasmo che mi dimostri a ogni mio piccolo successo e per l'attenzione che hai sempre nei miei confronti. Sei, per me, la rappresentazione più sincera e autentica del significato della parola amico.

Rosanna, sei oggettivamente la persona più strana che io conosca: energica, affettuosa (quando serve!), ma anche incredibilmente testarda. Ricordo molto bene la notte in cui sono partito per venire a Milano. Ero felice, ma anche un po' triste. Sapevo che non sarebbe stato facile perché, diciamocelo chiaramente, è sempre bello sentire la porta della mia camera aprirsi e vedere uno zombie che ha bisogno di compagnia per fare colazione.
Alla fine sei riuscita a venire anche tu a Milano. Potrei dire a darmi fastidio, ma in fondo voglio che tu sappia che la tua presenza qui mi fa sentire un po' più tranquillo, un po' più al sicuro. Voglio che tu sappia quanto io creda in te, nella tua forza e nella tua intelligenza. Ricordati sempre che non esistono limiti: esiste solo ciò che desideri davvero. Io sarò sempre qui, pronto a supportarti. Ti voglio bene. Mille volte grazie.

Ringrazio Cilla, ormai mia compagna di vita. Ricordo nitidamente la lucidità (sono chiaramente ironico) con cui abbiamo scelto il primo quadrilocale in cui vivere: 22 mq, dove per tre mesi non mi sono lavato. Meraviglioso, vero?
Andare a vivere insieme è stato un passo importante, complesso ma, per quanto mi riguarda, sicuramente la scelta migliore. È stato bello condividere ogni passo di questo percorso, rimanendo in un posto che, alla fine, è diventato casa. Probabilmente non sarà la nostra soluzione definitiva, probabilmente non resteremo per sempre in questa città, però tutto questo fa parte del nostro percorso e sarà sempre bellissimo poterlo ricordare con affetto.
Grazie per aver seguito il mio percorso passo dopo passo, per aver creduto in me e per aver supportato ogni mia scelta, aiutandomi. Grazie per essere sempre la mia prima sostenitrice, anche quando io stesso avevo dei dubbi, e grazie anche per essere sempre pronta ad ascoltarmi. Sarò sempre al tuo fianco. Ti amo infinitamente.

Nonno, questo traguardo lo dedico a te.`

export function AcknowledgmentsContent() {
  const paragraphs = ACKNOWLEDGMENTS_TEXT.split("\n\n").filter((p) => p.trim())

  return (
    <article className="relative">
      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6">
        I miei ringraziamenti
      </h2>

      <div className="prose-custom">
        {paragraphs.map((paragraph, i) => (
          <p
            key={i}
            className="font-serif text-lg leading-relaxed text-foreground/90 mb-5 last:mb-0"
          >
            {paragraph.split("\n").map((line, j) => (
              <span key={j}>
                {line}
                {j < paragraph.split("\n").length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
        ))}
      </div>
    </article>
  )
}
