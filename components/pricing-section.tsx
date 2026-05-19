import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const benefits = [
  "7 jours d'essai gratuit",
  "Sans engagement",
  "Templates inclus",
  "Mises à jour incluses",
  "Mobile, tablette & ordinateur",
]

export function PricingSection() {
  return (
    <section id="tarifs" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Tarifs</p>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple, clair et sans engagement.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Commencez avec 7 jours d’essai, puis choisissez le rythme qui vous convient.
            </p>
          </div>

          <div className="rounded-3xl border border-border/50 bg-card p-8 shadow-xl shadow-primary/[0.04] lg:p-10">
            <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-center">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold tracking-tight text-foreground">29</span>
                  <span className="text-2xl font-bold text-foreground">€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
                <p className="mt-3 text-base font-semibold text-primary">
                  ou 290€/an — 2 mois offerts
                </p>
              </div>

              <ul className="space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-foreground">
                    <Check className="h-5 w-5 flex-shrink-0 text-primary" strokeWidth={2.6} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              asChild
              size="lg"
              className="mt-8 w-full rounded-xl bg-primary py-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25"
            >
              <Link href="https://app.consentify.fr" className="flex items-center justify-center gap-2">
                Commencer maintenant
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
