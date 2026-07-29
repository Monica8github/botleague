export type EcosystemItem = {
  id: string
  title: string
  description: string
  eyebrow: string
  icon: string
}

export type JoinEcosystemContent = {
  eyebrow: string
  title: string
  description: string
  highlights: string[]
  ctaLabel: string
  ctaHref: string
  items: EcosystemItem[]
}
