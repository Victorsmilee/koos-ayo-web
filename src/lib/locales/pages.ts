import { maybePseudo, type Locale } from '../i18n'
import { OPERATOR_NAME } from '../operator'

export type SafetyCountryOption = {
  code: string
  label: string
  emergency: string
  helplineName: string
  helplineNumber: string
  helplineNote: string
}

export type LocalizedProductSummary = {
  stage: string
  shortDescription: string
  headline: string
  intro: string
  whenYouWouldUseIt: string
}

export type PagesDictionary = {
  common: {
    plannedBadge: string
    takePatternCheck: string
    openApp: string
    readMore: string
    backToProducts: string
    backToGuides: string
    languageNoteEnglishOriginal: string
  }
  productsHub: {
    eyebrow: string
    heading: string
    intro: string
    stageHeadings: {
      before: string
      perspective: string
      after: string
    }
    exploreFeature: string
    notSureHeading: string
    notSureBody: string
    products: Record<string, LocalizedProductSummary>
    detailLabels: {
      whenToUse: string
      howItHelps: string
      exampleMoment: string
      situation: string
      usualReaction: string
      steadierMove: string
      boundaries: string
      relatedHeading: string
      nextStepHeading: string
      nextStepBody: string
    }
  }
  howItWorks: {
    eyebrow: string
    heading: string
    intro: string
    exploreProductsCta: string
  }
  safety: {
    eyebrow: string
    heading: string
    intro: string
    selectorEyebrow: string
    selectorHeading: string
    selectorIntro: string
    selectorLabel: string
    emergencyLabel: string
    helplineLabel: string
    globalDirectoryNote: string
    notForAbuseHeading: string
    notForAbuseBody: string
    countries: readonly SafetyCountryOption[]
  }
  pricing: {
    eyebrow: string
    heading: string
    intro: string
    freeTitle: string
    paidTitle: string
  }
  therapists: {
    eyebrow: string
    heading: string
    intro: string
  }
  guides: {
    eyebrow: string
    heading: string
    intro: string
    englishArticleNote: string
  }
  about: {
    eyebrow: string
    heading: string
    intro: string
  }
  ourStory: {
    eyebrow: string
    heading: string
    intro: string
  }
  research: {
    eyebrow: string
    heading: string
    intro: string
    surveyLanguageNote: string
  }
  results: {
    eyebrow: string
    heading: string
    intro: string
  }
  contact: {
    eyebrow: string
    heading: string
    intro: string
  }
  legal: {
    privacyEyebrow: string
    privacyHeading: string
    termsEyebrow: string
    termsHeading: string
    legalEnglishNotice: string
  }
}

const SHARED_COUNTRIES: readonly SafetyCountryOption[] = [
  {
    code: 'global',
    label: 'International directory (Find A Helpline)',
    emergency: 'Local emergency number (112, 911, 999)',
    helplineName: 'Find A Helpline (free, confidential worldwide directory)',
    helplineNumber: 'findahelpline.com',
    helplineNote: 'Choose your country and preferred language directly.',
  },
  {
    code: 'ee',
    label: 'Estonia (Eesti)',
    emergency: '112',
    helplineName: 'Ohvriabi kriisitelefon (Victim Support Crisis Line)',
    helplineNumber: '116 006',
    helplineNote: 'Free, 24/7 in Estonian, Russian, and English.',
  },
  {
    code: 'es',
    label: 'Spain (España)',
    emergency: '112',
    helplineName: 'Teléfono contra la violencia de género',
    helplineNumber: '016',
    helplineNote: 'Free, 24/7, leaves no record on the phone bill.',
  },
  {
    code: 'pt',
    label: 'Portugal',
    emergency: '112',
    helplineName: 'APAV Linha de Apoio à Vítima',
    helplineNumber: '116 006',
    helplineNote: 'Free and confidential victim support line.',
  },
  {
    code: 'br',
    label: 'Brazil (Brasil)',
    emergency: '190',
    helplineName: 'Central de Atendimento à Mulher',
    helplineNumber: '180',
    helplineNote: 'Free, 24/7 across Brazil.',
  },
  {
    code: 'it',
    label: 'Italy (Italia)',
    emergency: '112',
    helplineName: 'Numero Antiviolenza e Stalking',
    helplineNumber: '1522',
    helplineNote: 'Free, 24/7 in Italian and several other languages.',
  },
  {
    code: 'ng',
    label: 'Nigeria',
    emergency: '112',
    helplineName: 'DSVA Lagos / National Domestic Violence Support',
    helplineNumber: '08000 333 333',
    helplineNote: 'Toll-free support line; 112 works nationwide for emergencies.',
  },
  {
    code: 'uk',
    label: 'United Kingdom',
    emergency: '999',
    helplineName: 'National Domestic Abuse Helpline (Refuge)',
    helplineNumber: '0808 2000 247',
    helplineNote: 'Free, 24/7 confidential helpline.',
  },
  {
    code: 'us',
    label: 'United States',
    emergency: '911',
    helplineName: 'National Domestic Violence Hotline',
    helplineNumber: '1-800-799-7233',
    helplineNote: 'Free, 24/7. Text START to 88788.',
  },
]

