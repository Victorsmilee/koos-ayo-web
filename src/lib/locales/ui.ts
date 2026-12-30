import { DEFAULT_LOCALE, maybePseudo, type Locale } from '@/lib/i18n'
import { OPERATOR_NAME } from '@/lib/operator'

/**
 * Shared UI, navigation, footer, language switcher, browser-suggestion banner,
 * Tier 1 coaching disclosure, and route metadata across all six languages.
 *
 * Brand and voice rules enforced across every locale:
 * - Product name is always `KooS` (never all-caps).
 * - Zero em dashes, zero exclamation marks, zero clinical diagnoses.
 * - Languages are identified by native names, never country flags.
 */

export interface PageMetaEntry {
  title: string
  description: string
}

export interface UiDictionary {
  skipToContent: string
  nav: {
    home: string
    products: string
    howItWorks: string
    guides: string
    about: string
    more: string
    aboutKoos: string
    ourStory: string
    contact: string
    research: string
    researchResults: string
    pricing: string
    therapists: string
    safety: string
    yourPattern: string
    privacy: string
    terms: string
    seeAllProducts: string
    quizCta: string
    signUpOrLogIn: string
    logIn: string
    createAccount: string
    alreadyHaveAccount: string
    openMenu: string
    closeMenu: string
    currentLabel: string
    descriptions: {
      aboutKoos: string
      ourStory: string
      contact: string
      research: string
      researchResults: string
      pricing: string
      therapists: string
      safety: string
    }
  }
  language: {
    selectorLabel: string
    menuHeading: string
    tier1Badge: string
    tier2Badge: string
    suggestionPrompt: string
    suggestionContinue: string
    suggestionKeepCurrent: string
    suggestionChooseOther: string
    dismissSuggestion: string
  }
  tier1Disclosure: {
    eyebrow: string
    title: string
    body: string
    continueCta: string
    stayCta: string
    note: string
  }
  footer: {
    tagline: string
    summary: string
    exploreHeading: string
    moreHeading: string
    contactHeading: string
    safetyLead: string
    safetyLink: string
  }
  meta: Record<
    | 'home'
    | 'products'
    | 'howItWorks'
    | 'guides'
    | 'yourPattern'
    | 'about'
    | 'ourStory'
    | 'research'
    | 'results'
    | 'pricing'
    | 'therapists'
    | 'safety'
    | 'contact'
    | 'terms'
    | 'privacy',
    PageMetaEntry
  >
}

