import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Lock, MonitorSmartphone } from "lucide-react"

const floatingCards = [
  {
    title: "Validation signée",
    subtitle: "Document complet et horodaté",
    image: "/images/app-success.png",
    className: "left-1 top-6 sm:left-0 sm:top-8 lg:-left-6 lg:top-10",
  },
  {
    title: "Signature client",
    subtitle: "Lecture, validation, signature",
    image: "/images/app-signature.png",
    className: "right-1 top-10 sm:right-0 sm:top-16 lg:-right-8 lg:top-20",
  },
  {
    title: "Documents & templates",
    subtitle: "Types prêts à l’emploi",
    image: "/images/app-templates.png",
    className: "left-2 bottom-12 sm:left-2 sm:bottom-10 lg:-left-8 lg:bottom-12",
  },
  {
    title: "Preuve générée",
    subtitle: "PDF clair et archivable",
    image: "/images/app-pdf.png",
    className: "right-2 bottom-8 sm:right-2 sm:bottom-4 lg:-right-6 lg:bottom-8",
  },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/[0.035] via-background to-background pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_72%_20%,rgba(72,81,212,0.16),transparent_32%),radial-gradient(circle_at_18%_18%,rgba(70,190,122,0.10),transparent_30%)]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div className="max-w-xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_0_6px_rgba(72,81,212,0.10)]" />
              <span className="text-sm font-semibold text-primary">
                La plateforme de validation et traçabilité client
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.85rem]">
              Tout ce qui protège votre activité.
              <span className="mt-2 block text-primary">
                Enfin réuni au même endroit.
              </span>
            </h1>

            <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Signatures, validations, photos, suivi et historique client.
              Consentify centralise chaque étape importante de votre relation
              client.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-primary px-8 py-6 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/30"
              >
                <Link
                  href="https://app.consentify.fr"
                  className="flex items-center gap-2"
                >
                  Tester gratuitement
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-xl border-2 border-primary/25 bg-white px-8 py-6 text-base font-semibold text-foreground shadow-lg shadow-primary/[0.06] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Link href="#cas-usage" className="flex items-center gap-2">
                  Voir les cas d&apos;usage
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>7 jours d&apos;essai gratuit</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                <span>Sans engagement</span>
              </div>
              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-primary" />
                <span>Mobile, tablette & ordinateur</span>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-[560px] w-full max-w-[660px] overflow-visible sm:h-[650px] lg:h-[720px]">
            <div className="absolute inset-8 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 bg-[radial-gradient(circle,rgba(72,81,212,0.08),transparent_62%)] sm:h-[520px] sm:w-[520px]" />

            <div className="absolute left-1/2 top-1/2 z-20 w-[235px] -translate-x-1/2 -translate-y-1/2 rotate-[3deg] sm:w-[310px]">
              <div className="rounded-[2.5rem] bg-[#111] p-2 shadow-2xl shadow-foreground/25 ring-4 ring-primary/80 sm:rounded-[2.75rem]">
                <div className="overflow-hidden rounded-[2rem] bg-[#111] sm:rounded-[2.25rem]">
                  <Image
                    src="/images/app-fiche-client.png"
                    alt="Aperçu réel de l'application Consentify"
                    width={390}
                    height={844}
                    className="block h-auto w-full"
                    priority
                  />
                </div>
              </div>
            </div>

            {floatingCards.map((card) => (
              <div
                key={card.title}
                className={`absolute z-30 w-32 rounded-2xl border border-border/70 bg-white/95 p-2 shadow-xl shadow-foreground/[0.08] backdrop-blur-md sm:w-40 sm:p-3 ${card.className}`}
              >
                <div className="mb-2 overflow-hidden rounded-xl border border-border/60 bg-muted/30">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={180}
                    height={120}
                    className="block h-16 w-full object-cover object-top sm:h-24"
                  />
                </div>
                <p className="text-[11px] font-bold leading-tight text-foreground sm:text-xs">
                  {card.title}
                </p>
                <p className="mt-1 text-[10px] leading-snug text-muted-foreground sm:text-[11px]">
                  {card.subtitle}
                </p>
              </div>
            ))}

            <div className="absolute left-[18%] top-[29%] h-px w-24 rotate-12 bg-gradient-to-r from-transparent via-primary/40 to-transparent sm:w-32" />
            <div className="absolute right-[16%] top-[35%] h-px w-24 -rotate-12 bg-gradient-to-r from-transparent via-primary/40 to-transparent sm:w-32" />
            <div className="absolute bottom-[28%] left-[17%] h-px w-24 -rotate-12 bg-gradient-to-r from-transparent via-primary/40 to-transparent sm:w-32" />
            <div className="absolute bottom-[26%] right-[18%] h-px w-24 rotate-12 bg-gradient-to-r from-transparent via-primary/40 to-transparent sm:w-32" />
          </div>
        </div>
      </div>
    </section>
  )
}