const EN_PAGES: PagesDictionary = {
  common: {
    plannedBadge: 'Planned KooS experience',
    takePatternCheck: 'Discover your pattern',
    openApp: 'Continue to KooS',
    readMore: 'Read more',
    backToProducts: 'All products',
    backToGuides: 'All guides',
    languageNoteEnglishOriginal:
      'Detailed long-form sections below remain in English while translated editions are reviewed with native speakers.',
  },
  productsHub: {
    eyebrow: 'KooS products',
    heading: 'Seven calm tools for the moments that actually happen',
    intro:
      'Every part of KooS is designed for one person working privately on their own side of a disagreement, before, during, or after tension rises.',
    stageHeadings: {
      before: 'Before and during a tense moment',
      perspective: 'Perspective and choice',
      after: 'Afterwards and over time',
    },
    exploreFeature: 'Explore experience',
    notSureHeading: 'Not sure where to start?',
    notSureBody:
      'Take the two-minute pattern check to see your primary conflict pattern, try one private reflection, and find the starting point that fits best.',
    products: {
      'reaction-interrupt': {
        stage: 'Before and during',
        shortDescription: 'Pause in the ten seconds before heated words take over.',
        headline: 'Catch the ten seconds before you say something you cannot take back',
        intro:
          'Most arguments do not turn painful because of the original topic. They turn painful in the brief gap between feeling stung and answering at full speed. Reaction Interrupt is planned to sit right inside that gap.',
        whenYouWouldUseIt:
          'Late in the evening or mid-disagreement when your pulse rises, defensiveness kicks in, and the urge to snap back or walk out feels automatic.',
      },
      'before-you-send': {
        stage: 'Perspective and choice',
        shortDescription: 'Preview how a tense draft message might land before pressing send.',
        headline: 'Look at the message before it stays on their screen all evening',
        intro:
          'Written words strip away warmth, expression, and tone, and they stay sitting on a screen long after the mood passes. Before You Send is planned as a calm checkpoint whenever a difficult conversation spills into text.',
        whenYouWouldUseIt:
          'While apart during a busy day when a short reply lands badly and you have drafted a sharp paragraph you are tempted to fire off immediately.',
      },
      'two-truths': {
        stage: 'Perspective and choice',
        shortDescription: 'Hold your side and their possible side at the same time.',
        headline: 'Hold both perspectives without erasing your own experience',
        intro:
          'Many stalemates happen when two reasonable people describe opposite halves of the same moment. Two Truths is planned to put both perspectives on the table calmly so neither person has to lose for the conversation to move.',
        whenYouWouldUseIt:
          'After an argument goes quiet, lingers for days, or leaves you convinced your view is the only fair reading of what happened.',
      },
      'challenge-me': {
        stage: 'Perspective and choice',
        shortDescription: 'Opt-in respectful pushback when you want your assumptions tested.',
        headline: 'Honest, opt-in pushback instead of automatic agreement',
        intro:
          'Generic chat tools tend to agree with whichever side types first, which feels comforting for five minutes and makes the real conversation harder afterwards. Challenge Me is planned as an explicit opt-in mode when you want steady honesty.',
        whenYouWouldUseIt:
          'When you suspect you might be reacting to an old story, reading bad intent into a neutral moment, or building a case instead of seeking clarity.',
      },
      'speak-with-soul': {
        stage: 'Before and during',
        shortDescription: 'Planned voice reflection for moments when typing feels too slow.',
        headline: 'Talk it out privately when typing is the last thing you want to do',
        intro:
          'When you are tired, upset, or pacing after a tense conversation, staring at a keyboard can add friction instead of relief. Speak with Soul is planned as a calm voice-first option to let you think out loud privately.',
        whenYouWouldUseIt:
          'On a walk after a difficult evening or in a quiet room when you want to untangle swirling thoughts out loud before deciding what to say next.',
      },
      'outcome-feedback': {
        stage: 'Afterwards',
        shortDescription: 'A one-tap check-in later to notice what actually worked in real life.',
        headline: 'Come back a day later to see what actually helped',
        intro:
          'Most relationship tools disappear the moment you close the screen, so nobody ever finds out whether an approach truly helped. Outcome Feedback is planned as a quiet one-tap follow-up once the real conversation has happened.',
        whenYouWouldUseIt:
          'The morning after a hard conversation, when the dust has settled and you can tell honestly whether pausing or wording things differently shifted the dynamic.',
      },
      'relationship-playbook': {
        stage: 'Afterwards',
        shortDescription: 'Your private, editable record of recurring loops and what helps.',
        headline: 'A private playbook built only from what you choose to keep',
        intro:
          'A repeating argument is much easier to interrupt once you can recognise its opening lines. Relationship Playbook is planned as your editable personal reference of what triggers tension and what actually steadied things last time.',
        whenYouWouldUseIt:
          'Whenever the same disagreement starts resurfacing in new clothes and you want a quiet reminder of what helped break the cycle before.',
      },
    },
    detailLabels: {
      whenToUse: 'When you would reach for it',
      howItHelps: 'How it is designed to help',
      exampleMoment: 'A concrete everyday moment',
      situation: 'The moment',
      usualReaction: 'The usual automatic reply',
      steadierMove: 'A steadier move',
      boundaries: 'Privacy and boundaries',
      relatedHeading: 'Other KooS experiences',
      nextStepHeading: 'See where this fits your own pattern',
      nextStepBody:
        'Take the two-minute pattern check first, or head straight into KooS when you are ready.',
    },
  },
  howItWorks: {
    eyebrow: 'How it works',
    heading: 'Designed for the ten seconds that usually decide the whole evening',
    intro:
      'KooS works privately for one person at a time. No partner invite, no shared dashboard, and no clinical labels.',
    exploreProductsCta: 'Explore all seven products',
  },
  safety: {
    eyebrow: 'Safety and support',
    heading: 'When communication advice is not the right answer',
    intro:
      'KooS is designed for everyday relationship friction between consenting adults. It is never meant for abuse, coercion, threats, or fear of disagreeing. Your physical and emotional safety always come first.',
    selectorEyebrow: 'Support by country',
    selectorHeading: 'Find confidential help where you actually live',
    selectorIntro:
      'Language does not tell us which country you are in. Choose your country or use the global directory below to reach free, confidential support.',
    selectorLabel: 'Select your country or region',
    emergencyLabel: 'Emergency',
    helplineLabel: 'Confidential support line',
    globalDirectoryNote:
      'If your country is not listed here, Find A Helpline connects you to free local services worldwide in over 100 countries.',
    notForAbuseHeading: 'Why KooS steps back in unsafe dynamics',
    notForAbuseBody:
      'Softening your words or trying harder to de-escalate does not fix intimidation or coercive control. If you feel afraid to disagree, please reach out to trained local support instead of trying to manage the situation alone.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Free to test during early access, no card required',
    intro:
      'The pattern check and guided reflection on this website are always free with no account required.',
    freeTitle: 'Free',
    paidTitle: 'Paid plans',
  },
  therapists: {
    eyebrow: 'For therapists',
    heading: 'Built to sit alongside therapy, never replace it',
    intro:
      'KooS is a calm, non-clinical everyday reflection space for the hours between sessions, with strict boundaries around what it does and does not do.',
  },
  guides: {
    eyebrow: 'Guides',
    heading: 'Plain-language reading for hard conversations',
    intro:
      'Short, grounded pieces on recurring arguments, tone over text, going quiet, and knowing when safety matters more than communication.',
    englishArticleNote:
      'This long-form guide is currently published in English while native editorial translations are prepared.',
  },
  about: {
    eyebrow: 'About KooS',
    heading: 'Calm, private support for real relationships',
    intro:
      `Built by ${OPERATOR_NAME} in Estonia for ordinary people who want steadier conversations without therapy jargon or surveillance.`,
  },
  ourStory: {
    eyebrow: 'Our story',
    heading: 'Why we are building KooS',
    intro:
      'Most relationship trouble is not about a lack of love. It is about what happens in the heat of ten seconds when both people feel unheard.',
  },
  research: {
    eyebrow: 'Research',
    heading: 'Grounded in real patterns, measured honestly',
    intro:
      'We publish what we are testing, what we do not know yet, and how we protect respondent privacy.',
    surveyLanguageNote:
      'Note: the anonymous research study at /whatdoyouthink is currently conducted in English to preserve exact question comparability across responses.',
  },
  results: {
    eyebrow: 'What people report',
    heading: 'What the research found',
    intro:
      'We share what we are measuring and what we will only publish once real evidence exists.',
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Talk to the people building KooS',
    intro:
      'Questions about privacy, partnerships, therapists, or language translations are always welcome.',
  },
  legal: {
    privacyEyebrow: 'Privacy policy',
    privacyHeading: 'Your privacy, stated plainly',
    termsEyebrow: 'Terms of use',
    termsHeading: 'Clear terms with no surprises',
    legalEnglishNotice:
      'The binding legal text below is maintained in English (Estonian / EU jurisdiction). A plain-language summary in your chosen language will follow once legally reviewed.',
  },
}

