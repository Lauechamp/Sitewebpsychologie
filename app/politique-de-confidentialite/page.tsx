import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Politique de confidentialité | Laurence Champagne",
  description: "Renseignements sur la confidentialité des communications et la protection des renseignements personnels.",
}

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-16 text-sm leading-7 md:py-20">
          <h1 className="font-serif text-3xl font-medium md:text-4xl">Politique de confidentialité</h1>
          <p>
            Dans le cadre de ma pratique en psychologie, je m’engage à respecter la vie privée et à protéger les renseignements personnels, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Loi 25) et au Code de déontologie des psychologues.
          </p>
          <p>
            Les renseignements personnels transmis volontairement par l’intermédiaire de ce site Web sont utilisés uniquement pour répondre aux demandes de consultation et assurer les communications professionnelles.
          </p>
          <p>
            Des mesures de sécurité sont mises en place afin d’assurer la confidentialité et la protection des renseignements personnels. Ceux-ci ne sont ni vendus ni partagés, sauf avec les fournisseurs de services technologiques soumis à des obligations de confidentialité ou lorsque la loi le permet.
          </p>
          <p>
            Toute personne peut demander l’accès à ses renseignements personnels, leur rectification ou le retrait de son consentement, conformément aux dispositions légales applicables.
          </p>
          <p>
            Pour joindre la responsable de la protection des renseignements personnels, Dre Laurence Champagne, psychologue, veuillez écrire à l’adresse suivante :{" "}
            <a href={`mailto:${siteConfig.email}`} className="break-words underline underline-offset-4">{siteConfig.email}</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
