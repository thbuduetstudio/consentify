import { PenTool, Camera, History, MonitorSmartphone, FileCheck, FolderOpen, Send, Shield } from "lucide-react"

const features = [
  { icon: PenTool, title: "Signatures digitales", description: "Une validation claire, lisible et archivée automatiquement." },
  { icon: Camera, title: "Photos & preuves", description: "Ajoutez les éléments visuels utiles au bon dossier client." },
  { icon: History, title: "Historique client", description: "Documents, suivis, remarques et preuves au même endroit." },
  { icon: MonitorSmartphone, title: "Multi-support", description: "Utilisable sur mobile, tablette et ordinateur." },
  { icon: FileCheck, title: "Validations détaillées", description: "Chaque point important peut être lu et approuvé séparément." },
  { icon: FolderOpen, title: "Templates prêts à l’emploi", description: "Gagnez du temps avec des modèles adaptés aux métiers." },
  { icon: Send, title: "Envoi automatique", description: "Le document signé est envoyé et conservé pour vos archives." },
  { icon: Shield, title: "Traçabilité complète", description: "Une preuve structurée, horodatée et facile à retrouver." },
]

export function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="border-y border-border/30 bg-muted/25 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Fonctionnalités</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tout ce dont vous avez besoin. Simplement.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/[0.05]">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <feature.icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="mb-2 text-sm font-bold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
