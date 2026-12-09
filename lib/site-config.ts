// Remplacez chaque valeur entre crochets par vos informations réelles.
export const siteConfig = {
  name: "Laurence Champagne",
  title: "Psychologue",
  city: "[Ville], Québec",
  email: "laurence-champagne@outlook.com",
  phone: "[000 000-0000]",
  address: "1950 Boulevard René-Gaultier - Bureau 206, Varennes, QC, J3X 1P5",
  hours: "[Heures de disponibilité]",
  permitNumber: "[Numéro de permis]",
} as const

export const navLinks = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#a-propos", label: "À propos" },
] as const

const consultationBody = `Bonjour,

Je souhaite faire une demande de consultation. Voici mes informations :

Mon nom ou nom de l'adolescent (si la demande est pour votre enfant) :

Âge de la personne pour qui la demande est effectuée :

Motif de consultation :

Numéro de téléphone :

Disponibilités :

Type de suivi souhaité (téléconsultation ou en présence) :

Référé par qui (facultatif) :

Merci,`

export const consultationEmailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Demande de consultation")}&body=${encodeURIComponent(consultationBody.replace(/\n/g, "\r\n"))}`
