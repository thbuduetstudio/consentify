import { Sparkles, Wrench, Truck, HeartHandshake } from "lucide-react"

const useCases = [
  {
    icon: Sparkles,
    title: "Instituts & esthétique",
    description: "Consentements, contre-indications, photos, recommandations post-soin et historique client centralisé.",
    examples: ["Laser", "Maquillage permanent", "Suivi post-soin"],
  },
  {
    icon: Wrench,
    title: "Artisans & chantiers",
    description: "Validation de devis, photos d’avancement, réserves, réception de travaux et signature finale.",
    examples: ["Avant / après", "Réserves", "Réception"],
  },
  {
    icon: Truck,
    title: "SAV & interventions",
    description: "Compte-rendu d’intervention, preuves photos, remarques client et validation immédiate sur place.",
    examples: ["Dépannage", "Installation", "Livraison"],
  },
  {
    icon: HeartHandshake,
    title: "Coachs & accompagnements",
    description: "Séances, notes, documents partagés, évolutions et validations client conservées dans un même dossier.",
    examples: ["Séances", "Documents", "Suivi"],
  },
]

export function UseCasesSection() {
  return (
    <section id="cas-usage" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Cas d&apos;usage</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Pensé pour les professionnels de terrain.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Des validations concrètes, des preuves utiles, et tout l’historique client retrouvé en quelques secondes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group rounded-3xl border border-border/50 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/[0.06]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/10 bg-primary/5">
                <useCase.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="mb-3 text-lg font-bold text-foreground">{useCase.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{useCase.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {useCase.examples.map((example) => (
                  <span key={example} className="rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    {example}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