const ES_PAGES: PagesDictionary = {
  ...EN_PAGES,
  common: {
    plannedBadge: 'Experiencia planificada de KooS',
    takePatternCheck: 'Descubre tu patrón',
    openApp: 'Continuar en KooS',
    readMore: 'Leer más',
    backToProducts: 'Todos los productos',
    backToGuides: 'Todas las guías',
    languageNoteEnglishOriginal:
      'Las secciones extensas de abajo permanecen en inglés mientras revisamos las ediciones traducidas con hablantes nativos.',
  },
  productsHub: {
    eyebrow: 'Productos de KooS',
    heading: 'Siete herramientas tranquilas para los momentos que ocurren de verdad',
    intro:
      'Cada parte de KooS está pensada para una sola persona trabajando en privado sobre su propia parte de un desacuerdo, antes, durante o después de la tensión.',
    stageHeadings: {
      before: 'Antes y durante un momento tenso',
      perspective: 'Perspectiva y elección',
      after: 'Después y con el tiempo',
    },
    exploreFeature: 'Explorar experiencia',
    notSureHeading: '¿No sabes por dónde empezar?',
    notSureBody:
      'Haz la revisión de patrón de dos minutos para ver tu patrón principal, probar una reflexión privada y encontrar el mejor punto de partida.',
    products: {
      'reaction-interrupt': {
        stage: 'Antes y durante',
        shortDescription: 'Pausa en los diez segundos antes de que hablen las palabras acaloradas.',
        headline: 'Atrapa los diez segundos antes de decir algo que no puedas retirar',
        intro:
          'La mayoría de las discusiones no duelen por el tema inicial, sino por la breve brecha entre sentir el golpe y responder a toda velocidad. Reaction Interrupt está pensado para ese instante.',
        whenYouWouldUseIt:
          'Tarde por la noche o en medio de un desacuerdo cuando sube el pulso y el impulso de responder mal o marcharte se siente automático.',
      },
      'before-you-send': {
        stage: 'Perspectiva y elección',
        shortDescription: 'Mira cómo podría caer un borrador tenso antes de enviarlo.',
        headline: 'Mira el mensaje antes de que se quede en su pantalla toda la noche',
        intro:
          'Las palabras escritas quitan calidez, gesto y tono, y permanecen mucho después de que pase el enfado. Before You Send está pensado como una pausa tranquila antes de enviar.',
        whenYouWouldUseIt:
          'Cuando están separados durante un día ocupado y acabas de escribir un párrafo duro que estás a punto de enviar.',
      },
      'two-truths': {
        stage: 'Perspectiva y elección',
        shortDescription: 'Sostén tu lado y su posible perspectiva al mismo tiempo.',
        headline: 'Sostén ambas perspectivas sin borrar tu propia experiencia',
        intro:
          'Muchos bloqueos ocurren cuando dos personas razonables describen mitades opuestas del mismo momento. Two Truths está pensado para poner ambas miradas sobre la mesa con calma.',
        whenYouWouldUseIt:
          'Después de una discusión que quedó en silencio, duró días o te dejó convencido de que solo hay una lectura justa.',
      },
      'challenge-me': {
        stage: 'Perspectiva y elección',
        shortDescription: 'Contrapunto respetuoso y opcional cuando quieres probar tus supuestos.',
        headline: 'Honestidad opcional en lugar de darte la razón automáticamente',
        intro:
          'Las herramientas genéricas suelen dar la razón a quien escribe primero. Challenge Me está pensado como un modo opcional cuando deseas preguntas honestas sin juicio.',
        whenYouWouldUseIt:
          'Cuando sospechas que podrías estar reaccionando a una historia vieja o leyendo mala intención en un momento neutro.',
      },
      'speak-with-soul': {
        stage: 'Antes y durante',
        shortDescription: 'Reflexión por voz planificada para cuando escribir se siente demasiado lento.',
        headline: 'Habla en voz alta en privado cuando escribir es lo último que quieres hacer',
        intro:
          'Cuando estás cansado o alterado después de una charla tensa, escribir puede añadir fricción. Speak with Soul está pensado como una opción tranquila por voz.',
        whenYouWouldUseIt:
          'En un paseo tras una noche difícil o en un cuarto tranquilo cuando quieres ordenar tus pensamientos en voz alta.',
      },
      'outcome-feedback': {
        stage: 'Después',
        shortDescription: 'Un toque al día siguiente para notar qué funcionó de verdad.',
        headline: 'Vuelve un día después para ver qué ayudó realmente',
        intro:
          'Outcome Feedback está pensado como un seguimiento sencillo de un toque una vez que ocurre la conversación real.',
        whenYouWouldUseIt:
          'A la mañana siguiente de una conversación difícil, cuando ya puedes ver con claridad si la pausa cambió la dinámica.',
      },
      'relationship-playbook': {
        stage: 'Después',
        shortDescription: 'Tu registro privado y editable de bucles repetidos y qué ayuda.',
        headline: 'Una guía privada hecha solo con lo que eliges conservar',
        intro:
          'Una discusión repetida es más fácil de interrumpir cuando reconoces su inicio. Relationship Playbook está pensado como tu referencia personal editable.',
        whenYouWouldUseIt:
          'Cada vez que vuelve el mismo desacuerdo y quieres recordar qué ayudó a frenar el ciclo antes.',
      },
    },
    detailLabels: {
      whenToUse: 'Cuándo acudirías a esto',
      howItHelps: 'Cómo está diseñado para ayudar',
      exampleMoment: 'Un momento cotidiano concreto',
      situation: 'El momento',
      usualReaction: 'La respuesta automática habitual',
      steadierMove: 'Un paso más sereno',
      boundaries: 'Privacidad y límites',
      relatedHeading: 'Otras experiencias de KooS',
      nextStepHeading: 'Mira cómo encaja con tu propio patrón',
      nextStepBody:
        'Haz primero la revisión de patrón de dos minutos o entra en KooS cuando estés listo.',
    },
  },
  howItWorks: {
    eyebrow: 'Cómo funciona',
    heading: 'Pensado para los diez segundos que suelen decidir toda la noche',
    intro:
      'KooS funciona en privado para una persona a la vez. Sin invitar a tu pareja, sin paneles compartidos y sin etiquetas clínicas.',
    exploreProductsCta: 'Explorar los siete productos',
  },
  safety: {
    eyebrow: 'Seguridad y apoyo',
    heading: 'Cuándo los consejos de comunicación no son la respuesta adecuada',
    intro:
      'KooS está diseñado para la fricción cotidiana entre adultos. Nunca está pensado para abuso, coerción, amenazas o miedo a discrepar. Tu seguridad física y emocional va siempre primero.',
    selectorEyebrow: 'Apoyo por país',
    selectorHeading: 'Encuentra ayuda confidencial en el país donde vives',
    selectorIntro:
      'El idioma no nos indica en qué país te encuentras. Elige tu país o usa el directorio global abajo para contactar ayuda gratuita y confidencial.',
    selectorLabel: 'Selecciona tu país o región',
    emergencyLabel: 'Emergencias',
    helplineLabel: 'Línea confidencial de apoyo',
    globalDirectoryNote:
      'Si tu país no aparece en esta lista, Find A Helpline te conecta con servicios locales gratuitos en más de 100 países.',
    notForAbuseHeading: 'Por qué KooS da un paso atrás en dinámicas inseguras',
    notForAbuseBody:
      'Suavizar tus palabras no resuelve la intimidación ni el control coercitivo. Si sientes miedo al discrepar, acude a apoyo local especializado en lugar de cargar con esto solo.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Precios',
    heading: 'Gratis para empezar, claro cuando eliges más',
    intro:
      'La revisión de patrón y la reflexión guiada en este sitio son siempre gratuitas y sin cuenta.',
    freeTitle: 'Gratis',
    paidTitle: 'Planes de pago',
  },
  therapists: {
    eyebrow: 'Para terapeutas',
    heading: 'Pensado para acompañar la terapia, nunca reemplazarla',
    intro:
      'KooS es un espacio cotidiano de reflexión no clínico para las horas entre sesiones, con límites claros sobre lo que hace y lo que no hace.',
  },
  guides: {
    eyebrow: 'Guías',
    heading: 'Lecturas claras para conversaciones difíciles',
    intro:
      'Textos breves y prácticos sobre discusiones repetidas, el tono por mensaje, el silencio y cuándo la seguridad importa más.',
    englishArticleNote:
      'Esta guía extensa se publica actualmente en inglés mientras preparamos las traducciones editoriales nativas.',
  },
  about: {
    eyebrow: 'Sobre KooS',
    heading: 'Apoyo sereno y privado para relaciones reales',
    intro:
      `Creado por ${OPERATOR_NAME} en Estonia para personas comunes que buscan conversaciones más estables sin jerga clínica.`,
  },
  ourStory: {
    eyebrow: 'Nuestra historia',
    heading: 'Por qué estamos construyendo KooS',
    intro:
      'La mayoría de los tropiezos en pareja no nacen por falta de cariño, sino por lo que pasa en diez segundos cuando ambos se sienten no escuchados.',
  },
  research: {
    eyebrow: 'Investigación',
    heading: 'Basado en patrones reales, medido con honestidad',
    intro:
      'Publicamos qué estamos probando, qué todavía no sabemos y cómo protegemos la privacidad.',
    surveyLanguageNote:
      'Nota: el estudio anónimo en /whatdoyouthink se realiza actualmente en inglés para mantener la comparabilidad exacta de las preguntas.',
  },
  results: {
    eyebrow: 'Qué reportan las personas',
    heading: 'Resultados honestos, nunca cifras infladas',
    intro:
      'Compartimos qué medimos y qué publicaremos únicamente cuando exista evidencia real.',
  },
  contact: {
    eyebrow: 'Contacto',
    heading: 'Habla con quienes construyen KooS',
    intro:
      'Las consultas sobre privacidad, colaboraciones, terapeutas o traducciones son siempre bienvenidas.',
  },
  legal: {
    privacyEyebrow: 'Política de privacidad',
    privacyHeading: 'Tu privacidad, explicada con claridad',
    termsEyebrow: 'Términos de uso',
    termsHeading: 'Términos claros y sin sorpresas',
    legalEnglishNotice:
      'El texto legal vinculante de abajo se mantiene en inglés (jurisdicción de Estonia / UE).',
  },
}

