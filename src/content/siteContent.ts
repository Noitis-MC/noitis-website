import type { NoitisLanguage } from '../i18n/LanguageContext'
import { greekSiteContent } from './siteContentGreek'

type ProductCopy = {
  category: string
  description: string
}

type PrincipleCopy = {
  title: string
  text: string
}

export type SiteCopy = {
  hero: {
    eyebrow: string
    title: string
    lead: string
    support: string
    discover: string
    meet: string
  }
  purpose: {
    eyebrow: string
    title: string
    text: string
  }
  products: {
    eyebrow: string
    title: string
    intro: string
    all: string
  }
  productCopy: Record<string, ProductCopy>
  principles: {
    eyebrow: string
    title: string
    items: PrincipleCopy[]
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: string[]
  }
  contact: {
    title: string
    text: string
    email: string
  }
  future: {
    text: string
  }
  home: {
    liveCount: string
    moreInDevelopment: string
    filterLabel: string
    filterAll: string
    selectProduct: string
    storyLabel: string
    principleLabel: string
  }
}

const english: SiteCopy = {
  hero: {
    eyebrow: 'Made in Greece for a wider world',
    title: 'We build software for things that should work better than they do',
    lead: 'Noitis makes focused applications for problems we keep running into in daily life, in business and in technology.',
    support: 'Most of these problems aren’t new. Information is scattered, coordination takes too much manual work, decisions are hard to explain, or a job is harder than it should be because the right tool doesn’t exist yet.',
    discover: 'Explore our products',
    meet: 'About Noitis',
  },
  purpose: {
    eyebrow: 'Why we build',
    title: 'We start with the problem',
    text: 'We look for things that are harder, slower or less reliable than they should be. Sometimes the cost is obvious. Often it’s quieter: having to remember too much, checking three systems before making one decision, never being quite sure the numbers in front of you are right. We look at that first. Then we decide whether software can actually make it simpler.',
  },
  products: {
    eyebrow: 'What we build',
    title: 'Different tools for different problems',
    intro: 'We’re not trying to build one platform that does everything. Each product has its own purpose and its own users. What they share is how we approach the problem.',
    all: 'See all products',
  },
  productCopy: {
    AgentGate: {
      category: 'AI governance',
      description: 'Decide what AI agents can do on their own, what needs a person’s approval and what isn’t allowed at all.',
    },
    AutoPaylot: {
      category: 'Financial obligations',
      description: 'See your recurring payments in one place and plan them before they start competing for the same money.',
    },
    'Business Resource Scheduler': {
      category: 'Operational scheduling',
      description: 'Scheduling that accounts for the people, skills, equipment, space and time a job really needs.',
    },
    EarnLogic: {
      category: 'Compensation intelligence',
      description: 'Connects performance, pay rules and results so every number can be explained.',
    },
    FamilyOS: {
      category: 'Family coordination',
      description: 'One shared place for the schedules, tasks, bookings and information that family life produces.',
    },
    LegacyCI: {
      category: 'Database change intelligence',
      description: 'See how database objects depend on each other and what a change might break before you deploy it.',
    },
  },
  principles: {
    eyebrow: 'How we work',
    title: 'Simple products even when the problem is complex',
    items: [
      { title: 'Understand the real workflow', text: 'Before anything else, we learn how the work is really done, including the awkward parts and the exceptions.' },
      { title: 'Make important information visible', text: 'People should be able to see what the system knows, what it decided and, when it matters, why.' },
      { title: 'Keep people in control', text: 'Automation should take away repetitive work. It shouldn’t make important decisions impossible to follow or override.' },
      { title: 'Plan for the bad days', text: 'People cancel, data goes missing, equipment breaks, connections drop and plans change. The product has to cope with all of it.' },
    ],
  },
  about: {
    eyebrow: 'Noitis',
    title: 'Built in Greece for people everywhere',
    paragraphs: [
      'Noitis started from a simple observation: there are still plenty of problems people have learned to work around instead of fixing. We want to build software for those.',
      'The name comes from the Greek words nous and noesis, meaning mind, thought and the moment an idea takes shape. For us that means understanding a problem clearly, picturing a better way for it to work and then building it.',
    ],
  },
  contact: {
    title: 'Talk to Noitis',
    text: 'Want to talk about a product, a use case, a pilot or a partnership, or just hear what we’re working on? Get in touch directly.',
    email: 'Email Noitis',
  },
  future: {
    text: 'Noitis and its products are still in development. We show what already works, what we’re working on and where each product is heading, and we don’t present unfinished work as finished.',
  },
  home: {
    liveCount: '{live} of {total} products',
    moreInDevelopment: '{count} more in development: {names}',
    filterLabel: 'Filter products',
    filterAll: 'All',
    selectProduct: 'Show details for {name}',
    storyLabel: 'Get to know Noitis',
    principleLabel: 'Principle {n}',
  },
}

export const siteContent: Record<NoitisLanguage, SiteCopy> = {
  en: english,
  el: greekSiteContent,
}

export function replaceName(template: string, name: string) {
  return template.replace('{name}', name)
}

/** Fill every {key} placeholder in a localized template. */
export function fillTemplate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}
