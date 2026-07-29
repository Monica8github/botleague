export interface NavItem {
  id: string
  label: string
  href: string
}

export interface NavAction {
  id: string
  label: string
  href: string
  variant: 'primary' | 'secondary'
}