export const UI_DICTIONARIES: Record<Locale, UiDictionary> = {
  en: {
    skipToContent: 'Skip to content',
    nav: {
      home: 'Home',
      products: 'Products',
      howItWorks: 'How it works',
      guides: 'Guides',
      about: 'About',
      more: 'More',
      aboutKoos: 'About KooS',
      ourStory: 'Our story',
      contact: 'Contact',
      research: 'Research',
      researchResults: 'Research results',
      pricing: 'Pricing',
      therapists: 'Therapists',
      safety: 'Safety and support',
      yourPattern: 'Your pattern',
      privacy: 'Privacy',
      terms: 'Terms',
      seeAllProducts: 'See all planned experiences',
      quizCta: 'Discover your pattern',
      signUpOrLogIn: 'Sign up or log in',
      logIn: 'Log in',
      createAccount: 'Create an account',
      alreadyHaveAccount: 'Already have an account?',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      currentLabel: 'Current',
      descriptions: {
        aboutKoos: 'Principles, privacy, and who builds KooS.',
        ourStory: 'Why KooS started and how it is built.',
        contact: 'Direct email and registered EU details.',
        research: 'The anonymous AYO Relationship Study.',
        researchResults: 'Published aggregate study findings.',
        pricing: 'Free during early access, no card required.',
        therapists: 'Coming soon: Certified Therapist Directory.',
        safety: 'Immediate, free international helplines.',
      },
    },
    language: {
      selectorLabel: 'Language',
      menuHeading: 'Choose your language',
      tier1Badge: 'Website & pattern check',
      tier2Badge: 'Full experience',
      suggestionPrompt: 'Would you prefer to use KooS in English?',
      suggestionContinue: 'Continue in English',
      suggestionKeepCurrent: 'Keep current language',
      suggestionChooseOther: 'Choose another language',
      dismissSuggestion: 'Dismiss language suggestion',
    },
    tier1Disclosure: {
      eyebrow: 'Language availability',
      title: 'English is currently available across website, pattern check, and app',
      body: 'You can continue directly to KooS in English with your pattern attached.',
      continueCta: 'Continue in KooS',
      stayCta: 'Stay on this page',
      note: 'You can change your language at any time.',
    },
    footer: {
      tagline: 'Together, with joy.',
      summary:
        'KooS is being built to help you notice the patterns in how you and your partner handle the hard moments, and choose how you respond to them.',
      exploreHeading: 'Explore',
      moreHeading: 'More',
      contactHeading: 'Contact',
      safetyLead:
        'KooS is not a crisis service. If you are in immediate danger, contact local emergency services or visit our',
      safetyLink: 'safety and support page',
    },
    meta: {
      home: {
        title:
          'KooS · Understand Relationship Patterns and Improve Communication',
        description:
          'Understand recurring relationship conflicts, recognise your communication patterns and learn practical ways to handle disagreements. Start with a free two-minute quiz.',
      },
      products: {
        title: 'Planned products and experiences',
        description:
          'Explore the seven planned KooS experiences built for hard relationship moments: Reaction Interrupt, Before You Send, Two Truths, Challenge Me, Speak with Soul, Outcome Feedback, and Relationship Playbook.',
      },
      howItWorks: {
        title: 'How it works',
        description:
          'A five-step reflection flow being built around the moment a disagreement starts: spot your pattern, pause, pressure-test your view, choose your move, and learn what actually worked.',
      },
      guides: {
        title: 'Guides for hard relationship conversations',
        description:
          'Plain, practical relationship guides on repeating arguments, shutting down, defensiveness, expressing needs calmly, and reconnecting after a disagreement.',
      },
      yourPattern: {
        title: 'Your pattern',
        description:
          'A free reflection check about what happens when you disagree, taking about two minutes with no account required.',
      },
      about: {
        title: 'About KooS',
        description:
          'Principles, privacy commitments, clear boundaries, and the Estonian team building KooS.',
      },
      ourStory: {
        title: 'Our story',
        description:
          'Why KooS began, what we noticed about repeating disagreements, and why we are building in the open.',
      },
      research: {
        title: 'The research behind KooS',
        description:
          'The anonymous AYO Relationship Study shaping what KooS builds first.',
      },
      results: {
        title: 'What the research found',
        description:
          'Aggregate findings from the anonymous AYO Relationship Study.',
      },
      pricing: {
        title: 'Early-access pricing preview',
        description:
          'Free to test during early access with no payment card required. Preview the planned KooS Free, KooS Plus and KooS Soul plans, monthly or yearly, and the founding offer.',
      },
      therapists: {
        title: 'Certified Therapist Directory',
        description:
          'Coming soon: a vetted directory of licensed relationship therapists by region for people seeking qualified human support.',
      },
      safety: {
        title: 'Safety and support resources',
        description:
          'Immediate, free, and confidential international crisis and domestic support helplines without requiring an account.',
      },
      contact: {
        title: 'Contact',
        description:
          `Direct email contact and registered company details for ${OPERATOR_NAME} in Estonia.`,
      },
      terms: {
        title: 'Terms of use',
        description:
          'Plain-language terms for using the public KooS website and reflection check.',
      },
      privacy: {
        title: 'Privacy and data notice',
        description:
          'How KooS handles data on this site, what is stored, what is never collected, and your GDPR rights.',
      },
    },
  },

  es: {
    skipToContent: 'Ir al contenido',
    nav: {
      home: 'Inicio',
      products: 'Productos',
      howItWorks: 'Cómo funciona',
      guides: 'Guías',
      about: 'Acerca de',
      more: 'Más',
      aboutKoos: 'Acerca de KooS',
      ourStory: 'Nuestra historia',
      contact: 'Contacto',
      research: 'Investigación',
      researchResults: 'Resultados del estudio',
      pricing: 'Precios',
      therapists: 'Terapeutas',
      safety: 'Seguridad y apoyo',
      yourPattern: 'Tu patrón',
      privacy: 'Privacidad',
      terms: 'Términos',
      seeAllProducts: 'Ver todas las experiencias previstas',
      quizCta: 'Descubre tu patrón',
      signUpOrLogIn: 'Crear cuenta o entrar',
      logIn: 'Iniciar sesión',
      createAccount: 'Crea una cuenta',
      alreadyHaveAccount: '¿Ya tienes una cuenta?',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      currentLabel: 'Actual',
      descriptions: {
        aboutKoos: 'Principios, privacidad y quién construye KooS.',
        ourStory: 'Por qué comenzó KooS y cómo se desarrolla.',
        contact: 'Correo directo y datos legales en la UE.',
        research: 'El estudio anónimo AYO sobre relaciones.',
        researchResults: 'Hallazgos agregados del estudio.',
        pricing: 'Gratis en acceso anticipado, sin tarjeta.',
        therapists: 'Próximamente: directorio de terapeutas.',
        safety: 'Líneas de ayuda gratuitas e internacionales.',
      },
    },
    language: {
      selectorLabel: 'Idioma',
      menuHeading: 'Elige tu idioma',
      tier1Badge: 'Web y test de patrón',
      tier2Badge: 'Experiencia completa',
      suggestionPrompt: '¿Prefieres usar KooS en español?',
      suggestionContinue: 'Continuar en español',
      suggestionKeepCurrent: 'Mantener idioma actual',
      suggestionChooseOther: 'Elegir otro idioma',
      dismissSuggestion: 'Cerrar sugerencia de idioma',
    },
    tier1Disclosure: {
      eyebrow: 'Disponibilidad de idioma',
      title: 'Web, test y primera reflexión en español; coaching según disponibilidad en la app',
      body: 'Esta web pública, tu test de patrón, los resultados y el ejercicio guiado están disponibles en español. Antes de entrar a la app de KooS, ten en cuenta que el coaching interactivo puede continuar en inglés según los idiomas activos en la app.',
      continueCta: 'Continuar a KooS',
      stayCta: 'Quedarme con mis resultados en español',
      note: 'No cambiaremos tu idioma automáticamente. Puedes seguir explorando aquí sin registrarte.',
    },
    footer: {
      tagline: 'Juntos, con alegría.',
      summary:
        'KooS se está construyendo para ayudarte a notar los patrones en cómo tú y tu pareja manejáis los momentos difíciles, y elegir cómo responder.',
      exploreHeading: 'Explorar',
      moreHeading: 'Más',
      contactHeading: 'Contacto',
      safetyLead:
        'KooS no es un servicio de emergencias. Si estás en peligro inmediato, llama a los servicios locales de emergencia o visita nuestra',
      safetyLink: 'página de seguridad y apoyo',
    },
    meta: {
      home: {
        title: 'KooS: entiende tus patrones y cambia cómo respondes',
        description:
          'Comprende tus patrones y cambia cómo respondes en momentos tensos. KooS es un espacio privado de reflexión en desarrollo con un test gratuito de dos minutos sin cuenta.',
      },
      products: {
        title: 'Experiencias previstas de KooS',
        description:
          'Explora las siete experiencias previstas de KooS para conversaciones difíciles: Reaction Interrupt, Before You Send, Two Truths, Challenge Me, Speak with Soul, Outcome Feedback y Relationship Playbook.',
      },
      howItWorks: {
        title: 'Cómo funciona KooS',
        description:
          'Un recorrido de cinco pasos en desarrollo: identifica tu patrón, haz una pausa, contrasta tu mirada, elige tu respuesta y observa qué funcionó.',
      },
      guides: {
        title: 'Guías para conversaciones difíciles',
        description:
          'Guías claras y prácticas sobre discusiones repetitivas, bloqueo emocional, actitud defensiva, expresar necesidades con calma y reconectar después de discutir.',
      },
      yourPattern: {
        title: 'Tu patrón',
        description:
          'Una reflexión gratuita de unos dos minutos sobre lo que ocurre cuando hay un desacuerdo, sin necesidad de crear cuenta.',
      },
      about: {
        title: 'Acerca de KooS',
        description:
          'Principios, privacidad por diseño, límites claros y el equipo en Estonia que construye KooS.',
      },
      ourStory: {
        title: 'Nuestra historia',
        description:
          'Por qué nació KooS, qué observamos sobre los desacuerdos que se repiten y por qué construimos con transparencia.',
      },
      research: {
        title: 'La investigación detrás de KooS',
        description:
          'El estudio anónimo AYO Relationship Study que orienta lo que KooS construye primero.',
      },
      results: {
        title: 'Qué mostró la investigación',
        description:
          'Resultados agregados del estudio anónimo AYO Relationship Study.',
      },
      pricing: {
        title: 'Vista previa de precios de acceso anticipado',
        description:
          'Gratis para probar durante el acceso anticipado sin tarjeta. Consulta los planes previstos de KooS.',
      },
      therapists: {
        title: 'Directorio de terapeutas certificados',
        description:
          'Próximamente: un directorio verificado de terapeutas de pareja con licencia por región.',
      },
      safety: {
        title: 'Seguridad y recursos de apoyo',
        description:
          'Líneas gratuitas y confidenciales de ayuda internacional en caso de peligro, intimidación o coerción, sin registro.',
      },
      contact: {
        title: 'Contacto',
        description:
          `Correo directo y datos legales registrados de ${OPERATOR_NAME} en Estonia.`,
      },
      terms: {
        title: 'Términos de uso',
        description:
          'Condiciones claras para el uso del sitio público de KooS y su reflexión inicial.',
      },
      privacy: {
        title: 'Aviso de privacidad y datos',
        description:
          'Cómo protege KooS tu privacidad, qué se guarda, qué nunca se recopila y tus derechos RGPD.',
      },
    },
  },

  pt: {
    skipToContent: 'Ir para o conteúdo',
    nav: {
      home: 'Início',
      products: 'Produtos',
      howItWorks: 'Como funciona',
      guides: 'Guias',
      about: 'Sobre',
      more: 'Mais',
      aboutKoos: 'Sobre a KooS',
      ourStory: 'Nossa história',
      contact: 'Contacto',
      research: 'Pesquisa',
      researchResults: 'Resultados da pesquisa',
      pricing: 'Preços',
      therapists: 'Terapeutas',
      safety: 'Segurança e apoio',
      yourPattern: 'O teu padrão',
      privacy: 'Privacidade',
      terms: 'Termos',
      seeAllProducts: 'Ver todas as experiências planeadas',
      quizCta: 'Descobre o teu padrão',
      signUpOrLogIn: 'Criar conta ou entrar',
      logIn: 'Entrar',
      createAccount: 'Crie uma conta',
      alreadyHaveAccount: 'Já tens conta?',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      currentLabel: 'Atual',
      descriptions: {
        aboutKoos: 'Princípios, privacidade e quem constrói a KooS.',
        ourStory: 'Porque a KooS começou e como está a ser construída.',
        contact: 'Email direto e dados registados na UE.',
        research: 'O estudo anónimo AYO sobre relações.',
        researchResults: 'Resultados agregados publicados.',
        pricing: 'Gratuito no acesso antecipado, sem cartão.',
        therapists: 'Em breve: diretório de terapeutas certificados.',
        safety: 'Linhas de apoio gratuitas e internacionais.',
      },
    },
    language: {
      selectorLabel: 'Idioma',
      menuHeading: 'Escolhe o teu idioma',
      tier1Badge: 'Site e teste de padrão',
      tier2Badge: 'Experiência completa',
      suggestionPrompt: 'Preferes usar a KooS em português?',
      suggestionContinue: 'Continuar em português',
      suggestionKeepCurrent: 'Manter idioma atual',
      suggestionChooseOther: 'Escolher outro idioma',
      dismissSuggestion: 'Fechar sugestão de idioma',
    },
    tier1Disclosure: {
      eyebrow: 'Disponibilidade de idioma',
      title: 'Site, teste e primeira reflexão em português; acompanhamento conforme disponibilidade na app',
      body: 'Este site público, o teste de padrão, os resultados e o exercício guiado estão disponíveis em português. Ao avançar para a app KooS, o acompanhamento interativo pode continuar em inglês consoante os idiomas ativos na app.',
      continueCta: 'Continuar para a KooS',
      stayCta: 'Ficar nos meus resultados em português',
      note: 'Não mudamos o teu idioma automaticamente. Podes usar os resultados aqui sem criar conta.',
    },
    footer: {
      tagline: 'Juntos, com alegria.',
      summary:
        'A KooS está a ser construída para te ajudar a notar os padrões nos momentos difíceis e escolher como responder com mais calma.',
      exploreHeading: 'Explorar',
      moreHeading: 'Mais',
      contactHeading: 'Contacto',
      safetyLead:
        'A KooS não é um serviço de emergência. Se estiveres em perigo imediato, contacta os serviços locais de emergência ou visita a nossa',
      safetyLink: 'página de segurança e apoio',
    },
    meta: {
      home: {
        title: 'KooS: compreende os teus padrões e muda como respondes',
        description:
          'Compreende os teus padrões e escolhe respostas mais calmas em momentos tensos. A KooS é um espaço privado de reflexão em desenvolvimento com teste gratuito de dois minutos.',
      },
      products: {
        title: 'Experiências planeadas da KooS',
        description:
          'Explora as sete experiências planeadas da KooS para conversas difíceis, antes, durante e depois do conflito.',
      },
      howItWorks: {
        title: 'Como funciona a KooS',
        description:
          'Um percurso de cinco passos planeado para notar o teu padrão, pausar, testar a tua perspetiva, escolher o próximo passo e aprender o que resultou.',
      },
      guides: {
        title: 'Guias para conversas difíceis',
        description:
          'Guias simples e práticos sobre discussões repetitivas, bloqueio, postura defensiva, expressar necessidades com calma e reconectar.',
      },
      yourPattern: {
        title: 'O teu padrão',
        description:
          'Uma reflexão gratuita de cerca de dois minutos sobre o que acontece quando há desacordo, sem precisar de conta.',
      },
      about: {
        title: 'Sobre a KooS',
        description:
          'Princípios, compromissos de privacidade, limites claros e a equipa na Estónia que constrói a KooS.',
      },
      ourStory: {
        title: 'Nossa história',
        description:
          'Porque a KooS nasceu e porque estamos a construir de forma aberta e cuidadosa.',
      },
      research: {
        title: 'A pesquisa por trás da KooS',
        description:
          'O estudo anónimo AYO Relationship Study que orienta as prioridades da KooS.',
      },
      results: {
        title: 'O que a pesquisa mostrou',
        description:
          'Resultados agregados do estudo anónimo AYO Relationship Study.',
      },
      pricing: {
        title: 'Pré-visualização de preços de acesso antecipado',
        description:
          'Gratuito para testar durante o acesso antecipado, sem cartão. Consulta os planos planeados.',
      },
      therapists: {
        title: 'Diretório de terapeutas certificados',
        description:
          'Em breve: diretório verificado de terapeutas de relação licenciados por região.',
      },
      safety: {
        title: 'Segurança e recursos de apoio',
        description:
          'Linhas internacionais gratuitas e confidenciais de apoio imediato sem necessidade de conta.',
      },
      contact: {
        title: 'Contacto',
        description:
          `Email direto e dados empresariais registados da ${OPERATOR_NAME} na Estónia.`,
      },
      terms: {
        title: 'Termos de utilização',
        description:
          'Termos simples para usar o site público da KooS e a reflexão de padrões.',
      },
      privacy: {
        title: 'Aviso de privacidade e dados',
        description:
          'Como a KooS protege os teus dados, o que é guardado, o que nunca é recolhido e os teus direitos RGPD.',
      },
    },
  },

  et: {
    skipToContent: 'Liigu sisu juurde',
    nav: {
      home: 'Avaleht',
      products: 'Tooted',
      howItWorks: 'Kuidas see töötab',
      guides: 'Juhendid',
      about: 'Meist',
      more: 'Rohkem',
      aboutKoos: 'KooSist lähemalt',
      ourStory: 'Meie lugu',
      contact: 'Kontakt',
      research: 'Uuring',
      researchResults: 'Uuringu tulemused',
      pricing: 'Hinnakiri',
      therapists: 'Terapeudid',
      safety: 'Turvalisus ja tugi',
      yourPattern: 'Sinu muster',
      privacy: 'Privaatsus',
      terms: 'Tingimused',
      seeAllProducts: 'Vaata kõiki kavandatud kogemusi',
      quizCta: 'Avasta oma muster',
      signUpOrLogIn: 'Loo konto või logi sisse',
      logIn: 'Logi sisse',
      createAccount: 'Loo konto',
      alreadyHaveAccount: 'Kas sul on juba konto?',
      openMenu: 'Ava menüü',
      closeMenu: 'Sulge menüü',
      currentLabel: 'Aktiivne',
      descriptions: {
        aboutKoos: 'Põhimõtted, privaatsus ja KooSi loojad.',
        ourStory: 'Miks KooS alguse sai ja kuidas see valmib.',
        contact: 'Otsene e-post ja ELi ettevõtte andmed.',
        research: 'Anonüümne AYO suhete uuring.',
        researchResults: 'Uuringu koondtulemused.',
        pricing: 'Varajases ligipääsus tasuta, kaarti pole vaja.',
        therapists: 'Tulekul: sertifitseeritud terapeutide kataloog.',
        safety: 'Tasuta rahvusvahelised abiliinid kohe kättesaadavad.',
      },
    },
    language: {
      selectorLabel: 'Keel',
      menuHeading: 'Vali keel',
      tier1Badge: 'Veeb ja mustritest',
      tier2Badge: 'Täiskogemus',
      suggestionPrompt: 'Kas eelistad kasutada KooSi eesti keeles?',
      suggestionContinue: 'Jätka eesti keeles',
      suggestionKeepCurrent: 'Jää praeguse keele juurde',
      suggestionChooseOther: 'Vali muu keel',
      dismissSuggestion: 'Sulge keele soovitus',
    },
    tier1Disclosure: {
      eyebrow: 'Keele kättesaadavus',
      title: 'Veeb, mustritest ja esimene harjutus on eesti keeles; äpi juhendamise keel sõltub äpi valmidusest',
      body: 'Avalik veebileht, mustritest, tulemused ja juhendatud privaatne harjutus on saadaval eesti keeles. Kui jätkad KooSi äppi, võib vestluspõhine juhendamine toimuda esialgu inglise keeles vastavalt äpis aktiivsetele keeltele.',
      continueCta: 'Jätka KooSi äppi',
      stayCta: 'Jää eestikeelsete tulemuste juurde',
      note: 'Me ei muuda sinu keelt automaatselt. Saad tulemusi ja harjutust kasutada siin ilma kontota.',
    },
    footer: {
      tagline: 'Rõõmuga koos.',
      summary:
        'KooSi ehitatakse selleks, et aidata sul märgata korduvaid mustreid keerulistel hetkedel ja valida rahulikum viis reageerida.',
      exploreHeading: 'Avasta',
      moreHeading: 'Rohkem',
      contactHeading: 'Kontakt',
      safetyLead:
        'KooS ei ole kriisiabiteenus. Kui oled vahetus ohus, helista kohalikule hädaabinumbrile või ava meie',
      safetyLink: 'turvalisuse ja toe leht',
    },
    meta: {
      home: {
        title: 'KooS: mõista oma mustreid ja muuda oma reaktsiooni',
        description:
          'Märka oma suhtlusmustreid ja vali pingelistel hetkedel rahulikum vastus. KooS on arendamisel privaatne refleksiooniruum tasuta kaheminutilise mustritestiga.',
      },
      products: {
        title: 'KooSi kavandatud kogemused',
        description:
          'Tutvu seitsme kavandatud KooSi kogemusega keerulisteks vestlusteks enne, ajal ja pärast erimeelsust.',
      },
      howItWorks: {
        title: 'Kuidas KooS töötab',
        description:
          'Viiesammuline mõtestatud teekond: märka mustrit, tee paus, vaata olukorda teise nurga alt, vali järgmine samm ja õpi tulemustest.',
      },
      guides: {
        title: 'Juhendid keerulisteks vestlusteks',
        description:
          'Selged ja praktilised juhendid korduvatest vaidlustest, endasse sulgumisest, kaitsepositsioonist ja rahulikust taastumisest.',
      },
      yourPattern: {
        title: 'Sinu muster',
        description:
          'Tasuta umbes kaheminutiline refleksioonitest selle kohta, mis juhtub erimeelsuste ajal, ilma kontot loomata.',
      },
      about: {
        title: 'KooSist lähemalt',
        description:
          'Põhimõtted, privaatsus, selged piirid ja Eestis tegutsev meeskond KooSi taga.',
      },
      ourStory: {
        title: 'Meie lugu',
        description:
          'Miks KooS loodi ja miks ehitame seda samm-sammult koos päris uuringuga.',
      },
      research: {
        title: 'Uuring KooSi taga',
        description:
          'Anonüümne AYO suhete uuring, mis kujundab KooSi arengusuunda.',
      },
      results: {
        title: 'Mida uuring näitas',
        description:
          'Anonüümse AYO suhete uuringu avaldatud koondtulemused.',
      },
      pricing: {
        title: 'Varajase ligipääsu hinnakirja eelvaade',
        description:
          'Varajases ligipääsus tasuta testimiseks ilma maksekaardita. Tutvu kavandatud pakettidega.',
      },
      therapists: {
        title: 'Sertifitseeritud terapeutide kataloog',
        description:
          'Tulekul: kontrollitud piirkondlik kataloog litsentseeritud suhteterapeutidest.',
      },
      safety: {
        title: 'Turvalisus ja abiliinid',
        description:
          'Kohesed, tasuta ja konfidentsiaalsed rahvusvahelised kriisi- ja tugiliinid ilma kontota.',
      },
      contact: {
        title: 'Kontakt',
        description:
          `Otsene e-post ja Eestis registreeritud ${OPERATOR_NAME} andmed.`,
      },
      terms: {
        title: 'Kasutustingimused',
        description:
          'Selged kasutustingimused KooSi avaliku veebilehe ja mustritesti jaoks.',
      },
      privacy: {
        title: 'Privaatsus- ja andmeteade',
        description:
          'Kuidas KooS andmeid kaitseb, mida salvestatakse, mida ei koguta kunagi ja sinu GDPR õigused.',
      },
    },
  },

  it: {
    skipToContent: 'Vai al contenuto',
    nav: {
      home: 'Home',
      products: 'Prodotti',
      howItWorks: 'Come funziona',
      guides: 'Guide',
      about: 'Chi siamo',
      more: 'Altro',
      aboutKoos: 'Su KooS',
      ourStory: 'La nostra storia',
      contact: 'Contatti',
      research: 'Ricerca',
      researchResults: 'Risultati dello studio',
      pricing: 'Prezzi',
      therapists: 'Terapeuti',
      safety: 'Sicurezza e supporto',
      yourPattern: 'Il tuo schema',
      privacy: 'Privacy',
      terms: 'Termini',
      seeAllProducts: 'Vedi tutte le esperienze previste',
      quizCta: 'Scopri il tuo schema',
      signUpOrLogIn: 'Registrati o accedi',
      logIn: 'Accedi',
      createAccount: 'Crea un account',
      alreadyHaveAccount: 'Hai già un account?',
      openMenu: 'Apri menu',
      closeMenu: 'Chiudi menu',
      currentLabel: 'Attuale',
      descriptions: {
        aboutKoos: 'Principi, privacy e chi costruisce KooS.',
        ourStory: 'Perché è nato KooS e come viene sviluppato.',
        contact: 'Email diretta e dati aziendali UE.',
        research: 'Lo studio anonimo AYO sulle relazioni.',
        researchResults: 'Risultati aggregati pubblicati.',
        pricing: 'Gratuito in accesso anticipato, senza carta.',
        therapists: 'In arrivo: elenco di terapeuti certificati.',
        safety: 'Linee di aiuto gratuite e internazionali.',
      },
    },
    language: {
      selectorLabel: 'Lingua',
      menuHeading: 'Scegli la tua lingua',
      tier1Badge: 'Sito e test dello schema',
      tier2Badge: 'Esperienza completa',
      suggestionPrompt: 'Preferisci usare KooS in italiano?',
      suggestionContinue: 'Continua in italiano',
      suggestionKeepCurrent: 'Mantieni la lingua attuale',
      suggestionChooseOther: 'Scegli un’altra lingua',
      dismissSuggestion: 'Chiudi suggerimento lingua',
    },
    tier1Disclosure: {
      eyebrow: 'Disponibilità della lingua',
      title: 'Sito, test e prima riflessione in italiano; coaching in app secondo disponibilità',
      body: 'Questo sito pubblico, il test sullo schema relazionale, i risultati e il primo esercizio guidato sono disponibili in italiano. Se prosegui verso l’app KooS, il coaching interattivo potrebbe svolgersi in inglese in base alle lingue attive nell’app.',
      continueCta: 'Continua su KooS',
      stayCta: 'Resta sui miei risultati in italiano',
      note: 'Non cambieremo mai la lingua senza il tuo consenso. Puoi usare questa pagina senza account.',
    },
    footer: {
      tagline: 'Insieme, con gioia.',
      summary:
        'KooS è in sviluppo per aiutarti a riconoscere gli schemi nei momenti difficili e scegliere una risposta più lucida.',
      exploreHeading: 'Esplora',
      moreHeading: 'Altro',
      contactHeading: 'Contatti',
      safetyLead:
        'KooS non è un servizio di emergenza. Se sei in pericolo immediato, contatta i servizi di emergenza locali o visita la nostra',
      safetyLink: 'pagina di sicurezza e supporto',
    },
    meta: {
      home: {
        title: 'KooS: riconosci i tuoi schemi e cambia come rispondi',
        description:
          'Riconosci i tuoi schemi comunicativi e cambia come rispondi nei momenti tesi. KooS è uno spazio privato di riflessione in sviluppo con un test gratuito di due minuti.',
      },
      products: {
        title: 'Esperienze previste di KooS',
        description:
          'Esplora le sette esperienze previste di KooS per affrontare conversazioni difficili con più calma.',
      },
      howItWorks: {
        title: 'Come funziona KooS',
        description:
          'Un percorso in cinque passi pensato per riconoscere lo schema, fare una pausa, verificare la prospettiva, scegliere il passo successivo e imparare cosa funziona.',
      },
      guides: {
        title: 'Guide per conversazioni difficili',
        description:
          'Guide pratiche e chiare su discussioni ripetitive, chiusura emotiva, difensiva, bisogni espressi con calma e riconnessione.',
      },
      yourPattern: {
        title: 'Il tuo schema',
        description:
          'Una riflessione gratuita di circa due minuti su ciò che accade durante un disaccordo, senza bisogno di account.',
      },
      about: {
        title: 'Su KooS',
        description:
          'Principi, tutela della privacy, confini chiari e il team in Estonia dietro KooS.',
      },
      ourStory: {
        title: 'La nostra storia',
        description:
          'Perché è nato KooS e come lo stiamo costruendo in modo trasparente.',
      },
      research: {
        title: 'La ricerca dietro KooS',
        description:
          'Lo studio anonimo AYO Relationship Study che guida ciò che costruiamo.',
      },
      results: {
        title: 'Cosa ha mostrato la ricerca',
        description:
          'Risultati aggregati dallo studio anonimo AYO Relationship Study.',
      },
      pricing: {
        title: 'Anteprima prezzi accesso anticipato',
        description:
          'Gratuito da provare in accesso anticipato senza carta. Scopri i piani previsti.',
      },
      therapists: {
        title: 'Elenco terapeuti certificati',
        description:
          'In arrivo: elenco verificato di terapeuti relazionali abilitati per area geografica.',
      },
      safety: {
        title: 'Sicurezza e risorse di supporto',
        description:
          'Linee di aiuto internazionali gratuite e riservate senza registrazione.',
      },
      contact: {
        title: 'Contatti',
        description:
          `Contatto email diretto e dati registrati di ${OPERATOR_NAME} in Estonia.`,
      },
      terms: {
        title: 'Termini di utilizzo',
        description:
          'Termini chiari per l’utilizzo del sito pubblico KooS e della riflessione.',
      },
      privacy: {
        title: 'Informativa privacy e dati',
        description:
          'Come KooS protegge i dati su questo sito, cosa viene salvato, cosa non raccogliamo mai e i tuoi diritti GDPR.',
      },
    },
  },

  yo: {
    skipToContent: 'Lọ sí akoonu',
    nav: {
      home: 'Ilé',
      products: 'Àwọn Ọjà',
      howItWorks: 'Bí ó ṣe ń ṣiṣẹ́',
      guides: 'Àwọn Ìtọ́sọ́nà',
      about: 'Nípa wa',
      more: 'Síwájú',
      aboutKoos: 'Nípa KooS',
      ourStory: 'Ìtàn wa',
      contact: 'Kàn sí wa',
      research: 'Ìwádìí',
      researchResults: 'Èsì ìwádìí',
      pricing: 'Ìdíyelé',
      therapists: 'Àwọn olùbánidámọ̀ràn',
      safety: 'Ààbò àti ìrànlọ́wọ́',
      yourPattern: 'Ìṣesí rẹ',
      privacy: 'Àṣírí àti ìpamọ́',
      terms: 'Àwọn òfin ìlò',
      seeAllProducts: 'Wo gbogbo àwọn irinṣẹ́ tí a ń kọ́',
      quizCta: 'Mọ ìṣesí rẹ',
      signUpOrLogIn: 'Forúkọsílẹ̀ tàbí wọlé',
      logIn: 'Wọlé',
      createAccount: 'Ṣẹ̀dá àkọọ́lẹ̀',
      alreadyHaveAccount: 'Ṣé o ti ní àkọọ́lẹ̀ tẹ́lẹ̀?',
      openMenu: 'Ṣí àkójọpọ̀',
      closeMenu: 'Pa àkójọpọ̀ dé',
      currentLabel: 'Lọ́wọ́lọ́wọ́',
      descriptions: {
        aboutKoos: 'Àwọn ìlànà, ìpamọ́ àti ẹgbẹ́ tí ń kọ́ KooS.',
        ourStory: 'Ìdí tí KooS fi bẹ̀rẹ̀ àti bí a ṣe ń kọ́ ọ.',
        contact: 'Ímeèlì tààrà àti àlàyé ilé-iṣẹ́ ní EU.',
        research: 'Ìwádìí àìfọrúkọsílẹ̀ AYO nípa ìbáṣepọ̀.',
        researchResults: 'Àkójọ èsì ìwádìí tí a tẹ̀ jáde.',
        pricing: 'Ọ̀fẹ́ ní àsìkò ìdánwò àkọ́kọ́, kò nílò káàdì.',
        therapists: 'Ń bọ̀: àtòjọ àwọn olùbánidámọ̀ràn tí a fọwọ́sí.',
        safety: 'Àwọn nọ́mbà ìrànlọ́wọ́ ọ̀fẹ́ káríayé lẹ́sẹ̀kẹsẹ̀.',
      },
    },
    language: {
      selectorLabel: 'Èdè',
      menuHeading: 'Yan èdè rẹ',
      tier1Badge: 'Ojú-ewé àti ìdánwò ìṣesí',
      tier2Badge: 'Ìrírí kíkún',
      suggestionPrompt: 'Ṣé o fẹ́ lo KooS ní èdè Yorùbá?',
      suggestionContinue: 'Tẹ̀síwájú ní Yorùbá',
      suggestionKeepCurrent: 'Dúró sí èdè yìí',
      suggestionChooseOther: 'Yan èdè mìíràn',
      dismissSuggestion: 'Pa àbá èdè rẹ́',
    },
    tier1Disclosure: {
      eyebrow: 'Ìwàlẹ̀ èdè',
      title: 'Ojú-ewé, ìdánwò ìṣesí àti ìṣàròyé àkọ́kọ́ wà ní Yorùbá; ìtọ́sọ́nà nínú ààpù dá lórí èdè tó wà níbẹ̀',
      body: 'Ojú-ewé gbogboogbò yìí, ìdánwò ìṣesí rẹ, èsì rẹ àti ìṣàròyé àkọ́kọ́ wà ní èdè Yorùbá. Tí o bá tẹ̀síwájú sínú ààpù KooS, ìtọ́sọ́nà ìbánisọ̀rọ̀ lè wà ní èdè Gẹ̀ẹ́sì gẹ́gẹ́ bí èdè tó ti ṣí nínú ààpù.',
      continueCta: 'Tẹ̀síwájú sínú KooS',
      stayCta: 'Dúró pẹ̀lú èsì mi ní Yorùbá',
      note: 'A kò ní yí èdè rẹ padà láìgba àṣẹ rẹ. O lè lo èsì àti ìṣàròyé níbí láìforúkọsílẹ̀.',
    },
    footer: {
      tagline: 'Papọ̀, pẹ̀lú ayọ̀.',
      summary:
        'A ń kọ́ KooS láti ràn ọ́ lọ́wọ́ láti ṣàkíyèsí ìṣesí rẹ ní àsìkò ìjà tàbí àìgbọ́ra-ẹni-yé, kí o sì yan ìdáhùn tó ní sùúrù àti òye.',
      exploreHeading: 'Ṣàwárí',
      moreHeading: 'Síwájú',
      contactHeading: 'Kàn sí wa',
      safetyLead:
        'KooS kì í ṣe iṣẹ́ pàjáwìrì. Tí o bá wà nínú ewu lẹ́sẹ̀kẹsẹ̀, pe iṣẹ́ pàjáwìrì ìlú rẹ tàbí ṣàbẹ̀wò sí',
      safetyLink: 'ojú-ewé ààbò àti ìrànlọ́wọ́ wa',
    },
    meta: {
      home: {
        title: 'KooS: mọ ìṣesí rẹ kí o sì yí bí o ṣe ń dáhùn padà',
        description:
          'Mọ ìṣesí rẹ ní àsìkò ìṣòro kí o sì yan ìdáhùn tó dára jù. KooS jẹ́ ibi ìṣàròyé àdáni tí a ń kọ́ pẹ̀lú ìdánwò ìṣẹ́jú méjì ọ̀fẹ́ láìnílò àkọọ́lẹ̀.',
      },
      products: {
        title: 'Àwọn ìrírí KooS tí a ń kọ́',
        description:
          'Wo àwọn irinṣẹ́ méje tí a ń kọ́ fún àwọn àsìkò ìbánisọ̀rọ̀ tó le koko ṣáájú, ní àárín, àti lẹ́yìn àìgbọ́ra-ẹni-yé.',
      },
      howItWorks: {
        title: 'Bí KooS ṣe ń ṣiṣẹ́',
        description:
          'Ìgbésẹ̀ márùn-ún tí a ń kọ́: mọ ìṣesí rẹ, dáwọ́ dúró díẹ̀, wo ojú mìíràn, yan ìgbésẹ̀ tó kàn, kí o sì kọ́ ohun tó ṣiṣẹ́.',
      },
      guides: {
        title: 'Àwọn ìtọ́sọ́nà fún ìbánisọ̀rọ̀ tó le',
        description:
          'Àwọn ìtọ́sọ́nà tó ṣe kedere lórí ìjà tó ń tún ara rẹ̀ ṣe, ìdákẹ́jẹ́ẹ́, ìdáàbòbo ara, sísọ àìní pẹ̀lú ìtùnú àti ìtúnṣe ìbáṣepọ̀.',
      },
      yourPattern: {
        title: 'Ìṣesí rẹ',
        description:
          'Ìdánwò ìṣàròyé ọ̀fẹ́ ti ìṣẹ́jú méjì nípa ohun tó máa ń ṣẹlẹ̀ nígbà àìgbọ́ra-ẹni-yé, láìnílò àkọọ́lẹ̀.',
      },
      about: {
        title: 'Nípa KooS',
        description:
          'Àwọn ìlànà, ìpamọ́ àṣírí, ààlà tó ṣe kedere àti ẹgbẹ́ ní Estonia tó ń kọ́ KooS.',
      },
      ourStory: {
        title: 'Ìtàn wa',
        description:
          'Ìdí tí KooS fi bẹ̀rẹ̀ àti ìdí tí a fi ń kọ́ ọ ní gbangba pẹ̀lú ìwádìí gidi.',
      },
      research: {
        title: 'Ìwádìí lẹ́yìn KooS',
        description:
          'Ìwádìí àìfọrúkọsílẹ̀ AYO Relationship Study tí ń darí ohun tí KooS ń kọ́.',
      },
      results: {
        title: 'Ohun tí ìwádìí fi hàn',
        description:
          'Àkójọ èsì láti inú ìwádìí àìfọrúkọsílẹ̀ AYO Relationship Study.',
      },
      pricing: {
        title: 'Àwòkọ́ṣe ìdíyelé ìdánwò àkọ́kọ́',
        description:
          'Ọ̀fẹ́ láti dán wò ní àsìkò ìdánwò àkọ́kọ́ láìnílò káàdì ìsanwó.',
      },
      therapists: {
        title: 'Àtòjọ àwọn olùbánidámọ̀ràn tí a fọwọ́sí',
        description:
          'Ń bọ̀: àtòjọ àwọn olùbánidámọ̀ràn ìbáṣepọ̀ tí a ṣàyẹ̀wò ní agbègbè rẹ.',
      },
      safety: {
        title: 'Ààbò àti àwọn orísun ìrànlọ́wọ́',
        description:
          'Àwọn nọ́mbà ìrànlọ́wọ́ ọ̀fẹ́ àti àṣírí káríayé lẹ́sẹ̀kẹsẹ̀ láìnílò àkọọ́lẹ̀.',
      },
      contact: {
        title: 'Kàn sí wa',
        description:
          `Ímeèlì tààrà àti àlàyé ìforúkọsílẹ̀ ${OPERATOR_NAME} ní Estonia.`,
      },
      terms: {
        title: 'Àwọn òfin ìlò',
        description:
          'Àwọn òfin tó ṣe kedere fún lílo ojú-ewé gbogboogbò KooS àti ìdánwò ìṣesí.',
      },
      privacy: {
        title: 'Ìfitónilétí àṣírí àti dátà',
        description:
          'Bí KooS ṣe ń dáàbò bo dátà rẹ, ohun tí a tọ́jú, ohun tí a kì í gbà rárá àti ẹ̀tọ́ GDPR rẹ.',
      },
    },
  },
}

