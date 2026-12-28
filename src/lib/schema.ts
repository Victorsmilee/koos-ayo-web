import type { Guide } from '@/lib/guides'
import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from '@/lib/i18n'
import { getUiDictionary } from '@/lib/locales/ui'
import type { ProductExperience } from '@/lib/products'
import {
  CONTACT_EMAIL,
  GUIDES_HREF,
  PRICING_HREF,
  PRODUCTS_HREF,
  QUIZ_HREF,
  SAFETY_HREF,
  THERAPISTS_HREF,
} from '@/lib/nav'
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
 * Every company name, address, email, and route is derived from its single
 * source of truth so structured data can never drift from visible copy.
 */

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export function siteGraphSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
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
          availableLanguage: [...LOCALES],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: siteHref(localePath(locale, '/')),
        name: SITE_NAME,
        alternateName: SITE_BRAND_FULL,
        description:
          'KooS is a private relationship coach being built for the moment a disagreement starts.',
        inLanguage: locale,
        availableLanguage: [...LOCALES],
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: siteHref(localePath(locale, item.path)),
    })),
  }
}

/**
 * The home page's structured data.
 *
 * `name` and `description` come from the same dictionary entry as the
 * `<title>` and the meta description, because Google reads both and compares
 * them. They used to be two hardcoded English sentences, and on 15 Dec 2026
 * the visible title changed while they did not: the page said one thing to a
 * reader and another to a crawler, in all six languages at once.
 */
export function homePageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  const homeMeta = getUiDictionary(locale).meta.home
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${siteHref(localePath(locale, '/'))}#webpage`,
        url: siteHref(localePath(locale, '/')),
        name: homeMeta.title,
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: siteHref(PHOTOS.heroCouple.src),
        },
        description: homeMeta.description,
      },
      {
        '@type': 'WebApplication',
        name: `${SITE_NAME} Pattern Reflection`,
        url: siteHref(localePath(locale, QUIZ_HREF)),
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any',
        inLanguage: [...LOCALES],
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
            name: 'Does my partner need an account?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Everything is designed for one person working on their own side of the relationship. There is no partner dashboard, no shared feed, and no invitation required.',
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
            name: 'Is my data private?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. The site runs in Frankfurt and the database is hosted in the European Union. The pattern check stores answers without your name or email address, runs zero advertising pixels, and never trains public AI models.',
            },
          },
          {
            '@type': 'Question',
            name: 'Would KooS remember previous conversations?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Only what you choose to keep. A planned Relationship Playbook is designed to save only the patterns and approaches you confirm, rather than silently building a hidden profile.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I correct or delete information?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. You would be able to read, edit, export, or erase what is saved in your account at any time, and you can stop using the quiz or request deletion whenever you choose.',
            },
          },
        ],
      },
    ],
  }
}

export function howItWorksSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'How it works', path: '/how-it-works' },
        ],
        locale,
      ),
      {
        '@type': 'HowTo',
        name: 'How the planned KooS five-step flow would work',
        inLanguage: locale,
        description:
          'A five-step reflection flow being built to spot your pattern, pause before reacting, pressure-test your view, choose a response, and learn what worked.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Spot your pattern',
            text: 'Take the free two-minute Your Pattern reflection check with no account required.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Pause and separate fact from story',
            text: 'Use the planned Reaction Interrupt or Speak with Soul voice reflection to capture what happened, what you feel, and what you are tempted to do.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Pressure-test your view',
            text: 'Explore the planned Two Truths and opt-in Challenge Me modes to hold both perspectives before reacting.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Choose your next move',
            text: 'Choose among six response pathways and optionally preview tone with the planned Before You Send check. You act in real life, never the app.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Learn what actually worked',
            text: 'Report real-world outcomes later with one tap through planned Outcome Feedback to build your private, editable Relationship Playbook.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Does my partner need an account for this to work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Every step is designed for one person working privately on their own reactions. There is no partner dashboard and no invitation required.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is KooS therapy or a replacement for a counsellor?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. KooS is not therapy or medical care. When a situation calls for licensed human support, we aim to say so clearly and point toward qualified help.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is my data private, and can I edit or delete it?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Your reflections would remain private to you, never sold or used to train public AI models, and editable or erasable whenever you choose.',
            },
          },
        ],
      },
    ],
  }
}

export function quizPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Your pattern', path: QUIZ_HREF },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, QUIZ_HREF)),
        name: 'Your pattern: relationship disagreement reflection quiz',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'A few questions about what happens when you disagree, taking about two minutes with no account required.',
        mainEntity: {
          '@type': 'Quiz',
          name: 'Discover your disagreement pattern',
          about: 'Communication and conflict patterns in relationships',
          typicalAgeRange: '18-',
          isAccessibleForFree: true,
        },
      },
    ],
  }
}

