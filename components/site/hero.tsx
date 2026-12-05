import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { BookingButton } from "./booking-button"

export function Hero() {
  return (
    <section id="accueil" className="scroll-mt-20 flex flex-col md:min-h-[80vh] md:flex-row">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-secondary px-6 py-20 text-center md:py-24">
        <h1 className="whitespace-nowrap font-serif text-[clamp(1rem,7vw,2.5rem)] font-medium leading-tight text-foreground md:text-[clamp(1rem,3.5vw,3rem)]">
          Dre {siteConfig.name}
        </h1>
        <span aria-hidden="true" className="h-px w-32 bg-foreground/70" />
        <p className="text-lg text-foreground/80">{siteConfig.title}</p>
        <BookingButton className="mt-2 px-10 py-4 text-base" />
      </div>

      <div className="flex flex-1 items-center justify-center bg-background px-6 py-16">
        <div className="relative aspect-[2/3] w-full max-w-xs lg:max-w-sm xl:max-w-md overflow-hidden bg-secondary">
          <Image
            src="/images/laurence-champagne.jpg"
            alt="Laurence Champagne, psychologue"
            fill
            priority
            sizes="(min-width: 1280px) 448px, (min-width: 1024px) 384px, (min-width: 768px) 320px, min(320px, calc(100vw - 48px))"
            className="-rotate-[0.9deg] scale-[1.03] object-cover object-top"
          />
        </div>
      </div>
    </section>
  )
}