const PT_PAGES: PagesDictionary = {
  ...EN_PAGES,
  common: {
    plannedBadge: 'Experiência planejada do KooS',
    takePatternCheck: 'Descubra seu padrão',
    openApp: 'Continuar para o KooS',
    readMore: 'Ler mais',
    backToProducts: 'Todos os produtos',
    backToGuides: 'Todos os guias',
    languageNoteEnglishOriginal:
      'Seções extensas abaixo continuam em inglês enquanto revisamos as traduções com falantes nativos.',
  },
  productsHub: {
    eyebrow: 'Produtos KooS',
    heading: 'Sete ferramentas calmas para os momentos que realmente acontecem',
    intro:
      'Cada parte do KooS é feita para uma pessoa trabalhando em privado na própria parte de um desacordo, antes, durante ou depois da tensão.',
    stageHeadings: {
      before: 'Antes e durante um momento tenso',
      perspective: 'Perspectiva e escolha',
      after: 'Depois e ao longo do tempo',
    },
    exploreFeature: 'Explorar experiência',
    notSureHeading: 'Não sabe por onde começar?',
    notSureBody:
      'Faça a verificação de padrão em dois minutos para ver seu padrão principal, testar uma reflexão privada e achar o melhor ponto de partida.',
    products: {
      'reaction-interrupt': {
        stage: 'Antes e durante',
        shortDescription: 'Pausa nos dez segundos antes que palavras quentes tomem conta.',
        headline: 'Segure os dez segundos antes de dizer algo sem volta',
        intro:
          'A maioria das brigas não machuca pelo assunto inicial, mas pelo breve intervalo entre sentir o golpe e reagir rápido demais. Reaction Interrupt foi planejado para esse instante.',
        whenYouWouldUseIt:
          'Tarde da noite ou no meio de um desacordo quando o pulso sobe e o impulso de rebater ou sair parece automático.',
      },
      'before-you-send': {
        stage: 'Perspectiva e escolha',
        shortDescription: 'Veja como um rascunho tenso pode soar antes de enviar.',
        headline: 'Olhe para a mensagem antes que ela fique na tela a noite inteira',
        intro:
          'Palavras escritas tiram o calor da voz e ficam paradas na tela muito depois de a raiva passar. Before You Send foi planejado como uma pausa calma antes do envio.',
        whenYouWouldUseIt:
          'Quando estão longe durante um dia corrido e você escreveu um parágrafo duro que quase enviou na hora.',
      },
      'two-truths': {
        stage: 'Perspectiva e escolha',
        shortDescription: 'Segure seu lado e o outro lado possível ao mesmo tempo.',
        headline: 'Segure ambas as perspectivas sem apagar sua própria experiência',
        intro:
          'Muitos impasses acontecem quando duas pessoas razoáveis descrevem metades opostas do mesmo momento. Two Truths coloca ambos os lados na mesa com calma.',
        whenYouWouldUseIt:
          'Depois de uma discussão que silenciou, durou dias ou deixou você certo de que há apenas uma leitura justa.',
      },
      'challenge-me': {
        stage: 'Perspectiva e escolha',
        shortDescription: 'Contraponto respeitoso opcional quando você quer testar suposições.',
        headline: 'Honestidade opcional em vez de concordância automática',
        intro:
          'Ferramentas genéricas concordam com quem escreve primeiro. Challenge Me foi planejado como modo opcional quando você quer perguntas sinceras sem julgamento.',
        whenYouWouldUseIt:
          'Quando suspeita que está reagindo a uma história antiga ou lendo má intenção num momento neutro.',
      },
      'speak-with-soul': {
        stage: 'Antes e durante',
        shortDescription: 'Reflexão por voz planejada para quando digitar parece lento demais.',
        headline: 'Fale em voz alta em privado quando digitar é a última coisa que quer fazer',
        intro:
          'Quando você está cansado ou abalado após uma conversa tensa, digitar pode atrapalhar. Speak with Soul é planejado como opção calma por voz.',
        whenYouWouldUseIt:
          'Numa caminhada depois de uma noite difícil ou num quarto quieto para organizar seus pensamentos em voz alta.',
      },
      'outcome-feedback': {
        stage: 'Depois',
        shortDescription: 'Um toque no dia seguinte para notar o que realmente funcionou.',
        headline: 'Volte um dia depois para ver o que ajudou de verdade',
        intro:
          'Outcome Feedback é planejado como um acompanhamento de um toque depois que a conversa real aconteceu.',
        whenYouWouldUseIt:
          'Na manhã seguinte a uma conversa difícil, quando já dá para ver se a pausa mudou a dinâmica.',
      },
      'relationship-playbook': {
        stage: 'Depois',
        shortDescription: 'Seu registro privado e editável de ciclos repetidos e o que ajuda.',
        headline: 'Um guia privado feito só com o que você escolhe guardar',
        intro:
          'Uma discussão repetida fica mais fácil de interromper quando você reconhece o começo. Relationship Playbook é planejado como sua referência editável.',
        whenYouWouldUseIt:
          'Sempre que o mesmo desacordo volta e você quer lembrar o que funcionou antes.',
      },
    },
    detailLabels: {
      whenToUse: 'Quando você recorreria a isso',
      howItHelps: 'Como foi desenhado para ajudar',
      exampleMoment: 'Um momento concreto do dia a dia',
      situation: 'O momento',
      usualReaction: 'A reação automática comum',
      steadierMove: 'Um passo mais calmo',
      boundaries: 'Privacidade e limites',
      relatedHeading: 'Outras experiências do KooS',
      nextStepHeading: 'Veja onde isso encaixa no seu padrão',
      nextStepBody:
        'Faça a verificação de padrão em dois minutos primeiro ou siga para o KooS quando quiser.',
    },
  },
  howItWorks: {
    eyebrow: 'Como funciona',
    heading: 'Pensado para os dez segundos que costumam decidir a noite inteira',
    intro:
      'O KooS funciona em privado para uma pessoa por vez. Sem convite de parceiro, sem painel compartilhado e sem rótulos clínicos.',
    exploreProductsCta: 'Explorar os sete produtos',
  },
  safety: {
    eyebrow: 'Segurança e apoio',
    heading: 'Quando conselhos de comunicação não são a resposta certa',
    intro:
      'O KooS foi feito para atritos comuns entre adultos. Nunca é indicado para abuso, coerção, ameaças ou medo de discordar. Sua segurança física e emocional vem sempre primeiro.',
    selectorEyebrow: 'Apoio por país',
    selectorHeading: 'Encontre ajuda confidencial onde você realmente mora',
    selectorIntro:
      'O idioma não indica em que país você está. Escolha seu país ou use o diretório global abaixo para apoio gratuito e confidencial.',
    selectorLabel: 'Selecione seu país ou região',
    emergencyLabel: 'Emergência',
    helplineLabel: 'Linha confidencial de apoio',
    globalDirectoryNote:
      'Se seu país não estiver listado aqui, o Find A Helpline conecta você a serviços locais gratuitos em mais de 100 países.',
    notForAbuseHeading: 'Por que o KooS recua em dinâmicas inseguras',
    notForAbuseBody:
      'Suavizar suas palavras não resolve intimidação nem controle coercitivo. Se você sente medo de discordar, procure apoio local especializado.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Preços',
    heading: 'Grátis para começar, claro quando você escolhe mais',
    intro:
      'A verificação de padrão e a reflexão guiada neste site são sempre gratuitas e sem conta.',
    freeTitle: 'Grátis',
    paidTitle: 'Planos pagos',
  },
  therapists: {
    eyebrow: 'Para terapeutas',
    heading: 'Feito para caminhar ao lado da terapia, nunca substituí-la',
    intro:
      'O KooS é um espaço calmo e não clínico de reflexão para as horas entre sessões, com limites claros.',
  },
  guides: {
    eyebrow: 'Guias',
    heading: 'Leitura direta para conversas difíceis',
    intro:
      'Textos curtos e práticos sobre brigas repetidas, tom em mensagens, silêncio e quando a segurança vem primeiro.',
    englishArticleNote:
      'Este guia extenso está publicado em inglês enquanto preparamos as traduções editoriais nativas.',
  },
  about: {
    eyebrow: 'Sobre o KooS',
    heading: 'Apoio calmo e privado para relacionamentos reais',
    intro:
      `Construído pela ${OPERATOR_NAME} na Estônia para pessoas comuns que querem conversas mais firmes sem jargão clínico.`,
  },
  ourStory: {
    eyebrow: 'Nossa história',
    heading: 'Por que estamos construindo o KooS',
    intro:
      'Grande parte do desgaste não vem da falta de amor, mas do que acontece em dez segundos quando ninguém se sente ouvido.',
  },
  research: {
    eyebrow: 'Pesquisa',
    heading: 'Baseado em padrões reais, medido com honestidade',
    intro:
      'Publicamos o que estamos testando, o que ainda não sabemos e como protegemos a privacidade.',
    surveyLanguageNote:
      'Nota: o estudo anônimo em /whatdoyouthink é conduzido atualmente em inglês para manter a comparabilidade exata das perguntas.',
  },
  results: {
    eyebrow: 'O que as pessoas relatam',
    heading: 'Resultados honestos, nunca números inflados',
    intro:
      'Compartilhamos o que estamos medindo e o que só publicaremos quando houver evidência real.',
  },
  contact: {
    eyebrow: 'Contato',
    heading: 'Fale com quem constrói o KooS',
    intro:
      'Dúvidas sobre privacidade, parcerias, terapeutas ou traduções são sempre bem-vindas.',
  },
  legal: {
    privacyEyebrow: 'Política de privacidade',
    privacyHeading: 'Sua privacidade explicada com clareza',
    termsEyebrow: 'Termos de uso',
    termsHeading: 'Termos claros sem surpresas',
    legalEnglishNotice:
      'O texto legal vinculante abaixo é mantido em inglês (jurisdição da Estônia / UE).',
  },
}

