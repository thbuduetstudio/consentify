import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Lock, ShieldCheck } from "lucide-react"

export function CtaSection() {
  return (
    <section id="a-propos" className="bg-background pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-[#08192A] via-[#0D2340] to-primary p-8 shadow-2xl shadow-primary/15 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_30%,rgba(255,255,255,0.16),transparent_22%),radial-gradient(circle_at_90%_20%,rgba(70,190,122,0.18),transparent_26%)]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.25fr_0.85fr]">
            <div className="flex justify-center lg:justify-start">
              <div className="rounded-2xl bg-white/95 p-5 shadow-xl shadow-black/10">
                <Image src="/images/consentify-logo.png" alt="Consentify" width={180} height={48} className="h-auto w-44" />
              </div>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-white lg:text-4xl">
                La confiance de vos clients. La preuve de votre professionnalisme.
              </h2>
              <p className="mt-4 text-lg text-white/75">Enfin, tout au même endroit.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-medium text-white/75 lg:justify-start">
                <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4" /> Sans engagement</span>
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Données sécurisées</span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Button asChild size="lg" className="rounded-xl bg-white px-8 py-6 text-base font-semibold text-primary shadow-xl shadow-black/10 hover:bg-white/95">
                <Link href="https://app.consentify.fr" className="flex items-center gap-2">
                  Tester gratuitement
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
