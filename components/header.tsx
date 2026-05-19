"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/consentify-logo.png"
              alt="Consentify"
              width={44}
              height={44}
              priority
              className="h-11 w-11 rounded-xl object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              Consentify
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            <Link href="#fonctionnalites" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#cas-usage" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Cas d&apos;usage
            </Link>
            <Link href="#tarifs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tarifs
            </Link>
          </div>

          <div className="hidden md:flex md:items-center">
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2 rounded-lg font-medium shadow-lg shadow-primary/20">
              <Link href="https://app.consentify.fr" className="flex items-center gap-2">
                Tester gratuitement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-border/40">
            <div className="flex flex-col gap-1">
              <Link href="#fonctionnalites" className="text-base font-medium text-muted-foreground hover:text-foreground px-3 py-3 rounded-lg hover:bg-muted/50" onClick={() => setMobileMenuOpen(false)}>
                Fonctionnalités
              </Link>
              <Link href="#cas-usage" className="text-base font-medium text-muted-foreground hover:text-foreground px-3 py-3 rounded-lg hover:bg-muted/50" onClick={() => setMobileMenuOpen(false)}>
                Cas d&apos;usage
              </Link>
              <Link href="#tarifs" className="text-base font-medium text-muted-foreground hover:text-foreground px-3 py-3 rounded-lg hover:bg-muted/50" onClick={() => setMobileMenuOpen(false)}>
                Tarifs
              </Link>

              <div className="pt-4 mt-2 border-t border-border/40">
                <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium">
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