const ET_PAGES: PagesDictionary = {
  ...EN_PAGES,
  common: {
    plannedBadge: 'Kavandatav KooS kogemus',
    takePatternCheck: 'Avasta oma muster',
    openApp: 'Jätka KooSis',
    readMore: 'Loe lähemalt',
    backToProducts: 'Kõik tooted',
    backToGuides: 'Kõik juhendid',
    languageNoteEnglishOriginal:
      'Pikemad osad allpool on praegu inglise keeles, kuni emakeelsed tõlked saavad toimetatud.',
  },
  productsHub: {
    eyebrow: 'KooS tooted',
    heading: 'Seitse rahulikku tööriista päris hetkedeks',
    intro:
      'Iga KooSi osa on loodud ühele inimesele, kes töötab privaatselt oma poolega lahkarvamusest enne, ajal või pärast pinge tõusu.',
    stageHeadings: {
      before: 'Enne ja pingelise hetke ajal',
      perspective: 'Vaatenurk ja valik',
      after: 'Pärast ja aja jooksul',
    },
    exploreFeature: 'Uuri kogemust',
    notSureHeading: 'Ei tea, kust alustada?',
    notSureBody:
      'Tee kaheminutiline mustrikontroll, et näha oma peamist mustrit, proovida üht privaatset harjutust ja leida sobiv alguspunkt.',
    products: {
      'reaction-interrupt': {
        stage: 'Enne ja ajal',
        shortDescription: 'Paus neil kümnel sekundil enne, kui teravad sõnad võimust võtavad.',
        headline: 'Püüa kinni kümme sekundit enne sõnu, mida tagasi ei võta',
        intro:
          'Enamik vaidlusi ei muutu valusaks algse teema pärast, vaid lühikeses hetkes tunde ja kiire vastuse vahel. Reaction Interrupt on kavandatud just sellesse hetke.',
        whenYouWouldUseIt:
          'Hilisõhtul või keset lahkarvamust, kui pulss tõuseb ja tung vastu nähvata tundub automaatne.',
      },
      'before-you-send': {
        stage: 'Vaatenurk ja valik',
        shortDescription: 'Vaata enne saatmist, kuidas pingeline mustand võib mõjuda.',
        headline: 'Vaata sõnumit enne, kui see jääb terveks õhtuks ekraanile',
        intro:
          'Kirjutatud sõnad kaotavad hääletooni ja jäävad ekraanile kauaks. Before You Send on kavandatud rahuliku kontrollpunktina enne saatmist.',
        whenYouWouldUseIt:
          'Eraldi olles kiirel päeval, kui lühike vastus tegi haiget ja oled valmis saatma terava teksti.',
      },
      'two-truths': {
        stage: 'Vaatenurk ja valik',
        shortDescription: 'Hoia oma poolt ja teise võimalikku poolt samal ajal.',
        headline: 'Hoia mõlemat vaatenurka oma kogemust kustutamata',
        intro:
          'Paljud ummikud tekivad siis, kui kaks mõistlikku inimest kirjeldavad sama hetke vastaspooli. Two Truths toob mõlemad rahulikult lauale.',
        whenYouWouldUseIt:
          'Pärast vaidlust, mis vaibus vaikusesse või jäi päevadeks õhku.',
      },
      'challenge-me': {
        stage: 'Vaatenurk ja valik',
        shortDescription: 'Valikuline lugupidav vastukaja, kui tahad oma oletusi proovile panna.',
        headline: 'Aus valikuline vastukaja automaatse nõustumise asemel',
        intro:
          'Tavalised vestlusrobotid nõustuvad esimesena kirjutajaga. Challenge Me on kavandatud valikulise režiimina ausate küsimuste jaoks.',
        whenYouWouldUseIt:
          'Kui kahtlustad, et reageerid vanale loole või loed neutraalsesse hetke halba kavatsust.',
      },
      'speak-with-soul': {
        stage: 'Enne ja ajal',
        shortDescription: 'Kavandatav häälepeegeldus hetkedeks, kui kirjutamine on liiga aeglane.',
        headline: 'Räägi privaatselt välja siis, kui kirjutada ei jaksa',
        intro:
          'Kui oled väsinud või ärritunud, võib trükkimine lisada pinget. Speak with Soul on kavandatud rahuliku häälepõhise valikuna.',
        whenYouWouldUseIt:
          'Jalutuskäigul pärast rasket õhtut või vaikses toas, et mõtted kõva häälega lahti harutada.',
      },
      'outcome-feedback': {
        stage: 'Pärast',
        shortDescription: 'Ühe puudutusega kontroll hiljem, et näha, mis päriselt aitas.',
        headline: 'Tule päev hiljem tagasi vaatama, mis tegelikult aitas',
        intro:
          'Outcome Feedback on kavandatud vaikse ühe puudutusega järelkontrollina pärast päris vestlust.',
        whenYouWouldUseIt:
          'Järgmisel hommikul pärast rasket vestlust, kui on selge, kas paus muutis olukorda.',
      },
      'relationship-playbook': {
        stage: 'Pärast',
        shortDescription: 'Sinu privaatne muudetav märkmik korduvatest mustritest ja abistajatest.',
        headline: 'Privaatne käsiraamat ainult sellest, mida valid alles hoida',
        intro:
          'Korduvat vaidlust on lihtsam peatada, kui tunned selle alguse ära. Relationship Playbook on kavandatud sinu muudetava tugikohana.',
        whenYouWouldUseIt:
          'Alati, kui sama lahkarvamus uues kuues tagasi tuleb ja tahad meenutada, mis varem aitas.',
      },
    },
    detailLabels: {
      whenToUse: 'Millal seda kasutaksid',
      howItHelps: 'Kuidas see on mõeldud aitama',
      exampleMoment: 'Konkreetne igapäevane hetk',
      situation: 'Hetk',
      usualReaction: 'Tavaline automaatne vastus',
      steadierMove: 'Rahulikum samm',
      boundaries: 'Privaatsus ja piirid',
      relatedHeading: 'Teised KooS kogemused',
      nextStepHeading: 'Vaata, kuidas see sobib sinu mustriga',
      nextStepBody:
        'Tee esmalt kaheminutiline mustrikontroll või liigu otse KooSi, kui oled valmis.',
    },
  },
  howItWorks: {
    eyebrow: 'Kuidas see töötab',
    heading: 'Loodud neile kümnele sekundile, mis otsustavad kogu õhtu',
    intro:
      'KooS töötab privaatselt ühe inimese jaoks korraga. Pole partnerikutset, pole jagatud töölauda ega kliinilisi silte.',
    exploreProductsCta: 'Tutvu kõigi seitsme tootega',
  },
  safety: {
    eyebrow: 'Turvalisus ja abi',
    heading: 'Millal suhtlusnõuanne ei ole õige vastus',
    intro:
      'KooS on loodud igapäevasteks lahkarvamusteks täiskasvanute vahel. See ei ole mõeldud vägivalla, sunni, ähvarduste ega hirmu olukordadeks. Sinu füüsiline ja emotsionaalne turvalisus on alati esikohal.',
    selectorEyebrow: 'Abi riigiti',
    selectorHeading: 'Leia konfidentsiaalne abi sealt, kus sa tegelikult elad',
    selectorIntro:
      'Keel ei ütle meile, millises riigis sa viibid. Vali oma riik või kasuta allolevat rahvusvahelist kataloogi tasuta ja konfidentsiaalse abi saamiseks.',
    selectorLabel: 'Vali oma riik või piirkond',
    emergencyLabel: 'Hädaabi',
    helplineLabel: 'Konfidentsiaalne abiliin',
    globalDirectoryNote:
      'Kui sinu riiki siin loendis ei ole, ühendab Find A Helpline sind tasuta kohalike teenustega enam kui 100 riigis.',
    notForAbuseHeading: 'Miks KooS astub ebaturvalises olukorras sammu tagasi',
    notForAbuseBody:
      'Sõnade pehmendamine ei paranda hirmutamist ega kontrollivat käitumist. Kui kardad eriarvamust avaldada, pöördu kohaliku spetsialisti poole.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Hinnad',
    heading: 'Alustamine tasuta, selge kui valid rohkem',
    intro:
      'Mustrikontroll ja juhitud harjutus sellel veebilehel on alati tasuta ja ilma kontota.',
    freeTitle: 'Tasuta',
    paidTitle: 'Tasulised paketid',
  },
  therapists: {
    eyebrow: 'Terapeutidele',
    heading: 'Loodud teraapia kõrvale, mitte seda asendama',
    intro:
      'KooS on rahulik mittekliiniline igapäevane peegeldusruum seansside vahele, selgete piiridega.',
  },
  guides: {
    eyebrow: 'Juhendid',
    heading: 'Selge lugemine rasketeks vestlusteks',
    intro:
      'Lühikesed ja praktilised tekstid korduvatest vaidlustest, sõnumite toonist, vaikimisest ja turvalisusest.',
    englishArticleNote:
      'See pikem juhend on praegu avaldatud inglise keeles, kuni emakeelsed tõlked valmivad.',
  },
  about: {
    eyebrow: 'KooSist',
    heading: 'Rahulik ja privaatne tugi päris suhetele',
    intro:
      `Loodud Eestis ettevõtte ${OPERATOR_NAME} poolt tavalistele inimestele, kes soovivad tasakaalukamaid vestlusi.`,
  },
  ourStory: {
    eyebrow: 'Meie lugu',
    heading: 'Miks me KooSi ehitame',
    intro:
      'Enamik suhteraskusi ei tule armastuse puudumisest, vaid sellest, mis juhtub kümne pingelise sekundi jooksul.',
  },
  research: {
    eyebrow: 'Uuringud',
    heading: 'Tugineb päris mustritele, mõõdetud ausalt',
    intro:
      'Avaldame, mida me testime, mida me veel ei tea ja kuidas kaitseme vastajate privaatsust.',
    surveyLanguageNote:
      'Märkus: anonüümne uuring aadressil /whatdoyouthink toimub praegu inglise keeles, et säilitada vastuste täpne võrreldavus.',
  },
  results: {
    eyebrow: 'Mida inimesed jagavad',
    heading: 'Ausad tulemused, ilma liialdatud numbriteta',
    intro:
      'Jagame, mida mõõdame ja mille avaldame alles siis, kui päris tõendid on olemas.',
  },
  contact: {
    eyebrow: 'Kontakt',
    heading: 'Räägi inimestega, kes KooSi ehitavad',
    intro:
      'Küsimused privaatsuse, koostöö, terapeutide või tõlgete kohta on alati teretulnud.',
  },
  legal: {
    privacyEyebrow: 'Privaatsuspoliitika',
    privacyHeading: 'Sinu privaatsus selgelt lahti seletatuna',
    termsEyebrow: 'Kasutustingimused',
    termsHeading: 'Selged tingimused ilma üllatusteta',
    legalEnglishNotice:
      'Allolev siduv õiguslik tekst on inglise keeles (Eesti / EL jurisdiktsioon).',
  },
}

