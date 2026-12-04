import agentGateLogoLight from '../media/brand/agentgate-light.svg'
import agentGateLogoDark from '../media/brand/agentgate-dark.svg'
import autoPaylotLogoLight from '../media/brand/autopaylot-light.svg'
import autoPaylotLogoDark from '../media/brand/autopaylot-dark.svg'
import brsLogoLight from '../media/brand/business-resource-scheduler-light.svg'
import brsLogoDark from '../media/brand/business-resource-scheduler-dark.svg'
import elogLogoLight from '../media/brand/earnlogic-light.svg'
import elogLogoDark from '../media/brand/earnlogic-dark.svg'
import fosLogoLight from '../media/brand/familyos-light.svg'
import fosLogoDark from '../media/brand/familyos-dark.svg'
import lciLogoLight from '../media/brand/legacyci-light.svg'
import lciLogoDark from '../media/brand/legacyci-dark.svg'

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