/**
 * Returns the UI dictionary for a locale with automatic English fallback and
 * optional +35% pseudo-localisation expansion on primary chrome labels.
 */
export function getUiDictionary(locale: Locale, pseudo = false): UiDictionary {
  const base = UI_DICTIONARIES[locale] ?? UI_DICTIONARIES[DEFAULT_LOCALE]
  if (!pseudo) return base

  const p = (s: string) => maybePseudo(s, true)
  return {
    ...base,
    nav: {
      ...base.nav,
      home: p(base.nav.home),
      products: p(base.nav.products),
      howItWorks: p(base.nav.howItWorks),
      guides: p(base.nav.guides),
      about: p(base.nav.about),
      more: p(base.nav.more),
      quizCta: p(base.nav.quizCta),
      signUpOrLogIn: p(base.nav.signUpOrLogIn),
    },
    language: {
      ...base.language,
      selectorLabel: p(base.language.selectorLabel),
      suggestionPrompt: p(base.language.suggestionPrompt),
      suggestionContinue: p(base.language.suggestionContinue),
      suggestionKeepCurrent: p(base.language.suggestionKeepCurrent),
    },
    tier1Disclosure: {
      ...base.tier1Disclosure,
      title: p(base.tier1Disclosure.title),
      body: p(base.tier1Disclosure.body),
      continueCta: p(base.tier1Disclosure.continueCta),
      stayCta: p(base.tier1Disclosure.stayCta),
    },
  }
}