export function aboutPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'About KooS', path: '/about' },
        ],
        locale,
      ),
      {
        '@type': 'AboutPage',
        url: siteHref(localePath(locale, '/about')),
        name: 'About KooS',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function ourStorySchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Our story', path: '/our-story' },
        ],
        locale,
      ),
      {
        '@type': 'AboutPage',
        url: siteHref(localePath(locale, '/our-story')),
        name: 'Our story',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function researchPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Research', path: '/research' },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, '/research')),
        name: 'The research behind KooS',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: {
          '@type': 'Dataset',
          name: 'The AYO Relationship Study',
          description:
            'An anonymous research study exploring what happens during difficult moments in relationships and what support would genuinely help. Summary statistics are published only in aggregate after collection closes.',
          creator: { '@id': ORG_ID },
          isAccessibleForFree: true,
          url: siteHref(localePath(locale, '/results')),
        },
      },
    ],
  }
}

export function resultsPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Research', path: '/research' },
          { name: 'Research results', path: '/results' },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, '/results')),
        name: 'What the research found',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
      },
    ],
  }
}

export function safetyPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Safety and support', path: SAFETY_HREF },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, SAFETY_HREF)),
        name: 'Safety and support resources',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'Immediate, free, and confidential international crisis and domestic support helplines without requiring an account.',
      },
    ],
  }
}

export function pricingPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Pricing preview', path: PRICING_HREF },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, PRICING_HREF)),
        name: 'KooS early-access pricing preview',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'Free to test during early access with no payment card required. Preview the planned KooS Free, KooS Plus and KooS Soul plans, monthly or yearly, the founding offer, and the future Certified Therapist Directory.',
      },
    ],
  }
}

export function therapistsPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Certified Therapist Directory', path: THERAPISTS_HREF },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, THERAPISTS_HREF)),
        name: 'Certified Therapist Directory (Coming soon)',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'Coming soon: a vetted directory of licensed relationship therapists by region.',
      },
    ],
  }
}

export function guidesHubSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Guides', path: GUIDES_HREF },
        ],
        locale,
      ),
      {
        '@type': 'CollectionPage',
        url: siteHref(localePath(locale, GUIDES_HREF)),
        name: 'KooS Guides for hard conversations',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'Plain, practical relationship guides on repeating arguments, shutting down, defensiveness, expressing needs calmly, and reconnecting after a disagreement.',
      },
    ],
  }
}

export function guideArticleSchema(
  guide: Guide,
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  const path = `/guides/${guide.slug}`
  const localizedPath = localePath(locale, path)
  const photo = PHOTOS[guide.photoId]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Guides', path: GUIDES_HREF },
          { name: guide.title, path },
        ],
        locale,
      ),
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        url: siteHref(localizedPath),
        datePublished: guide.publishedDate,
        dateModified: guide.publishedDate,
        inLanguage: 'en',
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': siteHref(localizedPath),
        },
        ...(photo?.src
          ? {
              image: {
                '@type': 'ImageObject',
                url: siteHref(photo.src),
              },
            }
          : {}),
      },
    ],
  }
}

export function contactPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ],
        locale,
      ),
      {
        '@type': 'ContactPage',
        url: siteHref(localePath(locale, '/contact')),
        name: 'Contact KooS',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
      },
    ],
  }
}

export function termsPageSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Terms of use', path: '/terms' },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, '/terms')),
        name: 'Terms of use',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
      },
    ],
  }
}

export function productsHubSchema(
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Products', path: PRODUCTS_HREF },
        ],
        locale,
      ),
      {
        '@type': 'CollectionPage',
        url: siteHref(localePath(locale, PRODUCTS_HREF)),
        name: 'Planned KooS experiences for hard relationship moments',
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        description:
          'Overview of the seven planned KooS experiences: Reaction Interrupt, Before You Send, Two Truths, Challenge Me, Speak with Soul, Outcome Feedback, and Relationship Playbook.',
      },
    ],
  }
}

export function productDetailSchema(
  product: ProductExperience,
  locale: Locale = DEFAULT_LOCALE,
): Record<string, unknown> {
  const path = `${PRODUCTS_HREF}/${product.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Products', path: PRODUCTS_HREF },
          { name: product.name, path },
        ],
        locale,
      ),
      {
        '@type': 'WebPage',
        url: siteHref(localePath(locale, path)),
        name: `${product.name} | Planned KooS experience`,
        description: product.description,
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
      },
    ],
  }
}