const IT_PAGES: PagesDictionary = {
  ...EN_PAGES,
  common: {
    plannedBadge: 'Esperienza pianificata di KooS',
    takePatternCheck: 'Scopri il tuo schema',
    openApp: 'Continua su KooS',
    readMore: 'Leggi di più',
    backToProducts: 'Tutti i prodotti',
    backToGuides: 'Tutte le guide',
    languageNoteEnglishOriginal:
      'Le sezioni approfondite qui sotto restano in inglese mentre completiamo la revisione madrelingua.',
  },
  productsHub: {
    eyebrow: 'Prodotti KooS',
    heading: 'Sette strumenti calmi per i momenti che accadono davvero',
    intro:
      'Ogni parte di KooS è pensata per una persona che lavora in privato sulla propria parte di un disaccordo, prima, durante o dopo la tensione.',
    stageHeadings: {
      before: 'Prima e durante un momento teso',
      perspective: 'Prospettiva e scelta',
      after: 'Dopo e nel tempo',
    },
    exploreFeature: 'Esplora esperienza',
    notSureHeading: 'Non sai da dove iniziare?',
    notSureBody:
      'Fai il controllo dello schema in due minuti per vedere il tuo schema principale, provare una riflessione privata e trovare il punto giusto.',
    products: {
      'reaction-interrupt': {
        stage: 'Prima e durante',
        shortDescription: 'Pausa nei dieci secondi prima che prendano il sopravvento parole a caldo.',
        headline: 'Ferma i dieci secondi prima di dire qualcosa che non puoi ritirare',
        intro:
          'Molte liti non feriscono per l’argomento iniziale, ma nel breve spazio tra il sentirti punto e il rispondere a tutta velocità. Reaction Interrupt è pensato proprio lì.',
        whenYouWouldUseIt:
          'Tardi la sera o nel mezzo di un disaccordo quando il battito sale e la risposta impulsiva sembra automatica.',
      },
      'before-you-send': {
        stage: 'Prospettiva e scelta',
        shortDescription: 'Guarda come potrebbe suonare una bozza tesa prima di inviare.',
        headline: 'Guarda il messaggio prima che resti sullo schermo tutta la sera',
        intro:
          'Le parole scritte tolgono calore e tono e restano visibili a lungo. Before You Send è pensato come una pausa calma prima dell’invio.',
        whenYouWouldUseIt:
          'Mentre siete lontani in una giornata piena e hai scritto un paragrafo duro pronto a partire.',
      },
      'two-truths': {
        stage: 'Prospettiva e scelta',
        shortDescription: 'Tieni insieme la tua parte e la loro possibile prospettiva.',
        headline: 'Tieni entrambe le prospettive senza cancellare la tua esperienza',
        intro:
          'Molti stalli nascono quando due persone ragionevoli descrivono metà opposte dello stesso momento. Two Truths mette entrambe sul tavolo con calma.',
        whenYouWouldUseIt:
          'Dopo una discussione finita nel silenzio, rimasta nell’aria per giorni o ferma su una sola lettura.',
      },
      'challenge-me': {
        stage: 'Prospettiva e scelta',
        shortDescription: 'Confronto rispettoso su richiesta quando vuoi mettere alla prova le tue ipotesi.',
        headline: 'Onestà su richiesta invece di darti sempre ragione',
        intro:
          'Gli strumenti generici danno ragione a chi scrive per primo. Challenge Me è pensato come modalità opzionale per domande sincere e rispettose.',
        whenYouWouldUseIt:
          'Quando sospetti di reagire a una vecchia storia o di leggere cattive intenzioni in un momento neutro.',
      },
      'speak-with-soul': {
        stage: 'Prima e durante',
        shortDescription: 'Riflessione vocale pianificata per quando scrivere è troppo lento.',
        headline: 'Parla in privato ad alta voce quando scrivere è l’ultima cosa che vuoi',
        intro:
          'Quando sei stanco o agitato dopo un momento teso, scrivere aggiunge attrito. Speak with Soul è pensato come opzione vocale calma.',
        whenYouWouldUseIt:
          'Durante una passeggiata dopo una serata difficile o in una stanza tranquilla per sciogliere i pensieri.',
      },
      'outcome-feedback': {
        stage: 'Dopo',
        shortDescription: 'Un tocco il giorno dopo per notare cosa ha davvero funzionato.',
        headline: 'Torna il giorno dopo per vedere cosa ha davvero aiutato',
        intro:
          'Outcome Feedback è pensato come un breve controllo con un tocco una volta avvenuta la conversazione reale.',
        whenYouWouldUseIt:
          'La mattina dopo una conversazione difficile, quando è chiaro se la pausa ha cambiato la dinamica.',
      },
      'relationship-playbook': {
        stage: 'Dopo',
        shortDescription: 'Il tuo quaderno privato e modificabile di cicli ricorrenti e soluzioni.',
        headline: 'Una guida privata costruita solo da ciò che scegli di tenere',
        intro:
          'Una lite ricorrente è più facile da interrompere quando ne riconosci l’inizio. Relationship Playbook è pensato come tuo riferimento personale modificabile.',
        whenYouWouldUseIt:
          'Ogni volta che lo stesso disaccordo riaffiora e vuoi ricordare cosa ha aiutato prima.',
      },
    },
    detailLabels: {
      whenToUse: 'Quando lo useresti',
      howItHelps: 'Come è progettato per aiutare',
      exampleMoment: 'Un momento quotidiano concreto',
      situation: 'Il momento',
      usualReaction: 'La risposta automatica abituale',
      steadierMove: 'Una mossa più calma',
      boundaries: 'Privacy e confini',
      relatedHeading: 'Altre esperienze KooS',
      nextStepHeading: 'Scopri come si collega al tuo schema',
      nextStepBody:
        'Fai prima il controllo dello schema in due minuti oppure entra in KooS quando sei pronto.',
    },
  },
  howItWorks: {
    eyebrow: 'Come funziona',
    heading: 'Pensato per i dieci secondi che spesso decidono tutta la serata',
    intro:
      'KooS funziona in privato per una persona alla volta. Nessun invito al partner, nessuna bacheca condivisa e nessuna etichetta clinica.',
    exploreProductsCta: 'Esplora tutti e sette i prodotti',
  },
  safety: {
    eyebrow: 'Sicurezza e supporto',
    heading: 'Quando i consigli di comunicazione non sono la risposta giusta',
    intro:
      'KooS è progettato per i piccoli attriti quotidiani tra adulti. Non è mai indicato per abusi, coercizione, minacce o paura di dissentire. La tua sicurezza fisica ed emotiva viene sempre prima.',
    selectorEyebrow: 'Supporto per paese',
    selectorHeading: 'Trova aiuto riservato dove vivi davvero',
    selectorIntro:
      'La lingua non indica in quale paese ti trovi. Scegli il tuo paese o usa l’elenco globale qui sotto per supporto gratuito e riservato.',
    selectorLabel: 'Seleziona il tuo paese o regione',
    emergencyLabel: 'Emergenza',
    helplineLabel: 'Linea riservata di supporto',
    globalDirectoryNote:
      'Se il tuo paese non è nell’elenco, Find A Helpline ti collega a servizi locali gratuiti in oltre 100 paesi.',
    notForAbuseHeading: 'Perché KooS fa un passo indietro in dinamiche insicure',
    notForAbuseBody:
      'Ammorbidire le parole non risolve intimidazione o controllo coercitivo. Se hai paura di dissentire, rivolgiti a un supporto locale qualificato.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Prezzi',
    heading: 'Gratis per iniziare, chiaro quando scegli di più',
    intro:
      'Il controllo dello schema e la riflessione guidata su questo sito sono sempre gratuiti e senza account.',
    freeTitle: 'Gratis',
    paidTitle: 'Piani a pagamento',
  },
  therapists: {
    eyebrow: 'Per terapeuti',
    heading: 'Pensato per affiancare la terapia, mai sostituirla',
    intro:
      'KooS è uno spazio calmo e non clinico per le ore tra una seduta e l’altra, con confini chiari.',
  },
  guides: {
    eyebrow: 'Guide',
    heading: 'Letture chiare per conversazioni difficili',
    intro:
      'Testi brevi e concreti su liti ricorrenti, tono nei messaggi, silenzio e sicurezza.',
    englishArticleNote:
      'Questa guida approfondita è attualmente pubblicata in inglese mentre prepariamo le traduzioni editoriali.',
  },
  about: {
    eyebrow: 'Chi siamo',
    heading: 'Supporto calmo e privato per relazioni reali',
    intro:
      `Costruito da ${OPERATOR_NAME} in Estonia per persone comuni che cercano conversazioni più serene senza gergo clinico.`,
  },
  ourStory: {
    eyebrow: 'La nostra storia',
    heading: 'Perché stiamo costruendo KooS',
    intro:
      'Gran parte delle difficoltà di coppia non nasce da mancanza di affetto, ma da ciò che accade in dieci secondi quando nessuno si sente ascoltato.',
  },
  research: {
    eyebrow: 'Ricerca',
    heading: 'Fondato su schemi reali, misurato con onestà',
    intro:
      'Pubblichiamo ciò che testiamo, ciò che ancora non sappiamo e come proteggiamo la privacy.',
    surveyLanguageNote:
      'Nota: lo studio anonimo su /whatdoyouthink è attualmente condotto in inglese per preservare l’esatta comparabilità delle domande.',
  },
  results: {
    eyebrow: 'Cosa raccontano le persone',
    heading: 'Risultati onesti, mai numeri gonfiati',
    intro:
      'Condividiamo ciò che misuriamo e ciò che pubblicheremo solo con evidenze reali.',
  },
  contact: {
    eyebrow: 'Contatti',
    heading: 'Parla con chi costruisce KooS',
    intro:
      'Domande su privacy, collaborazioni, terapeuti o traduzioni sono sempre benvenute.',
  },
  legal: {
    privacyEyebrow: 'Informativa sulla privacy',
    privacyHeading: 'La tua privacy spiegata con chiarezza',
    termsEyebrow: 'Termini di utilizzo',
    termsHeading: 'Termini chiari senza sorprese',
    legalEnglishNotice:
      'Il testo legale vincolante qui sotto è mantenuto in inglese (giurisdizione Estonia / UE).',
  },
}

