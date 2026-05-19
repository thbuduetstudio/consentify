"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/consentify-logo.png" alt="Consentify" width={160} height={40} className="h-9 w-auto" priority />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="#fonctionnalites" className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground">Fonctionnalités</Link>
            <Link href="#cas-usage" className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground">Cas d&apos;usage</Link>
            <Link href="#tarifs" className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground">Tarifs</Link>
            <Link href="#a-propos" className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground">À propos</Link>
          </div>

          <div className="hidden md:flex md:items-center">
            <Button asChild className="rounded-lg bg-primary px-5 py-2 font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25">
              <Link href="https://app.consentify.fr" className="flex items-center gap-2">
                Tester gratuitement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <button type="button" className="inline-flex items-center justify-center rounded-lg p-2.5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="sr-only">Ouvrir le menu</span>
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border/40 py-6 md:hidden">
            <div className="flex flex-col gap-1">
              {[
                ["Fonctionnalités", "#fonctionnalites"],
                ["Cas d'usage", "#cas-usage"],
                ["Tarifs", "#tarifs"],
                ["À propos", "#a-propos"],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>
                  {label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border/40 pt-4">
                <Button asChild size="lg" className="w-full rounded-lg bg-primary font-medium text-primary-foreground hover:bg-primary/90">
                  <Link href="https://app.consentify.fr" className="flex items-center justify-center gap-2">
                    Tester gratuitement
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
