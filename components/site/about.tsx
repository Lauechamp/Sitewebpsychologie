export function About() {
  return (
    <section id="a-propos" className="scroll-mt-20 bg-[#d6c7b9] text-foreground">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-14 px-6 py-24 md:gap-16 md:py-28">
        <div className="flex w-full flex-col gap-4 border-y border-primary/25 py-8 text-center">
          <h2 className="font-serif text-3xl font-medium md:text-4xl">Service offert</h2>
          <p className="text-base md:text-lg">
            Psychothérapie individuelle auprès des adolescents et adultes : <strong>16 ans et plus</strong>
          </p>
          <p className="text-base leading-relaxed text-foreground/80 md:text-lg">
            Mes services professionnels sont offerts en bureau privé situé à Varennes (Rive-Sud de Montréal), ainsi qu’en télépsychologie.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 text-left text-base leading-8 md:text-justify md:text-lg md:leading-8">
          <h2 className="mb-2 text-left font-serif text-3xl font-medium md:text-4xl">À propos de moi</h2>
          <p>Je suis titulaire d’un doctorat en psychologie (D. Psy.) de l’Université du Québec en Outaouais et membre de l’Ordre des psychologues du Québec depuis 2026.</p>
          <p>Au cours de ma formation universitaire, j’ai développé mes connaissances et mes compétences auprès de clientèles variées, notamment grâce à mon parcours au sein du programme clinique jeunes et familles, ainsi qu’à mes stages auprès d’une clientèle adulte. Ces expériences m’ont permis d’accompagner des personnes rencontrant différentes difficultés sur le plan émotionnel et relationnel, notamment en lien avec l’anxiété, l’humeur, l’estime de soi et les relations interpersonnelles.</p>

          <h3 className="mt-4 text-left font-serif text-2xl font-medium md:text-3xl">Mon approche</h3>
          <p>Je privilégie une approche cognitivo-comportementale intégrative, en adaptant mes interventions aux besoins et à la réalité de chaque personne. Je m’appuie, entre autres, sur des éléments de la thérapie des schémas et de la thérapie d’acceptation et d’engagement (ACT). Ouverte à différentes approches thérapeutiques, je souhaite continuer à élargir mes perspectives et à développer ma pratique afin de mieux accompagner les personnes que je rencontre.</p>

          <h3 className="mt-4 text-left font-serif text-2xl font-medium md:text-3xl">La relation thérapeutique</h3>
          <p>J’accorde également une grande importance à la relation thérapeutique, que je considère comme un élément central du processus de changement. Je souhaite avant tout créer un espace sécurisant, où nous pourrons établir une relation de confiance. Vous trouverez en moi une personne authentique et chaleureuse, animée par le désir sincère de vous offrir un espace bienveillant. Au fil de nos échanges, j’aspire à vous soutenir dans l’exploration de vos expériences affectives, ainsi que dans la compréhension de vos besoins et des difficultés que vous rencontrez.</p>

          <p className="mt-4 border-l-2 border-primary/50 pl-6 text-left font-serif text-2xl italic leading-relaxed md:text-3xl">Parce que chaque parcours est unique, c’est avec plaisir que je vous accompagnerai dans le vôtre.</p>
        </div>
      </div>
    </section>
  )
}