const YO_PAGES: PagesDictionary = {
  ...EN_PAGES,
  common: {
    plannedBadge: 'Ìrírí KooS tí a ń gbèrò',
    takePatternCheck: 'Ṣàwárí àpẹẹrẹ rẹ',
    openApp: 'Tẹ̀síwájú sí KooS',
    readMore: 'Ka síwájú sí i',
    backToProducts: 'Gbogbo àwọn ọjà',
    backToGuides: 'Gbogbo àwọn ìtọ́sọ́nà',
    languageNoteEnglishOriginal:
      'Àwọn apá gígùn nísàlẹ̀ ṣì wà ní èdè Gẹ̀ẹ́sì nígbà tí a ń parí àtúnyẹ̀wò pẹ̀lú àwọn oní-èdè Yorùbá.',
  },
  productsHub: {
    eyebrow: 'Àwọn ọjà KooS',
    heading: 'Ohun èlò pẹ̀lẹ́ méje fún àwọn àkókò tó ń ṣẹlẹ̀ gidi',
    intro:
      'Gbogbo apá KooS ni a ṣe fún ẹnìkan ṣoṣo tó ń ṣiṣẹ́ ní ìkọ̀kọ̀ lórí apá tirẹ̀ nínú èdèkòyédè, kí ìnira tó dé, nígbà tí ó bá dé, tàbí lẹ́yìn rẹ̀.',
    stageHeadings: {
      before: 'Kí àti nígbà àkókò líle',
      perspective: 'Ojú ìwòye àti àṣàyàn',
      after: 'Lẹ́yìn àti nípa àkókò',
    },
    exploreFeature: 'Ṣàwárí ìrírí yìí',
    notSureHeading: 'Kò dá ọ lójú ibi tí o yẹ kí o ti bẹ̀rẹ̀?',
    notSureBody:
      'Ṣe àyẹ̀wò àpẹẹrẹ ìṣẹ́jú méjì láti rí àpẹẹrẹ àkọ́kọ́ rẹ, gbìyànjú ìrònú ìkọ̀kọ̀ kan, kí o sì rí ìbẹ̀rẹ̀ tó bá ọ mu.',
    products: {
      'reaction-interrupt': {
        stage: 'Kí àti nígbà',
        shortDescription: 'Dúró ní ìṣẹ́jú-àáyá mẹ́wàá kí ọ̀rọ̀ gbóná tó gba agbára.',
        headline: 'Mú ìṣẹ́jú-àáyá mẹ́wàá kí o tó sọ ohun tí o kò lè fà padà',
        intro:
          'Ọ̀pọ̀ ìjà kì í dunni nítorí kókó àkọ́kọ́, ṣùgbọ́n nínú ààyè kúkúrú láàárín ìmọ̀lára àti ìdáhùn kíákíá. A gbèrò Reaction Interrupt fún ààyè yẹn.',
        whenYouWouldUseIt:
          'Ní òru tàbí ní àárín èdèkòyédè nígbà tí ọkàn rẹ bá ń lù kíákíá tí ìdáhùn kíákíá sì dà bí àdáṣe.',
      },
      'before-you-send': {
        stage: 'Ojú ìwòye àti àṣàyàn',
        shortDescription: 'Wo bí ìránṣẹ́ líle ṣe lè dé ọ̀dọ̀ wọn kí o tó tẹ ìránṣẹ́.',
        headline: 'Wo ìránṣẹ́ náà kí ó tó dúró sórí fóònù wọn ní gbogbo alẹ́',
        intro:
          'Ọ̀rọ̀ kíkọ máa ń mú ìrọ̀rùn ohùn kúrò ó sì máa ń dúró lórí fóònù. A gbèrò Before You Send gẹ́gẹ́ bí ìdúró pẹ̀lẹ́ kí o tó rán.',
        whenYouWouldUseIt:
          'Nígbà tí ẹ jìnnà síra ní ọjọ́ iṣẹ́ tí o sì kọ ìránṣẹ́ líle tí o fẹ́rẹ̀ rán.',
      },
      'two-truths': {
        stage: 'Ojú ìwòye àti àṣàyàn',
        shortDescription: 'Gbé apá tirẹ àti apá tiwọn papọ̀ ní àkókò kan náà.',
        headline: 'Gbé ojú ìwòye méjèèjì láìpa ìrírí tirẹ rẹ́',
        intro:
          'Ọ̀pọ̀ ìdádúró máa ń ṣẹlẹ̀ nígbà tí ènìyàn méjì tó ní òye ń ṣàpèjúwe apá ọ̀tọ̀ọ̀tọ̀. Two Truths ń gbé méjèèjì sórí tábìlì pẹ̀lú ìfarabalẹ̀.',
        whenYouWouldUseIt:
          'Lẹ́yìn ìjà tó dákẹ́, tó pẹ́ lọ́jọ́ púpọ̀, tàbí tó jẹ́ kí o rò pé ojú kan ṣoṣo ni ó tọ́.',
      },
      'challenge-me': {
        stage: 'Ojú ìwòye àti àṣàyàn',
        shortDescription: 'Ìbéèrè òótọ́ tí o lè yàn nígbà tí o bá fẹ́ yẹ àwọn èrò rẹ wò.',
        headline: 'Òótọ́ pẹ̀lú ọ̀wọ̀ dípò kí a kàn gbà pẹ̀lú rẹ nígbà gbogbo',
        intro:
          'Àwọn ohun èlò gbogbogbòò máa ń gbèjà ẹni tó kọ́kọ́ kọ̀wé. A gbèrò Challenge Me gẹ́gẹ́ bí àṣàyàn fún ìbéèrè òótọ́ láìsí ìdájọ́.',
        whenYouWouldUseIt:
          'Nígbà tí o bá fura pé o ń dáhùn sí ìtàn àtẹ̀yìnwá dípò ohun tó ṣẹlẹ̀ báyìí.',
      },
      'speak-with-soul': {
        stage: 'Kí àti nígbà',
        shortDescription: 'Àyẹ̀wò ohùn tí a ń gbèrò fún ìgbà tí kíkọ ọ̀rọ̀ bá lọ́ra jù.',
        headline: 'Sọ ọ́ jáde ní ìkọ̀kọ̀ nígbà tí kíkọ̀wé kò rọrùn',
        intro:
          'Nígbà tí àárẹ̀ tàbí ìbànújẹ́ bá wà, títẹ kọ̀ǹpútà lè fi ìnira kún un. A gbèrò Speak with Soul fún ìrònú ohùn pẹ̀lẹ́.',
        whenYouWouldUseIt:
          'Nígbà ìrìn lẹ́yìn alẹ́ líle tàbí ní yàrá ìdákẹ́ láti tú èrò rẹ sílẹ̀.',
      },
      'outcome-feedback': {
        stage: 'Lẹ́yìn',
        shortDescription: 'Ìtẹ̀ kan lẹ́yìn náà láti kíyè sí ohun tó ṣiṣẹ́ gidi.',
        headline: 'Padà wá lọ́jọ́ kejì láti rí ohun tó ràn ọ́ lọ́wọ́ gidi',
        intro:
          'A gbèrò Outcome Feedback gẹ́gẹ́ bí ìtẹ̀wọ́ kan ṣoṣo lẹ́yìn tí ìjíròrò gidi bá ti kọjá.',
        whenYouWouldUseIt:
          'Ní òwúrọ̀ ọjọ́ kejì lẹ́yìn ìjíròrò líle, nígbà tí o lè sọ pẹ̀lú òótọ́ bóyá ìdúró náà ràn ọ́ lọ́wọ́.',
      },
      'relationship-playbook': {
        stage: 'Lẹ́yìn',
        shortDescription: 'Àkọsílẹ̀ ìkọ̀kọ̀ rẹ tí o lè ṣàtúnṣe nípa ìyípo àti ohun tó ń ràn ọ́ lọ́wọ́.',
        headline: 'Ìwé ìtọ́sọ́nà ìkọ̀kọ̀ tí a kọ láti ohun tí o yàn láti pa mọ́ nìkan',
        intro:
          'Ìjà tí ń tún ṣẹlẹ̀ rọrùn láti dá dúró nígbà tí o bá mọ ìbẹ̀rẹ̀ rẹ̀. A gbèrò Relationship Playbook gẹ́gẹ́ bí ìtọ́kasí ìkọ̀kọ̀ rẹ.',
        whenYouWouldUseIt:
          'Nígbàkígbà tí èdèkòyédè kan náà bá tún bẹ̀rẹ̀ tí o fẹ́ rántí ohun tó ṣiṣẹ́ tẹ́lẹ̀.',
      },
    },
    detailLabels: {
      whenToUse: 'Ìgbà tí o máa lò ó',
      howItHelps: 'Bí a ṣe ṣe é láti ṣèrànwọ́',
      exampleMoment: 'Àpẹẹrẹ àkókò ojoojúmọ́',
      situation: 'Àkókò náà',
      usualReaction: 'Ìdáhùn àdáṣe tẹ́lẹ̀',
      steadierMove: 'Ìgbésẹ̀ tó farabalẹ̀ jù',
      boundaries: 'Àṣírí àti ààlà',
      relatedHeading: 'Àwọn ìrírí KooS mìíràn',
      nextStepHeading: 'Wo bí èyí ṣe bá àpẹẹrẹ rẹ mu',
      nextStepBody:
        'Ṣe àyẹ̀wò àpẹẹrẹ ìṣẹ́jú méjì kọ́kọ́ tàbí lọ tààrà sí KooS nígbà tí o bá ṣetán.',
    },
  },
  howItWorks: {
    eyebrow: 'Bí ó ṣe ń ṣiṣẹ́',
    heading: 'A ṣe é fún ìṣẹ́jú-àáyá mẹ́wàá tí ó sábà máa ń pinnu gbogbo alẹ́',
    intro:
      'KooS ń ṣiṣẹ́ ní ìkọ̀kọ̀ fún ẹnìkan ṣoṣo nígbà kan. Kò sí ìpè olólùfẹ́, kò sí pátákó àjọpín, kò sì sí àmì ìṣègùn.',
    exploreProductsCta: 'Ṣàwárí gbogbo ọjà méje',
  },
  safety: {
    eyebrow: 'Ààbò àti ìrànlọ́wọ́',
    heading: 'Nígbà tí ìmọ̀ràn ìbánisọ̀rọ̀ kì í ṣe ìdáhùn tó tọ́',
    intro:
      'A ṣe KooS fún èdèkòyédè ojoojúmọ́ láàárín àwọn àgbàlagbà. Kì í ṣe fún ìlòkulò, ìfipámúni, ìhalẹ̀, tàbí ìbẹ̀rù láti tako. Ààbò ara àti ọkàn rẹ ni àkọ́kọ́ nígbà gbogbo.',
    selectorEyebrow: 'Ìrànlọ́wọ́ nípa orílẹ̀-èdè',
    selectorHeading: 'Wá ìrànlọ́wọ́ ìkọ̀kọ̀ ní orílẹ̀-èdè tí o ń gbé gidi',
    selectorIntro:
      'Èdè kò sọ orílẹ̀-èdè tí o wà fún wa. Yan orílẹ̀-èdè rẹ tàbí lo àtòjọ àgbáyé nísàlẹ̀ fún ìrànlọ́wọ́ ọ̀fẹ́ àti ìkọ̀kọ̀.',
    selectorLabel: 'Yan orílẹ̀-èdè tàbí agbègbè rẹ',
    emergencyLabel: 'Ìpàjáwìrì',
    helplineLabel: 'Ìlà ìrànlọ́wọ́ ìkọ̀kọ̀',
    globalDirectoryNote:
      'Tí orílẹ̀-èdè rẹ kò bá sí níbí, Find A Helpline so ọ́ pọ̀ mọ́ ìrànlọ́wọ́ ọ̀fẹ́ ní orílẹ̀-èdè tó ju 100 lọ.',
    notForAbuseHeading: 'Ìdí tí KooS fi ń fà sẹ́yìn ní ipò àìsí ààbò',
    notForAbuseBody:
      'Mímú ọ̀rọ̀ rẹ rọrùn kò yanjú ìdẹ́rùbà tàbí ìfipámúni. Tí o bá ń bẹ̀rù láti tako, jọ̀wọ́ kan sí ìrànlọ́wọ́ àgbègbè tí a kọ́.',
    countries: SHARED_COUNTRIES,
  },
  pricing: {
    eyebrow: 'Ìdíyelé',
    heading: 'Ọ̀fẹ́ láti bẹ̀rẹ̀, kedere nígbà tí o bá yan sí i',
    intro:
      'Àyẹ̀wò àpẹẹrẹ àti ìrònú ìtọ́sọ́nà lórí ojú-òpó wẹ́ẹ̀bù yìí wà lọ́fẹ̀ẹ́ nígbà gbogbo láìní àkọọ́lẹ̀.',
    freeTitle: 'Ọ̀fẹ́',
    paidTitle: 'Àwọn ètò sísanwó',
  },
  therapists: {
    eyebrow: 'Fún àwọn onímọ̀ ìtọ́jú',
    heading: 'A ṣe é láti dúró lẹ́gbẹ̀ẹ́ ìtọ́jú ọpọlọ, kì í ṣe láti rọ́pò rẹ̀',
    intro:
      'KooS jẹ́ ààyè ìrònú pẹ̀lẹ́ tí kì í ṣe ti ìṣègùn fún àwọn wákàtí láàárín ìpàdé ìtọ́jú.',
  },
  guides: {
    eyebrow: 'Àwọn ìtọ́sọ́nà',
    heading: 'Ìwé kíkà rọrùn fún ìjíròrò líle',
    intro:
      'Àwọn àpilẹ̀kọ kúkúrú lórí ìjà tó ń tún ṣẹlẹ̀, ohùn ìránṣẹ́, dídákẹ́, àti mímọ̀ nígbà tí ààbò ṣe pàtàkì jù.',
    englishArticleNote:
      'Ìtọ́sọ́nà gígùn yìí wà ní èdè Gẹ̀ẹ́sì lọ́wọ́lọ́wọ́ nígbà tí a ń mú ìtumọ̀ Yorùbá sílẹ̀.',
  },
  about: {
    eyebrow: 'Nípa KooS',
    heading: 'Ìrànlọ́wọ́ pẹ̀lẹ́ àti ìkọ̀kọ̀ fún ìbáṣepọ̀ gidi',
    intro:
      `${OPERATOR_NAME} ní Estonia ni ó kọ́ ọ fún àwọn ènìyàn gidi tí wọ́n fẹ́ ìjíròrò tó farabalẹ̀.`,
  },
  ourStory: {
    eyebrow: 'Ìtàn wa',
    heading: 'Ìdí tí a fi ń kọ́ KooS',
    intro:
      'Ọ̀pọ̀ ìṣòro ìbáṣepọ̀ kì í ṣe àìsí ìfẹ́, ṣùgbọ́n ohun tó máa ń ṣẹlẹ̀ ní ìṣẹ́jú-àáyá mẹ́wàá nígbà tí ẹnikẹ́ni kò rò pé a gbọ́ òun.',
  },
  research: {
    eyebrow: 'Ìwádìí',
    heading: 'Tó dá lórí àpẹẹrẹ gidi, tí a wọ̀n pẹ̀lú òótọ́',
    intro:
      'A ń tẹ̀ ohun tí a ń dán wò, ohun tí a kò tíì mọ̀, àti bí a ṣe ń dáàbò bo àṣírí jáde.',
    surveyLanguageNote:
      'Àkíyèsí: ìwádìí àìlórúkọ ní /whatdoyouthink ń lọ lọ́wọ́lọ́wọ́ ní èdè Gẹ̀ẹ́sì láti pa ìfiwéra ìbéèrè mọ́.',
  },
  results: {
    eyebrow: 'Ohun tí àwọn ènìyàn sọ',
    heading: 'Àbájáde òótọ́, kì í ṣe àwọn nọ́ńbà tí a gbé ga',
    intro:
      'A ń pín ohun tí a ń wọ̀n àti ohun tí a ó tẹ̀ jáde nìkan nígbà tí ẹ̀rí gidi bá wà.',
  },
  contact: {
    eyebrow: 'Kàn sí wa',
    heading: 'Bá àwọn tó ń kọ́ KooS sọ̀rọ̀',
    intro:
      'Ìbéèrè nípa àṣírí, àjọṣepọ̀, àwọn onímọ̀ ìtọ́jú, tàbí ìtumọ̀ èdè máa ń tẹ́wọ́gbà nígbà gbogbo.',
  },
  legal: {
    privacyEyebrow: 'Ìlànà àṣírí',
    privacyHeading: 'Àṣírí rẹ, tí a ṣàlàyé kedere',
    termsEyebrow: 'Àwọn òfin lílò',
    termsHeading: 'Òfin tó ṣe kedere láìsí ìyàlẹ́nu',
    legalEnglishNotice:
      'Ọ̀rọ̀ òfin tó ní agbára nísàlẹ̀ wà ní èdè Gẹ̀ẹ́sì (òfin Estonia / EU).',
  },
}

