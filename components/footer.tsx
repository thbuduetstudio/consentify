import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          {/* Logo and tagline */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Image
              src="/images/consentify-logo.png"
              alt="Consentify"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
              Tout ce qui protège votre activité, enfin centralisé.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-10">
            <Link href="#cas-usage" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Cas d&apos;usage
            </Link>
            <Link href="#fonctionnalites" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Fonctionnalités
            </Link>
            <Link href="#tarifs" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
              Tarifs
            </Link>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-16 pt-8 border-t border-border/30 flex justify-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Consentify. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
