export interface AboutFeature {
  id: string
  title: string
  description: string
}

export interface AboutStat {
  id: string
  value: string
  label: string
}

export interface AboutContentData {
  eyebrow: string
  title: string
  description: string
  features: AboutFeature[]
  stats: AboutStat[]
  image: string
}
