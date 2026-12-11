import { CONTACT_EMAIL, QUIZ_HREF } from '@/lib/nav'
import {
  OPERATOR_ADDRESS,
  OPERATOR_COUNTRY,
  OPERATOR_NAME,
} from '@/lib/operator'
import { PHOTOS } from '@/lib/photos'
import { SITE_BRAND_FULL, SITE_NAME, SITE_URL, siteHref } from '@/lib/site'

/**
 * Schema.org JSON-LD builders for search engines and AI answer engines.
 *
 * Every company name, address, email, and question count is derived from its
 * single source of truth so structured data can never drift from visible copy.
 */

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export function siteGraphSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: OPERATOR_NAME,
        alternateName: [SITE_NAME, SITE_BRAND_FULL],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: siteHref('/apple-icon.png'),
          width: 180,
          height: 180,
        },
        email: CONTACT_EMAIL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: OPERATOR_ADDRESS,
          addressLocality: 'Tallinn',
          addressCountry: OPERATOR_COUNTRY,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: CONTACT_EMAIL,
          availableLanguage: ['en'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: SITE_BRAND_FULL,
        description:
          'KooS is a private relationship coach being built for the moment a disagreement starts.',
        inLanguage: 'en',
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: siteHref(item.path),
    })),
  }
}

export function homePageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'KooS: learn how your relationship actually works',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: siteHref(PHOTOS.heroCouple.src),
        },
        description:
          'KooS is a private relationship coach being built for the moment an argument starts. Answer a few questions and see the pattern you fall into when you disagree.',
      },
      {
        '@type': 'WebApplication',
        name: `${SITE_NAME} Pattern Reflection`,
        url: siteHref(QUIZ_HREF),
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any',
        inLanguage: 'en',
        creator: { '@id': ORG_ID },
        description:
          'A free reflection quiz about what happens when you disagree, taking about two minutes with no account required.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is KooS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'KOOS-AYO means together, with joy. Written KooS, it is a private relationship intelligence product being built for the thirty seconds between feeling something during a disagreement and deciding how to respond.',
            },
          },
          {
            '@type': 'Question',
            name: 'How is KooS different from asking a general AI chatbot?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A general chatbot gives a one-off answer and never checks whether what it suggested worked. KooS is being designed around a closed feedback loop: capture the moment, separate feeling from story, choose a response, act in real life, and report whether it helped.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does my partner need to join KooS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Everything is designed for one person working on their own side of the relationship. There is no partner view, no shared feed, and no invitation required.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is KooS therapy or counselling?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. KooS is not therapy, counselling, medical care, or legal advice, and it does not diagnose anyone or decide who was right.',
            },
          },
          {
            '@type': 'Question',
            name: 'How is my privacy protected?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The site runs in Frankfurt and the database is hosted in the European Union. The pattern quiz stores answers without your name or email address, runs no tracking pixels or analytics, and your writing is never sold or used for advertising.',
            },
          },
        ],
      },
    ],
  }
}

export function howItWorksSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'How it works', path: '/how-it-works' },
      ]),
      {
        '@type': 'HowTo',
        name: 'How the planned KooS relationship loop would work',
        description:
          'A six-step reflection loop being built to pause before reacting, choose a deliberate response, and measure what works.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Something happened',
            text: 'Put the moment down briefly while it is fresh: what happened, what you feel, and what you are tempted to do.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Understand it',
            text: 'Separate the feeling, the fact, and the story between them, with planned experiences Two Truths and opt-in Challenge Me.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Choose a response',
            text: 'Pause with the planned Reaction Interrupt and pick one of six response directions: pause, calm, curious, constructive, repair, or hold a boundary.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Act in real life',
            text: 'You act rather than the app. A planned Before You Send check would read back how a draft message might land in tone. KooS never sends messages for you.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Say what happened',
            text: 'Report the real-world outcome later with one tap: better, the same, or worse, through the planned Outcome Feedback step.',
          },
          {
            '@type': 'HowToStep',
            position: 6,
            name: 'It gets more useful',
            text: 'Build a private, editable Relationship Playbook of approaches that have genuinely worked in your own situation.',
          },
        ],
      },
    ],
  }
}

export function quizPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Your pattern', path: QUIZ_HREF },
      ]),
      {
        '@type': 'WebPage',
        url: siteHref(QUIZ_HREF),
        name: 'Your pattern: relationship disagreement reflection quiz',
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'A few questions about what happens when you disagree, taking about two minutes with no account required.',
        mainEntity: {
          '@type': 'Quiz',
          name: 'Discover your disagreement pattern',
          about: 'Communication and conflict patterns in relationships',
          educationalAlignment: undefined,
          typicalAgeRange: '18-',
          isAccessibleForFree: true,
        },
      },
    ],
  }
}

export function aboutPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About KooS', path: '/about' },
      ]),
      {
        '@type': 'AboutPage',
        url: siteHref('/about'),
        name: 'About KooS',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function ourStorySchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Our story', path: '/our-story' },
      ]),
      {
        '@type': 'AboutPage',
        url: siteHref('/our-story'),
        name: 'Our story',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function researchPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Research', path: '/research' },
      ]),
      {
        '@type': 'WebPage',
        url: siteHref('/research'),
        name: 'The research behind KooS',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
          '@type': 'Dataset',
          name: 'The AYO Relationship Study',
          description:
            'An anonymous research study exploring what happens during difficult moments in relationships and what support would genuinely help. Summary statistics are published only in aggregate after collection closes.',
          creator: { '@id': ORG_ID },
          isAccessibleForFree: true,
          url: siteHref('/results'),
        },
      },
    ],
  }
}

export function resultsPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Research', path: '/research' },
        { name: 'Research results', path: '/results' },
      ]),
      {
        '@type': 'WebPage',
        url: siteHref('/results'),
        name: 'What the research found',
        isPartOf: { '@id': WEBSITE_ID },
      },
    ],
  }
}

export function contactPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
      {
        '@type': 'ContactPage',
        url: siteHref('/contact'),
        name: 'Contact KooS',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function termsPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Terms of use', path: '/terms' },
      ]),
      {
        '@type': 'WebPage',
        url: siteHref('/terms'),
        name: 'Terms of use',
        isPartOf: { '@id': WEBSITE_ID },
      },
    ],
  }
}
