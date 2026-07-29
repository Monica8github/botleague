export type FooterLink = {
  label: string
  href: string
}

export type FooterSocialLink = {
  label: string
  href: string
  icon: string
}

export type FooterContent = {
  brandName: string
  description: string
  quickLinks: FooterLink[]
  competitionLinks: FooterLink[]
  contact: {
    email: string
    phone: string
  }
  socialLinks: FooterSocialLink[]
  legalLinks: FooterLink[]
  copyright: string
}