export const PAGES_DICTIONARIES: Record<Locale, PagesDictionary> = {
  en: EN_PAGES,
  es: ES_PAGES,
  pt: PT_PAGES,
  et: ET_PAGES,
  it: IT_PAGES,
  yo: YO_PAGES,
}

export function getPagesDictionary(locale: Locale, pseudo = false): PagesDictionary {
  const dict = PAGES_DICTIONARIES[locale] ?? EN_PAGES
  if (!pseudo) return dict
  const p = (s: string) => maybePseudo(s, true)
  return {
    ...dict,
    common: {
      plannedBadge: p(dict.common.plannedBadge),
      takePatternCheck: p(dict.common.takePatternCheck),
      openApp: p(dict.common.openApp),
      readMore: p(dict.common.readMore),
      backToProducts: p(dict.common.backToProducts),
      backToGuides: p(dict.common.backToGuides),
      languageNoteEnglishOriginal: p(dict.common.languageNoteEnglishOriginal),
    },
    productsHub: {
      ...dict.productsHub,
      eyebrow: p(dict.productsHub.eyebrow),
      heading: p(dict.productsHub.heading),
      intro: p(dict.productsHub.intro),
    },
    safety: {
      ...dict.safety,
      eyebrow: p(dict.safety.eyebrow),
      heading: p(dict.safety.heading),
      intro: p(dict.safety.intro),
    },
  }
}
