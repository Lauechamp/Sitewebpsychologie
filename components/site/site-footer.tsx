import { consultationEmailHref, siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-[#c4b1a0] text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:gap-12 md:py-24">
        <div className="flex items-center gap-6 md:flex-1">
          <h2 className="shrink-0 font-serif text-4xl font-medium">Coordonnées</h2>
          <span aria-hidden="true" className="h-px flex-1 bg-foreground/40" />
        </div>
        <div className="flex min-w-0 flex-col gap-3 text-lg md:flex-1">
          <p>{siteConfig.address}</p>
          <a href={consultationEmailHref} className="break-words underline-offset-4 transition-colors hover:underline">
            {siteConfig.email}
          </a>
        </div>
      </div>

      <div className="border-t border-foreground/15 px-6 py-5 text-center text-sm">
        <a href="/politique-de-confidentialite" className="underline underline-offset-4 hover:text-primary">
          Politique de confidentialité
        </a>
      </div>

      <div className="border-t border-primary-foreground/15 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-center text-sm leading-relaxed">
          <h2 className="mb-2 font-serif text-2xl font-medium">Ressources en cas d’urgence</h2>
          <p>
            <strong className="font-semibold">Centre de prévention du suicide :</strong>{" "}
            <a href="tel:18662773553" className="underline underline-offset-4">1 866 APPELLE (1 866 277-3553)</a>
            , texto au{" "}
            <a href="sms:535353" className="underline underline-offset-4">535353</a>
            {" ou "}
            <a href="https://suicide.ca" className="underline underline-offset-4">https://suicide.ca</a>
          </p>
          <p className="font-semibold">
            En cas de danger immédiat : <a href="tel:911" className="underline underline-offset-4">911</a>.
          </p>
        </div>
      </div>
    </footer>
  )
}
