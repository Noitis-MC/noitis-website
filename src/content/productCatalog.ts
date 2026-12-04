import agentGateLogoLight from '../assets/brand/products/agentgate-light.svg'
import agentGateLogoDark from '../assets/brand/products/agentgate-dark.svg'
import autoPaylotLogoLight from '../assets/brand/products/autopaylot-light.svg'
import autoPaylotLogoDark from '../assets/brand/products/autopaylot-dark.svg'
import brsLogoLight from '../assets/brand/products/business-resource-scheduler-light.svg'
import brsLogoDark from '../assets/brand/products/business-resource-scheduler-dark.svg'
import elogLogoLight from '../assets/brand/products/earnlogic-light.svg'
import elogLogoDark from '../assets/brand/products/earnlogic-dark.svg'
import fosLogoLight from '../assets/brand/products/familyos-light.svg'
import fosLogoDark from '../assets/brand/products/familyos-dark.svg'
import lciLogoLight from '../assets/brand/products/legacyci-light.svg'
import lciLogoDark from '../assets/brand/products/legacyci-dark.svg'

export type ProductSlug =
  | 'agentgate'
  | 'autopaylot'
  | 'business-resource-scheduler'
  | 'earnlogic'
  | 'familyos'
  | 'legacyci'

export type ProductCatalogEntry = {
  slug: ProductSlug
  name: string
  /** Set only when the product is live; its presence is what marks a product as publicly available. */
  publicUrl?: string
  href: string
  logoLight: string
  logoDark: string
}

// Category and description copy lives in the localized content files.
// Public URLs are approved destination links, not local development servers.
export const products: ProductCatalogEntry[] = [
  {
    slug: 'agentgate',
    name: 'AgentGate',
    href: './agentgate.html',
    logoLight: agentGateLogoLight,
    logoDark: agentGateLogoDark,
  },
  {
    slug: 'autopaylot',
    name: 'AutoPaylot',
    href: './autopaylot.html',
    logoLight: autoPaylotLogoLight,
    logoDark: autoPaylotLogoDark,
  },
  {
    slug: 'business-resource-scheduler',
    name: 'Business Resource Scheduler',
    publicUrl: 'https://business-rs.gr/',
    href: './business-resource-scheduler.html',
    logoLight: brsLogoLight,
    logoDark: brsLogoDark,
  },
  {
    slug: 'earnlogic',
    name: 'EarnLogic',
    href: './earnlogic.html',
    logoLight: elogLogoLight,
    logoDark: elogLogoDark,
  },
  {
    slug: 'familyos',
    name: 'FamilyOS',
    publicUrl: 'https://family-os.gr/',
    href: './familyos.html',
    logoLight: fosLogoLight,
    logoDark: fosLogoDark,
  },
  {
    slug: 'legacyci',
    name: 'LegacyCI',
    href: './legacyci.html',
    logoLight: lciLogoLight,
    logoDark: lciLogoDark,
  },
]
