export interface HeroCta {
  id: string
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

export interface HeroContentData {
  eyebrow: string
  title: string
  description: string
  backgroundImage: string
  ctas: HeroCta[]
}
