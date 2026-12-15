import { DEFAULT_LOCALE, maybePseudo, type Locale } from '@/lib/i18n'

/**
 * Six-language homepage copy dictionary preserving KooS voice, conditional
 * framing for planned features, zero em dashes, zero exclamation marks, and
 * strict `KooS` brand spelling.
 */

export interface HomeDictionary {
  heroEyebrow: string
  heroTitleA: string
  heroTitleB: string
  heroLead: string
  heroCta: string
  heroSecondaryCta: string
  heroPrivacyLine: string
  howEyebrow: string
  howTitle: string
  howLead: string
  howSteps: readonly { step: string; title: string; detail: string }[]
  howReadFull: string
  diffEyebrow: string
  diffTitle: string
  diffLead: string
  diffTabs: {
    challenge: {
      label: string
      kicker: string
      title: string
      body: string
      draftLabel: string
      draftText: string
      promptLabel: string
      promptText: string
    }
    twoTruths: {
      label: string
      kicker: string
      title: string
      body: string
      draftLabel: string
      draftText: string
      promptLabel: string
      promptText: string
    }
    speak: {
      label: string
      kicker: string
      title: string
      body: string
      draftLabel: string
      draftText: string
      promptLabel: string
      promptText: string
    }
    footnote: string
  }
  isIsntEyebrow: string
  isIsntTitle: string
  isColHeading: string
  isntColHeading: string
  isItems: readonly string[]
  isntItems: readonly string[]
  pricingEyebrow: string
  pricingTitle: string
  pricingLead: string
  pricingLink: string
  pricingTiers: readonly { name: string; price: string; note: string }[]
  trustEyebrow: string
  trustTitle: string
  trustPoints: readonly string[]
  trustPrivacyLink: string
  trustSafetyLink: string
  faqEyebrow: string
  faqTitle: string
  faqs: readonly { q: string; a: string }[]
  closingEyebrow: string
  closingTitle: string
  closingBody: string
  closingCta: string
}

export const HOME_DICTIONARIES: Record<Locale, HomeDictionary> = {
  en: {
    heroEyebrow: 'Private relationship reflection · In development',
    heroTitleA: 'Understand your relationship patterns. Change how you respond.',
    heroTitleB: 'Learn how your relationship actually works.',
    heroLead:
      'Do you keep having the same arguments? KooS is being built to help you recognise your communication patterns, understand your reactions and practise healthier ways to handle disagreements. Your partner does not need to join.',
    heroCta: 'Discover your pattern',
    heroSecondaryCta: 'See how it works',
    heroPrivacyLine: 'Free two-minute pattern check · No account required',
    howEyebrow: 'How KooS would work',
    howTitle: 'Five calm steps from tension to clarity',
    howLead:
      'Learn how your relationship actually works by noticing what happens in the moment and checking back afterwards on what truly helped.',
    howSteps: [
      {
        step: '01',
        title: 'Spot your pattern',
        detail:
          'Take the free two-minute pattern check with no account required and see what shows up when you disagree.',
      },
      {
        step: '02',
        title: 'Pause and separate fact from story',
        detail:
          'Planned Reaction Interrupt and Speak with Soul voice reflection would slow the first thirty seconds before a heated reply.',
      },
      {
        step: '03',
        title: 'Pressure-test your view',
        detail:
          'Planned Challenge Me and Two Truths modes would hold both perspectives without automatically agreeing with you.',
      },
      {
        step: '04',
        title: 'Choose your next move',
        detail:
          'Explore six response pathways and planned Before You Send tone checks. You always speak or send in real life.',
      },
      {
        step: '05',
        title: 'Learn what actually worked',
        detail:
          'Planned Outcome Feedback and an editable Relationship Playbook would keep only the approaches that genuinely helped.',
      },
    ],
    howReadFull: 'Read the full five-step journey',
    diffEyebrow: 'Not a generic chatbot',
    diffTitle: 'Calm tools built for honest reflection',
    diffLead:
      'Generic chat tools validate whichever side you present. KooS is being designed to slow the reaction, hold two perspectives, and respect your real boundaries.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Preview · Opt-in pushback',
        title: 'Ask for an honest challenge instead of agreement',
        body: 'Most chatbots agree with whichever story you tell them. Challenge Me is planned as an opt-in mode that would gently test your assumptions before you act.',
        draftLabel: 'Your first draft',
        draftText:
          'They cancelled dinner again because work always comes first and I am an afterthought.',
        promptLabel: 'What a planned challenge prompt would ask',
        promptText:
          'What happened is that dinner was cancelled at 6:30. Feeling like an afterthought is painful, and it is also an assumption. What else might explain tonight, and what do you want to ask for calmly?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Preview · Both perspectives',
        title: 'Hold your side and their possible side together',
        body: 'Two Truths is planned for moments when a disagreement loops because neither side feels heard. Holding two realities at once opens a path beyond winning.',
        draftLabel: 'What may be true for you',
        draftText:
          'When you leave the room mid-sentence, I feel dismissed and end up raising my voice.',
        promptLabel: 'Possible second truth to explore',
        promptText:
          'Walking away might be how they stop themselves from saying something harsh when flooded, not proof that they do not care.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Planned voice reflection flow',
        title: 'Talk it out when typing feels too slow',
        body: 'Speak with Soul is planned as a private voice mode for moments when your chest is tight and talking aloud is easier than typing. Voice support will only launch after dedicated quality testing.',
        draftLabel: 'Spoken thought',
        draftText:
          'I am exhausted from carrying the whole week and snapping before I even mean to.',
        promptLabel: 'Calm reflection prompt',
        promptText:
          'Underneath the frustration is exhaustion and a wish for support. What is one clear request you could share tonight without keeping score?',
      },
      footnote:
        'Concept preview of a planned experience. KooS never contacts your partner or sends anything on your behalf.',
    },
    isIsntEyebrow: 'Honest expectations',
    isIsntTitle: 'What KooS is, and what it is not',
    isColHeading: 'What KooS is being built to be',
    isntColHeading: 'What KooS is not',
    isItems: [
      'A private reflection and coaching aid for one person working on their own responses',
      'Practical support before, during, and after tense conversations',
      'Built around honest challenge, two perspectives, and real-world outcomes',
      'Private by default with clear boundaries and editable records',
    ],
    isntItems: [
      'Not a couples chat app or shared partner dashboard',
      'Not a psychological diagnosis or fixed personality label',
      'Not a partner-monitoring tool or message interceptor',
      'Not therapy, counselling, or an emergency crisis service',
    ],
    pricingEyebrow: 'Transparent early-access preview',
    pricingTitle: 'Free to test during early access, no card required',
    pricingLead:
      'Review the planned membership structure upfront before you ever create an account.',
    pricingLink: 'See full pricing preview',
    pricingTiers: [
      {
        name: 'Free tier',
        price: '€0',
        note: 'Pattern check, core reflection tools, and private early-access testing.',
      },
      {
        name: 'KooS Plus',
        price: '€59/yr or €7.99/mo',
        note: 'Planned full reflection suite, unlimited checks, and editable playbook.',
      },
      {
        name: 'Founding Member',
        price: '€4.99/mo',
        note: 'Planned locked early-supporter rate once paid tiers launch.',
      },
    ],
    trustEyebrow: 'Privacy and trust by design',
    trustTitle:
      'Your relationship journey starts with you. Your reflections remain yours.',
    trustPoints: [
      'Private by default',
      'No partner dashboard',
      'Zero ads or tracking pixels',
      'Never trains public AI models',
      'Export or delete anytime',
    ],
    trustPrivacyLink: 'Read the Privacy and Data Notice',
    trustSafetyLink: 'Safety and crisis support',
    faqEyebrow: 'Common questions',
    faqTitle: 'What people ask before trying KooS',
    faqs: [
      {
        q: 'Does my partner need an account?',
        a: 'No. Everything is designed for one person working privately on their own side. There is no partner dashboard and no invitation required.',
      },
      {
        q: 'Would KooS remember previous conversations?',
        a: 'Only what you choose to keep. The planned Relationship Playbook is designed so you can review, edit, or delete what KooS remembers at any time.',
      },
      {
        q: 'Is KooS therapy or counselling?',
        a: 'No. KooS is not therapy, medical care, or a diagnosis. When human clinical care or safety support is needed, we point clearly toward qualified help.',
      },
      {
        q: 'Is my data private?',
        a: 'Yes. The pattern check stores answers without your name or email, runs zero ad pixels, and never trains public AI models.',
      },
    ],
    closingEyebrow: 'Start privately',
    closingTitle: 'See what shows up when you disagree',
    closingBody:
      'Take the free two-minute pattern check with no account required, see why your pattern matched your answers, and try one private reflection straight away.',
    closingCta: 'Discover your pattern',
  },

  es: {
    heroEyebrow: 'Reflexión privada de pareja · En desarrollo',
    heroTitleA: 'Entiende tus patrones de relación. Cambia cómo respondes.',
    heroTitleB: 'Aprende cómo funciona realmente tu relación.',
    heroLead:
      '¿Siempre tienen las mismas discusiones? KooS se está construyendo para ayudarte a reconocer tus patrones de comunicación, entender tus reacciones y practicar formas más sanas de afrontar los desacuerdos. Tu pareja no necesita unirse.',
    heroCta: 'Descubre tu patrón',
    heroSecondaryCta: 'Ver cómo funciona',
    heroPrivacyLine: 'Test gratuito de dos minutos · Sin crear cuenta',
    howEyebrow: 'Cómo funcionaría KooS',
    howTitle: 'Cinco pasos serenos de la tensión a la claridad',
    howLead:
      'Comprende cómo funciona tu relación observando qué ocurre en el momento tenso y revisando después qué ayudó de verdad.',
    howSteps: [
      {
        step: '01',
        title: 'Identifica tu patrón',
        detail:
          'Haz el test gratuito de dos minutos sin cuenta y observa qué reacción aparece cuando hay un desacuerdo.',
      },
      {
        step: '02',
        title: 'Pausa y separa hecho de historia',
        detail:
          'Reaction Interrupt y Speak with Soul están previstos para frenar los primeros treinta segundos antes de una respuesta impulsiva.',
      },
      {
        step: '03',
        title: 'Pon a prueba tu mirada',
        detail:
          'Challenge Me y Two Truths están previstos para sostener ambas perspectivas sin darte la razón por defecto.',
      },
      {
        step: '04',
        title: 'Elige tu siguiente paso',
        detail:
          'Explora seis caminos de respuesta y el chequeo de tono Before You Send. Siempre decides y envías tú en la vida real.',
      },
      {
        step: '05',
        title: 'Aprende qué funcionó de verdad',
        detail:
          'Outcome Feedback y tu Relationship Playbook editable conservarían solo lo que realmente ayudó.',
      },
    ],
    howReadFull: 'Ver el recorrido completo de cinco pasos',
    diffEyebrow: 'No es un chatbot genérico',
    diffTitle: 'Herramientas serenas para reflexionar con honestidad',
    diffLead:
      'Un chat genérico suele validar cualquier versión que le cuentes. KooS se diseña para frenar la reacción, sostener dos puntos de vista y respetar tus límites.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Vista previa · Contraste opcional',
        title: 'Pide un contraste honesto en lugar de simple acuerdo',
        body: 'La mayoría de los chats te dan la razón automáticamente. Challenge Me está previsto como un modo opcional que pondría a prueba tus suposiciones con respeto.',
        draftLabel: 'Tu primer borrador',
        draftText:
          'Volvió a cancelar la cena porque el trabajo siempre va primero y yo soy lo último.',
        promptLabel: 'Qué preguntaría una propuesta de contraste',
        promptText:
          'El hecho es que la cena se canceló a las 6:30. Sentirte en segundo plano duele, y también es una interpretación. ¿Qué otra explicación podría haber hoy y qué te gustaría pedir con calma?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Vista previa · Dos perspectivas',
        title: 'Sostén tu lado y su posible lado al mismo tiempo',
        body: 'Two Truths está previsto para esos desacuerdos que se repiten porque nadie se siente escuchado.',
        draftLabel: 'Tu lado',
        draftText:
          'Cuando te vas de la habitación a mitad de una frase, me siento ignorado y acabo subiendo la voz.',
        promptLabel: 'Segunda verdad posible para explorar',
        promptText:
          'Salir un momento podría ser su forma de no decir algo hiriente cuando se satura, no una prueba de indiferencia.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Vista previa · Reflexión por voz prevista',
        title: 'Habla en voz alta cuando escribir se hace cuesta arriba',
        body: 'Speak with Soul está previsto como modo privado de voz para momentos de saturación. El soporte de voz solo se lanzará tras pruebas dedicadas de calidad.',
        draftLabel: 'Pensamiento hablado',
        draftText:
          'Estoy agotado de cargar con toda la semana y acabar contestando mal sin querer.',
        promptLabel: 'Pregunta serena de reflexión',
        promptText:
          'Debajo del enfado hay cansancio y necesidad de apoyo. ¿Cuál sería una petición clara que podrías hacer esta noche sin reproches?',
      },
      footnote:
        'Vista previa conceptual de una experiencia prevista. KooS nunca contacta a tu pareja ni envía mensajes por ti.',
    },
    isIsntEyebrow: 'Expectativas claras',
    isIsntTitle: 'Qué es KooS y qué no es',
    isColHeading: 'Para qué se construye KooS',
    isntColHeading: 'Qué no es KooS',
    isItems: [
      'Un apoyo privado de reflexión para una persona que trabaja sus propias respuestas',
      'Ayuda práctica antes, durante y después de conversaciones tensas',
      'Basado en contraste respetuoso, dos miradas y aprendizaje real',
      'Privado por defecto con límites claros y notas editables',
    ],
    isntItems: [
      'No es una app de chat en pareja ni un panel compartido',
      'No es un diagnóstico psicológico ni una etiqueta fija',
      'No es una herramienta para vigilar a tu pareja',
      'No es terapia ni un servicio de emergencias',
    ],
    pricingEyebrow: 'Vista previa transparente de precios',
    pricingTitle: 'Gratis para probar en acceso anticipado, sin tarjeta',
    pricingLead:
      'Conoce la estructura de planes prevista antes de decidir si quieres crear una cuenta.',
    pricingLink: 'Ver vista previa de precios',
    pricingTiers: [
      {
        name: 'Plan gratuito',
        price: '0 €',
        note: 'Test de patrón, reflexión inicial y pruebas privadas de acceso anticipado.',
      },
      {
        name: 'KooS Plus',
        price: '59 €/año o 7,99 €/mes',
        note: 'Conjunto completo previsto de reflexión y cuaderno editable.',
      },
      {
        name: 'Miembro Fundador',
        price: '4,99 €/mes',
        note: 'Tarifa prevista para primeros apoyos cuando se lancen los planes de pago.',
      },
    ],
    trustEyebrow: 'Privacidad y confianza por diseño',
    trustTitle: 'Privado por defecto, construido en la Unión Europea',
    trustPoints: [
      'Privado por defecto',
      'Sin panel de pareja',
      'Cero anuncios ni píxeles de seguimiento',
      'Nunca entrena modelos públicos de IA',
      'Exporta o elimina tus datos en cualquier momento',
    ],
    trustPrivacyLink: 'Leer el Aviso de Privacidad y Datos',
    trustSafetyLink: 'Seguridad y líneas de apoyo',
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Lo que la gente pregunta antes de probar KooS',
    faqs: [
      {
        q: '¿Necesita mi pareja crear una cuenta?',
        a: 'No. Todo está pensado para una sola persona trabajando en privado sus propias respuestas, sin invitaciones ni vistas compartidas.',
      },
      {
        q: '¿Es KooS terapia o diagnóstico?',
        a: 'No. KooS no es terapia, atención médica ni diagnóstico. Cuando hace falta apoyo profesional o de seguridad, lo indicamos con claridad.',
      },
      {
        q: '¿Son privados mis datos?',
        a: 'Sí. El test guarda las respuestas sin tu nombre ni correo, no usa anuncios y nunca entrena modelos públicos de IA.',
      },
    ],
    closingEyebrow: 'Empieza en privado',
    closingTitle: 'Observa qué aparece cuando hay un desacuerdo',
    closingBody:
      'Haz el test gratuito de dos minutos sin cuenta, entiende por qué tus respuestas señalan ese patrón y prueba una reflexión privada ahora mismo.',
    closingCta: 'Descubre tu patrón',
  },

  pt: {
    heroEyebrow: 'Reflexão privada sobre relações · Em desenvolvimento',
    heroTitleA: 'Compreende os padrões da tua relação. Muda como respondes.',
    heroTitleB: 'Aprende como a tua relação funciona na prática.',
    heroLead:
      'Têm sempre as mesmas discussões? O KooS está a ser criado para te ajudar a reconhecer os teus padrões de comunicação, perceber as tuas reações e praticar formas mais saudáveis de lidar com os desacordos. A tua cara-metade não precisa de entrar.',
    heroCta: 'Descobre o teu padrão',
    heroSecondaryCta: 'Ver como funciona',
    heroPrivacyLine: 'Teste gratuito de dois minutos · Sem criar conta',
    howEyebrow: 'Como a KooS funcionaria',
    howTitle: 'Cinco passos calmos da tensão até à clareza',
    howLead:
      'Nota o que acontece no momento difícil e revê depois o que realmente ajudou na conversa.',
    howSteps: [
      {
        step: '01',
        title: 'Identifica o teu padrão',
        detail:
          'Faz o teste gratuito de dois minutos sem conta e vê que reação costuma surgir nos desacordos.',
      },
      {
        step: '02',
        title: 'Pausa e separa facto de interpretação',
        detail:
          'Reaction Interrupt e Speak with Soul estão planeados para abrandar os primeiros trinta segundos antes de uma resposta a quente.',
      },
      {
        step: '03',
        title: 'Testa a tua perspetiva',
        detail:
          'Challenge Me e Two Truths estão planeados para segurar os dois lados sem concordar automaticamente contigo.',
      },
      {
        step: '04',
        title: 'Escolhe o próximo passo',
        detail:
          'Explora seis caminhos de resposta e a verificação de tom Before You Send. És sempre tu quem age na vida real.',
      },
      {
        step: '05',
        title: 'Aprende o que realmente resultou',
        detail:
          'Outcome Feedback e o teu Relationship Playbook editável guardariam apenas o que funcionou de facto.',
      },
    ],
    howReadFull: 'Ver o percurso completo em cinco passos',
    diffEyebrow: 'Não é um chatbot genérico',
    diffTitle: 'Ferramentas calmas criadas para reflexão honesta',
    diffLead:
      'Chats genéricos tendem a validar qualquer lado que lhes apresentes. A KooS está a ser desenhada para abrandar a reação e considerar duas perspetivas.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Pré-visualização · Contraponto opcional',
        title: 'Pede um contraponto honesto em vez de concordância automática',
        body: 'Challenge Me está planeado como um modo opcional para testar suposições com respeito antes de responder.',
        draftLabel: 'O teu primeiro rascunho',
        draftText:
          'Voltou a cancelar o jantar porque o trabalho vem sempre primeiro e eu fico para segundo plano.',
        promptLabel: 'O que uma pergunta planeada proporia',
        promptText:
          'O facto é que o jantar foi cancelado às 18:30. Sentir-te em segundo plano dói, mas também é uma conclusão. O que mais pode explicar esta noite e o que gostarias de pedir com calma?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Pré-visualização · Duas perspetivas',
        title: 'Segura o teu lado e o possível lado da outra pessoa',
        body: 'Two Truths está planeado para momentos em que a conversa entra em ciclo porque ninguém se sente ouvido.',
        draftLabel: 'O teu lado',
        draftText:
          'Quando sais da sala a meio da frase, sinto-me ignorado e acabo por levantar a voz.',
        promptLabel: 'Segunda verdade possível a explorar',
        promptText:
          'Sair por instantes pode ser a forma de evitar dizer algo duro sob pressão, e não sinal de indiferença.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Pré-visualização · Reflexão por voz planeada',
        title: 'Fala em voz alta quando escrever parece demasiado lento',
        body: 'Speak with Soul está planeado como modo privado de voz para momentos de cansaço. Só será lançado após testes dedicados de qualidade.',
        draftLabel: 'Pensamento falado',
        draftText:
          'Estou exausto de carregar a semana toda e acabar por responder mal sem querer.',
        promptLabel: 'Convite calmo de reflexão',
        promptText:
          'Por baixo da frustração há cansaço e vontade de apoio. Que pedido simples e claro poderias fazer hoje sem acusações?',
      },
      footnote:
        'Pré-visualização conceptual de uma experiência planeada. A KooS nunca contacta ninguém nem envia mensagens por ti.',
    },
    isIsntEyebrow: 'Expectativas honestas',
    isIsntTitle: 'O que a KooS é, e o que não é',
    isColHeading: 'Para que a KooS está a ser construída',
    isntColHeading: 'O que a KooS não é',
    isItems: [
      'Um apoio privado de reflexão para uma pessoa trabalhar as suas próprias respostas',
      'Apoio prático antes, durante e depois de conversas difíceis',
      'Focado em contraponto respeitoso, duas perspetivas e resultados reais',
      'Privado por definição, com limites claros e notas editáveis',
    ],
    isntItems: [
      'Não é uma app de conversa a dois nem painel partilhado',
      'Não é um diagnóstico psicológico nem um rótulo fixo',
      'Não é uma ferramenta para vigiar a outra pessoa',
      'Não é terapia nem serviço de emergência',
    ],
    pricingEyebrow: 'Pré-visualização transparente de preços',
    pricingTitle: 'Gratuito para testar no acesso antecipado, sem cartão',
    pricingLead:
      'Conhece a estrutura planeada antes de decidires criar conta.',
    pricingLink: 'Ver pré-visualização de preços',
    pricingTiers: [
      {
        name: 'Plano gratuito',
        price: '0 €',
        note: 'Teste de padrão, ferramentas essenciais de reflexão e acesso antecipado.',
      },
      {
        name: 'KooS Plus',
        price: '59 €/ano ou 7,99 €/mês',
        note: 'Conjunto completo planeado de reflexão e guia editável.',
      },
      {
        name: 'Membro Fundador',
        price: '4,99 €/mês',
        note: 'Tarifa planeada para os primeiros apoiantes quando os planos pagos lançarem.',
      },
    ],
    trustEyebrow: 'Privacidade e confiança desde a base',
    trustTitle: 'Privado por definição, construído na União Europeia',
    trustPoints: [
      'Privado por definição',
      'Sem painel partilhado',
      'Zero anúncios ou píxeis de rastreio',
      'Nunca treina modelos públicos de IA',
      'Exporta ou apaga a qualquer momento',
    ],
    trustPrivacyLink: 'Ler o Aviso de Privacidade e Dados',
    trustSafetyLink: 'Segurança e linhas de apoio',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'O que as pessoas perguntam antes de experimentar a KooS',
    faqs: [
      {
        q: 'A outra pessoa precisa de criar conta?',
        a: 'Não. Tudo é desenhado para uma pessoa trabalhar em privado nas suas próprias respostas, sem convites obrigatórios.',
      },
      {
        q: 'A KooS é terapia ou diagnóstico?',
        a: 'Não. A KooS não é terapia, cuidados médicos nem diagnóstico. Quando é necessário apoio humano qualificado, indicamo-lo claramente.',
      },
      {
        q: 'Os meus dados são privados?',
        a: 'Sim. O teste guarda respostas sem nome nem email, sem anúncios e nunca treina modelos públicos de IA.',
      },
    ],
    closingEyebrow: 'Começa em privado',
    closingTitle: 'Vê o que aparece quando há um desacordo',
    closingBody:
      'Faz o teste gratuito de dois minutos sem conta, vê porque o resultado corresponde às tuas respostas e experimenta uma reflexão privada agora.',
    closingCta: 'Descobre o teu padrão',
  },

  et: {
    heroEyebrow: 'Privaatne suhtereflektsioon · Arendamisel',
    heroTitleA: 'Mõista oma suhte mustreid. Muuda seda, kuidas reageerid.',
    heroTitleB: 'Õpi tundma, kuidas sinu suhe tegelikult toimib.',
    heroLead:
      'Kas teil korduvad samad tülid? KooSi ehitatakse selleks, et aidata sul märgata oma suhtlusmustreid, mõista oma reaktsioone ja harjutada tervislikumaid viise lahkarvamustega toimetulekuks. Sinu partner ei pea liituma.',
    heroCta: 'Avasta oma muster',
    heroSecondaryCta: 'Vaata, kuidas see töötab',
    heroPrivacyLine: 'Tasuta kaheminutiline mustritest · Kontot pole vaja',
    howEyebrow: 'Kuidas KooS töötaks',
    howTitle: 'Viis rahulikku sammu pingest selguseni',
    howLead:
      'Märka, mis juhtub keerulisel hetkel, ja vaata hiljem järele, mis päriselt aitas.',
    howSteps: [
      {
        step: '01',
        title: 'Märka oma mustrit',
        detail:
          'Tee tasuta kaheminutiline mustritest ilma kontota ja näe, mis erimeelsuste ajal esile kerkib.',
      },
      {
        step: '02',
        title: 'Tee paus ja erista fakt loost',
        detail:
          'Kavandatud Reaction Interrupt ja Speak with Soul aitaksid aeglustada esimesi sekundeid enne teravat vastust.',
      },
      {
        step: '03',
        title: 'Pane oma vaatenurk proovile',
        detail:
          'Kavandatud Challenge Me ja Two Truths aitaksid hoida mõlemat poolt ilma sinuga automaatselt nõustumata.',
      },
      {
        step: '04',
        title: 'Vali järgmine samm',
        detail:
          'Uuri kuut vastamisviisi ja kavandatud Before You Send toonichekki. Päris elus tegutsed alati sina ise.',
      },
      {
        step: '05',
        title: 'Õpi, mis tegelikult töötas',
        detail:
          'Kavandatud Outcome Feedback ja muudetav Relationship Playbook hoiaksid alles vaid selle, mis päriselt aitas.',
      },
    ],
    howReadFull: 'Loe kogu viiesammulist teekonda',
    diffEyebrow: 'Mitte tavaline vestlusrobot',
    diffTitle: 'Rahulikud tööriistad ausaks refleksiooniks',
    diffLead:
      'Tavalised vestlusrobotid kiidavad heaks selle loo, mille neile räägid. KooSi kavandatakse aitama sul hoogu maha võtta ja näha kahte vaatenurka.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Eelvaade · Valikuline vastuargument',
        title: 'Küsi ausat peegeldust automaatse nõustumise asemel',
        body: 'Challenge Me on kavandatud valikulise režiimina, mis aitaks rahulikult sinu eeldusi läbi katsuda.',
        draftLabel: 'Sinu esimene mustand',
        draftText:
          'Ta tühistas jälle õhtusöögi, sest töö on alati tähtsam ja mina olen viimane.',
        promptLabel: 'Mida kavandatud väljakutse küsiks',
        promptText:
          'Fakt on see, et õhtusöök tühistati kell 18.30. Tunne, et oled tagaplaanil, teeb haiget, kuid see on ka tõlgendus. Mis veel võiks täna toimuda ja mida sooviksid rahulikult paluda?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Eelvaade · Kaks vaatenurka',
        title: 'Hoia enda poolt ja teise võimalikku poolt korraga',
        body: 'Two Truths on kavandatud hetkedeks, kus vaidlus kordub, sest kumbki ei tunne end kuulduna.',
        draftLabel: 'Sinu pool',
        draftText:
          'Kui sa keset lauset toast lahkud, tunnen end kõrvalejäetuna ja tõstan häält.',
        promptLabel: 'Teine võimalik vaatenurk',
        promptText:
          'Eemale astumine võib olla tema viis vältida ülekuumenenult haavavaid sõnu, mitte märk hoolimatusest.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Eelvaade · Kavandatud häälreflektsioon',
        title: 'Räägi välja, kui kirjutamine tundub liiga aeglane',
        body: 'Speak with Soul on kavandatud privaatseks häälrežiimiks. Hääletugi lisandub alles pärast põhjalikku kvaliteedikontrolli.',
        draftLabel: 'Valjult öeldud mõte',
        draftText:
          'Olen kogu nädala koormast nii väsinud, et nähvan juba enne, kui arugi saan.',
        promptLabel: 'Rahulik peegeldusküsimus',
        promptText:
          'Ärrituse all on väsimus ja soov toe järele. Milline oleks üks selge palve, mida saaksid täna õhtul rahulikult jagada?',
      },
      footnote:
        'Kavandatud kogemuse kontseptsiooni eelvaade. KooS ei võta kunagi sinu partneriga ühendust ega saada sõnumeid sinu eest.',
    },
    isIsntEyebrow: 'Selged ootused',
    isIsntTitle: 'Mis KooS on ja mis see ei ole',
    isColHeading: 'Milleks KooSi ehitatakse',
    isntColHeading: 'Mis KooS ei ole',
    isItems: [
      'Privaatne refleksiooni- ja juhendamistööriist ühele inimesele oma reaktsioonide mõistmiseks',
      'Praktiline tugi enne pingelist vestlust, selle ajal ja pärast seda',
      'Üles ehitatud ausale peegeldusele, kahele vaatenurgale ja päris tulemustele',
      'Vaikimisi privaatne, selgete piiride ja muudetavate märkmetega',
    ],
    isntItems: [
      'Ei ole paaride vestlusäpp ega jagatud partneri töölaud',
      'Ei ole psühholoogiline diagnoos ega püsiv silt',
      'Ei ole partneri jälgimise tööriist',
      'Ei ole teraapia ega kriisiabiteenus',
    ],
    pricingEyebrow: 'Läbipaistev varajase ligipääsu eelvaade',
    pricingTitle: 'Varajases ligipääsus tasuta testimiseks, kaarti pole vaja',
    pricingLead:
      'Tutvu kavandatud pakettidega enne, kui otsustad konto luua.',
    pricingLink: 'Vaata kogu hinnakirja eelvaadet',
    pricingTiers: [
      {
        name: 'Tasuta tase',
        price: '0 €',
        note: 'Mustritest, põhireflektsioon ja privaatne varajane testimine.',
      },
      {
        name: 'KooS Plus',
        price: '59 €/aasta või 7,99 €/kuu',
        note: 'Kavandatud täielik refleksioonikomplekt ja muudetav tegevusjuhend.',
      },
      {
        name: 'Asutajaliige',
        price: '4,99 €/kuu',
        note: 'Kavandatud soodushind varajastele toetajatele tasuliste pakettide avamisel.',
      },
    ],
    trustEyebrow: 'Privaatsus ja usaldus algusest peale',
    trustTitle: 'Vaikimisi privaatne, loodud Euroopa Liidus',
    trustPoints: [
      'Vaikimisi privaatne',
      'Partneri töölauda ei ole',
      'Null reklaami ja jälgimispikslit',
      'Ei treeni kunagi avalikke tehisintellekti mudeleid',
      'Ekspordi või kustuta igal ajal',
    ],
    trustPrivacyLink: 'Loe privaatsus- ja andmeteadet',
    trustSafetyLink: 'Turvalisus ja kriisiabi',
    faqEyebrow: 'Korduma kippuvad küsimused',
    faqTitle: 'Mida küsitakse enne KooSi proovimist',
    faqs: [
      {
        q: 'Kas minu partneril peab olema konto?',
        a: 'Ei. Kõik on loodud ühele inimesele privaatselt oma reaktsioonidega töötamiseks, ilma jagatud vaate või kutseteta.',
      },
      {
        q: 'Kas KooS on teraapia või diagnoos?',
        a: 'Ei. KooS ei ole teraapia, meditsiiniline abi ega diagnoos. Kui olukord vajab inimspetsialisti või kriisiabi, suuname sinna selgelt.',
      },
      {
        q: 'Kas minu andmed on privaatsed?',
        a: 'Jah. Mustritest salvestab vastused ilma nime ja e-postita, reklaamipiksleid ei kasutata ning andmeid ei kasutata avalike AI mudelite treenimiseks.',
      },
    ],
    closingEyebrow: 'Alusta privaatselt',
    closingTitle: 'Vaata, mis kerkib esile erimeelsuste ajal',
    closingBody:
      'Tee tasuta kaheminutiline mustritest ilma kontota, näe, kuidas vastused tulemuse kujundasid, ja proovi kohe üht privaatset harjutust.',
    closingCta: 'Avasta oma muster',
  },

  it: {
    heroEyebrow: 'Riflessione privata di coppia · In sviluppo',
    heroTitleA: 'Comprendi gli schemi della tua relazione. Cambia come rispondi.',
    heroTitleB: 'Scopri come funziona davvero la tua relazione.',
    heroLead:
      'Litigate sempre per le stesse cose? KooS è in costruzione per aiutarti a riconoscere i tuoi schemi di comunicazione, capire le tue reazioni e allenare modi più sani di affrontare i disaccordi. Il tuo partner non deve iscriversi.',
    heroCta: 'Scopri il tuo schema',
    heroSecondaryCta: 'Scopri come funziona',
    heroPrivacyLine: 'Test gratuito di due minuti · Nessun account richiesto',
    howEyebrow: 'Come funzionerebbe KooS',
    howTitle: 'Cinque passi calmi dalla tensione alla chiarezza',
    howLead:
      'Osserva ciò che accade nel momento difficile e verifica dopo cosa ha aiutato davvero.',
    howSteps: [
      {
        step: '01',
        title: 'Riconosci il tuo schema',
        detail:
          'Completa il test gratuito di due minuti senza account per vedere cosa emerge quando c’è un disaccordo.',
      },
      {
        step: '02',
        title: 'Fermati e separa i fatti dalla storia',
        detail:
          'Reaction Interrupt e Speak with Soul sono previsti per rallentare i primi trenta secondi prima di una risposta impulsiva.',
      },
      {
        step: '03',
        title: 'Metti alla prova la tua prospettiva',
        detail:
          'Challenge Me e Two Truths sono previsti per tenere insieme due punti di vista senza darti ragione in automatico.',
      },
      {
        step: '04',
        title: 'Scegli la tua prossima mossa',
        detail:
          'Esplora sei vie di risposta e il controllo del tono Before You Send. Nella vita reale agisci sempre tu.',
      },
      {
        step: '05',
        title: 'Impara cosa ha funzionato davvero',
        detail:
          'Outcome Feedback e il tuo Relationship Playbook modificabile salverebbero solo ciò che ha aiutato davvero.',
      },
    ],
    howReadFull: 'Leggi l’intero percorso in cinque passi',
    diffEyebrow: 'Non un chatbot generico',
    diffTitle: 'Strumenti calmi pensati per una riflessione onesta',
    diffLead:
      'I chatbot generici tendono a confermare qualsiasi versione racconti. KooS nasce per rallentare la reazione, tenere due prospettive e rispettare i tuoi confini.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Anteprima · Confronto facoltativo',
        title: 'Chiedi un confronto onesto invece di consenso automatico',
        body: 'Challenge Me è previsto come modalità su richiesta per verificare con rispetto le tue ipotesi prima di agire.',
        draftLabel: 'La tua prima bozza',
        draftText:
          'Ha annullato di nuovo la cena perché il lavoro viene sempre prima e io resto all’ultimo posto.',
        promptLabel: 'Cosa chiederebbe il confronto previsto',
        promptText:
          'Il fatto è che la cena è stata annullata alle 18:30. Sentirsi all’ultimo posto fa male, ma è anche un’interpretazione. Cos’altro potrebbe spiegare stasera e cosa vorresti chiedere con calma?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Anteprima · Due prospettive',
        title: 'Tieni insieme il tuo lato e il possibile lato dell’altro',
        body: 'Two Truths è previsto per i disaccordi che si ripetono perché nessuno si sente ascoltato.',
        draftLabel: 'Il tuo lato',
        draftText:
          'Quando esci dalla stanza a metà frase, mi sento ignorato e finisco per alzare la voce.',
        promptLabel: 'Seconda verità possibile da esplorare',
        promptText:
          'Allontanarsi un momento potrebbe essere il suo modo di evitare parole dure sotto pressione, non indifferenza.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Anteprima · Riflessione vocale prevista',
        title: 'Parla ad alta voce quando scrivere sembra troppo lento',
        body: 'Speak with Soul è previsto come modalità vocale privata per i momenti di stanchezza. Arriverà solo dopo test di qualità dedicati.',
        draftLabel: 'Pensiero a voce',
        draftText:
          'Sono esausto di reggere tutta la settimana e finisco per rispondere male senza volerlo.',
        promptLabel: 'Spunto di riflessione calmo',
        promptText:
          'Sotto la frustrazione ci sono stanchezza e bisogno di supporto. Qual è una richiesta chiara che potresti condividere stasera con calma?',
      },
      footnote:
        'Anteprima concettuale di un’esperienza prevista. KooS non contatta mai il partner né invia messaggi al posto tuo.',
    },
    isIsntEyebrow: 'Aspettative trasparenti',
    isIsntTitle: 'Cos’è KooS e cosa non è',
    isColHeading: 'Per cosa viene costruito KooS',
    isntColHeading: 'Cosa non è KooS',
    isItems: [
      'Un aiuto privato di riflessione per una sola persona che lavora sulle proprie risposte',
      'Supporto pratico prima, durante e dopo conversazioni tese',
      'Basato su confronto rispettoso, due prospettive ed esiti reali',
      'Privato per impostazione predefinita, con confini chiari e note modificabili',
    ],
    isntItems: [
      'Non è una chat di coppia né una dashboard condivisa',
      'Non è una diagnosi psicologica né un’etichetta fissa',
      'Non è uno strumento per monitorare il partner',
      'Non è terapia né un servizio di emergenza',
    ],
    pricingEyebrow: 'Anteprima trasparente dei prezzi',
    pricingTitle: 'Gratuito da provare in accesso anticipato, nessuna carta richiesta',
    pricingLead:
      'Esplora la struttura prevista prima di decidere se creare un account.',
    pricingLink: 'Vedi l’anteprima completa dei prezzi',
    pricingTiers: [
      {
        name: 'Piano gratuito',
        price: '0 €',
        note: 'Test dello schema, riflessione di base e accesso anticipato privato.',
      },
      {
        name: 'KooS Plus',
        price: '59 €/anno o 7,99 €/mese',
        note: 'Suite completa prevista di riflessione e manuale modificabile.',
      },
      {
        name: 'Membro Fondatore',
        price: '4,99 €/mese',
        note: 'Tariffa prevista per i primi sostenitori al lancio dei piani a pagamento.',
      },
    ],
    trustEyebrow: 'Privacy e fiducia fin dal design',
    trustTitle: 'Privato per impostazione predefinita, costruito nell’Unione Europea',
    trustPoints: [
      'Privato per impostazione predefinita',
      'Nessuna dashboard per il partner',
      'Zero pubblicità o pixel di tracciamento',
      'Non addestra mai modelli AI pubblici',
      'Esporta o elimina in qualsiasi momento',
    ],
    trustPrivacyLink: 'Leggi l’Informativa su Privacy e Dati',
    trustSafetyLink: 'Sicurezza e supporto in crisi',
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Cosa chiedono le persone prima di provare KooS',
    faqs: [
      {
        q: 'Il mio partner deve creare un account?',
        a: 'No. Tutto è progettato per una persona che lavora in privato sulle proprie risposte, senza inviti né visualizzazioni condivise.',
      },
      {
        q: 'KooS è terapia o diagnosi?',
        a: 'No. KooS non è terapia, assistenza medica né diagnosi. Quando serve aiuto clinico o di sicurezza, indirizziamo chiaramente a risorse qualificate.',
      },
      {
        q: 'I miei dati sono privati?',
        a: 'Sì. Il test salva le risposte senza nome né email, senza pubblicità e non addestra mai modelli AI pubblici.',
      },
    ],
    closingEyebrow: 'Inizia in privato',
    closingTitle: 'Osserva cosa emerge durante un disaccordo',
    closingBody:
      'Completa il test gratuito di due minuti senza account, scopri perché il risultato rispecchia le tue risposte e prova subito una riflessione privata.',
    closingCta: 'Scopri il tuo schema',
  },

  yo: {
    heroEyebrow: 'Ìṣàròyé àdáni nípa ìbáṣepọ̀ · A ń kọ́ ọ lọ́wọ́',
    heroTitleA: 'Mọ ìlànà ìbáṣepọ̀ rẹ. Yí bí o ṣe ń dáhùn padà.',
    heroTitleB: 'Kọ́ bí ìbáṣepọ̀ rẹ ṣe ń ṣiṣẹ́ gan-an.',
    heroLead:
      'Ṣé ìjà kan náà ni ẹ máa ń jà? À ń kọ́ KooS láti ràn ọ́ lọ́wọ́ láti mọ ìlànà ìbáṣepọ̀ rẹ, láti ní òye ìhuwàsí rẹ, àti láti ṣe àṣà tí ó dára jù nígbà aáwọ̀. Olólùfẹ́ rẹ kò nílò láti darapọ̀ mọ́ ọ.',
    heroCta: 'Mọ ìṣesí rẹ',
    heroSecondaryCta: 'Wo bí ó ṣe ń ṣiṣẹ́',
    heroPrivacyLine: 'Ìdánwò ìṣẹ́jú méjì ọ̀fẹ́ · Kò nílò àkọọ́lẹ̀',
    howEyebrow: 'Bí KooS ṣe máa ṣiṣẹ́',
    howTitle: 'Ìgbésẹ̀ márùn-ún láti inú ìdààmú sí òye kedere',
    howLead:
      'Ṣàkíyèsí ohun tó máa ń ṣẹlẹ̀ ní àsìkò ìjà, kí o sì tún padà wo ohun tó ṣiṣẹ́ lẹ́yìn náà.',
    howSteps: [
      {
        step: '01',
        title: 'Mọ ìṣesí rẹ',
        detail:
          'Ṣe ìdánwò ìṣẹ́jú méjì ọ̀fẹ́ láìnílò àkọọ́lẹ̀ kí o sì rí ohun tó máa ń hàn nígbà àìgbọ́ra-ẹni-yé.',
      },
      {
        step: '02',
        title: 'Dáwọ́ dúró kí o sì ya òtítọ́ sọ́tọ̀',
        detail:
          'Reaction Interrupt àti Speak with Soul ni a ń kọ́ láti fa ìṣẹ́jú-àáyá ọgbọ̀n àkọ́kọ́ lọ́ra ṣáájú ìdáhùn ìbínú.',
      },
      {
        step: '03',
        title: 'Ṣàyẹ̀wò ojú-ìwòye rẹ',
        detail:
          'Challenge Me àti Two Truths ni a ń kọ́ láti gbé ẹ̀gbẹ́ méjèèjì yẹ̀wò láìjẹ́ pé ó kàn ń gbà fún ọ lásán.',
      },
      {
        step: '04',
        title: 'Yan ìgbésẹ̀ tó kàn',
        detail:
          'Ṣàwárí ọ̀nà ìdáhùn mẹ́fà àti àyẹ̀wò ohùn Before You Send. Ìwọ fúnra rẹ ni o máa ń sọ̀rọ̀ tàbí fi ìránṣẹ́ ránṣẹ́.',
      },
      {
        step: '05',
        title: 'Kọ́ ohun tó ṣiṣẹ́ gan-an',
        detail:
          'Outcome Feedback àti Relationship Playbook tí o lè ṣàtúnṣe yóò tọ́jú àwọn ọ̀nà tó ṣiṣẹ́ nìkan.',
      },
    ],
    howReadFull: 'Ka gbogbo ìrìn-àjò ìgbésẹ̀ márùn-ún',
    diffEyebrow: 'Kì í ṣe ìbánisọ̀rọ̀ ẹ̀rọ lásán',
    diffTitle: 'Àwọn irinṣẹ́ ìtùnú fún ìṣàròyé òtítọ́',
    diffLead:
      'Ọ̀pọ̀ ìbánisọ̀rọ̀ ẹ̀rọ lásán máa ń gbà fún ẹ̀gbẹ́ tó o bá sọ fún un. A ń ṣe KooS láti dín ìyára ìdáhùn kù, gbé ojú-ìwòye méjì yẹ̀wò, kí ó sì bọ̀wọ̀ fún ààlà rẹ.',
    diffTabs: {
      challenge: {
        label: 'Challenge Me',
        kicker: 'Àwòkọ́ṣe · Ìpèníjà tí o bá yàn',
        title: 'Béèrè fún àyẹ̀wò òtítọ́ dípò ìfọwọ́sí lásán',
        body: 'Challenge Me jẹ́ ọ̀nà tí o lè yàn fúnra rẹ láti ṣàyẹ̀wò àwọn èrò rẹ pẹ̀lú ọ̀wọ̀ ṣáájú kí o tó gbé ìgbésẹ̀.',
        draftLabel: 'Àkọsílẹ̀ àkọ́kọ́ rẹ',
        draftText:
          'Wọ́n tún fagilé oúnjẹ alẹ́ torí iṣẹ́ máa ń wà ní ipò àkọ́kọ́, èmi sì jẹ́ ẹni ìkẹyìn.',
        promptLabel: 'Ohun tí ìbéèrè àyẹ̀wò lè béèrè',
        promptText:
          'Òtítọ́ ni pé oúnjẹ alẹ́ parí ní 6:30. Rírò pé o wà ní ipò ìkẹyìn dùn ní ọkàn, ṣùgbọ́n èrò ni. Kí ni ohun mìíràn tó lè ṣẹlẹ̀ lónìí, kí ni o sì fẹ́ béèrè pẹ̀lú ìtùnú?',
      },
      twoTruths: {
        label: 'Two Truths',
        kicker: 'Àwòkọ́ṣe · Ojú-ìwòye méjì',
        title: 'Wo ẹ̀gbẹ́ rẹ àti ẹ̀gbẹ́ tí ẹnìkejì rẹ lè ní papọ̀',
        body: 'Two Truths wà fún àwọn àsìkò tí ìjà ń tún ara rẹ̀ ṣe torí kò sí ẹni tí ó rò pé a gbọ́ ti òun.',
        draftLabel: 'Ẹ̀gbẹ́ rẹ',
        draftText:
          'Nígbà tí o bá jáde kúrò ní yàrá lọ́wọ́ tí mo ń sọ̀rọ̀, mo máa ń rò pé o kò ka ọ̀rọ̀ mi sí, mo sì máa ń gbé ohùn mi sókè.',
        promptLabel: 'Òtítọ́ kejì tó ṣeé ṣe láti ṣàyẹ̀wò',
        promptText:
          'Jíjáde fún ìṣẹ́jú díẹ̀ lè jẹ́ ọ̀nà rẹ̀ láti má ṣe sọ ọ̀rọ̀ tó lè pa ọkàn lára nígbà tí ara bá gbóná, kì í ṣe àìbìkítà.',
      },
      speak: {
        label: 'Speak with Soul',
        kicker: 'Àwòkọ́ṣe · Ìṣàròyé ohùn tí a ń kọ́',
        title: 'Sọ̀rọ̀ jáde nígbà tí kíkọ ọ̀rọ̀ bá lọ́ra jù',
        body: 'Speak with Soul jẹ́ ọ̀nà ohùn àdáni tí a ń kọ́. Ohùn yóò ṣí lẹ́yìn tí a bá parí ìdánwò dídára tó péye.',
        draftLabel: 'Èrò tí a sọ jáde',
        draftText:
          'Àárẹ̀ gbogbo ọ̀sẹ̀ ti mú mi títí mo fi ń dáhùn pẹ̀lú ìbínú kí n tó mọ̀.',
        promptLabel: 'Ìbéèrè ìṣàròyé pẹ̀lú ìtùnú',
        promptText:
          'Nísàlẹ̀ ìbínú náà ni àárẹ̀ àti ìfẹ́ fún ìrànlọ́wọ́ wà. Ìbéèrè kan pàtó wo ni o lè sọ lálẹ́ yìí láìsí ẹ̀sùn?',
      },
      footnote:
        'Àwòkọ́ṣe irinṣẹ́ tí a ń kọ́. KooS kì í bá olólùfẹ́ rẹ sọ̀rọ̀, kò sì ní fi ìránṣẹ́ ránṣẹ́ fún ọ.',
    },
    isIsntEyebrow: 'Ìfojúsọ́nà òtítọ́',
    isIsntTitle: 'Ohun tí KooS jẹ́, àti ohun tí kì í ṣe',
    isColHeading: 'Ohun tí a ń kọ́ KooS fún',
    isntColHeading: 'Ohun tí KooS kì í ṣe',
    isItems: [
      'Ìrànlọ́wọ́ ìṣàròyé àdáni fún ẹnìkan tó ń ṣiṣẹ́ lórí ìdáhùn tirẹ̀',
      'Àtìlẹ́yìn tó wúlò ṣáájú, ní àárín àti lẹ́yìn ìbánisọ̀rọ̀ tó le',
      'Ti kọ́ lórí àyẹ̀wò òtítọ́, ojú-ìwòye méjì àti ohun tó ṣiṣẹ́ ní ìgbésí ayé',
      'Àṣírí àti ìpamọ́ láti ìbẹ̀rẹ̀ pẹ̀lú àwọn ààlà tó ṣe kedere',
    ],
    isntItems: [
      'Kì í ṣe ààpù ìbánisọ̀rọ̀ tọkọtaya tàbí ojú-ewé àjọpín',
      'Kì í ṣe àyẹ̀wò àìsàn ọpọlọ tàbí àmì ìdámọ̀ títí láé',
      'Kì í ṣe irinṣẹ́ láti ṣọ́ ẹnìkejì rẹ',
      'Kì í ṣe ìtọ́jú oníṣègùn tàbí iṣẹ́ pàjáwìrì',
    ],
    pricingEyebrow: 'Àwòkọ́ṣe ìdíyelé tó ṣe kedere',
    pricingTitle: 'Ọ̀fẹ́ láti dán wò ní àsìkò ìdánwò àkọ́kọ́, kò nílò káàdì',
    pricingLead:
      'Wo ètò ìdíyelé tí a ń pèsè ṣáájú kí o tó pinnu láti ṣí àkọọ́lẹ̀.',
    pricingLink: 'Wo gbogbo àwòkọ́ṣe ìdíyelé',
    pricingTiers: [
      {
        name: 'Ìpele Ọ̀fẹ́',
        price: '€0',
        note: 'Ìdánwò ìṣesí, àwọn irinṣẹ́ ìṣàròyé àkọ́kọ́ àti ìdánwò àdáni.',
      },
      {
        name: 'KooS Plus',
        price: '€59/ọdún tàbí €7.99/oṣù',
        note: 'Àkójọ ìṣàròyé kíkún tí a ń kọ́ àti ìwé ìlànà tí o lè ṣàtúnṣe.',
      },
      {
        name: 'Ọmọ Ẹgbẹ́ Ìpilẹ̀',
        price: '€4.99/oṣù',
        note: 'Ìdíyelé ìdúróṣinṣin fún àwọn olùtìlẹ́yìn àkọ́kọ́ nígbà tí ìpele owó bá ṣí.',
      },
    ],
    trustEyebrow: 'Àṣírí àti ìgbẹ́kẹ̀lé láti ìpìlẹ̀',
    trustTitle: 'Àdáni láti ìbẹ̀rẹ̀, tí a kọ́ ní European Union',
    trustPoints: [
      'Àdáni láti ìbẹ̀rẹ̀',
      'Kò sí ojú-ewé fún olólùfẹ́',
      'Kò sí ìpolówó tàbí ìtọpinpin',
      'Kò lo dátà rẹ láti kọ́ AI gbogboogbò',
      'Gba jáde tàbí pa rẹ́ nígbàkígbà',
    ],
    trustPrivacyLink: 'Ka Ìfitónilétí Àṣírí àti Dátà',
    trustSafetyLink: 'Ààbò àti ìrànlọ́wọ́ pàjáwìrì',
    faqEyebrow: 'Àwọn ìbéèrè tó wọ́pọ̀',
    faqTitle: 'Ohun tí àwọn ènìyàn máa ń béèrè ṣáájú lílo KooS',
    faqs: [
      {
        q: 'Ṣé olólùfẹ́ mi nílò àkọọ́lẹ̀?',
        a: 'Rárá. Gbogbo rẹ̀ wà fún ẹnìkan tó ń ṣiṣẹ́ ní àṣírí lórí ìdáhùn tirẹ̀, láìsí ojú-ewé àjọpín tàbí ìpè.',
      },
      {
        q: 'Ṣé KooS jẹ́ ìtọ́jú oníṣègùn tàbí àyẹ̀wò àìsàn?',
        a: 'Rárá. KooS kì í ṣe ìtọ́jú oníṣègùn tàbí àyẹ̀wò àìsàn. Nígbà tí ìrànlọ́wọ́ onímọ̀ tàbí ààbò bá pọndandan, a máa ń tọ́ka sí i kedere.',
      },
      {
        q: 'Ṣé dátà mi wà ní àṣírí?',
        a: 'Bẹ́ẹ̀ ni. Ìdánwò náà máa ń tọ́jú ìdáhùn láìsí orúkọ tàbí ímeèlì rẹ, kò sí ìpolówó, kò sì lo dátà fún AI gbogboogbò.',
      },
    ],
    closingEyebrow: 'Bẹ̀rẹ̀ ní àṣírí',
    closingTitle: 'Rí ohun tó máa ń hàn nígbà àìgbọ́ra-ẹni-yé',
    closingBody:
      'Ṣe ìdánwò ìṣẹ́jú méjì ọ̀fẹ́ láìnílò àkọọ́lẹ̀, rí ìdí tí èsì rẹ fi bá ìdáhùn rẹ mu, kí o sì dán ìṣàròyé àdáni kan wò lẹ́sẹ̀kẹsẹ̀.',
    closingCta: 'Mọ ìṣesí rẹ',
  },
}

export function getHomeDictionary(
  locale: Locale,
  pseudo = false,
): HomeDictionary {
  const base = HOME_DICTIONARIES[locale] ?? HOME_DICTIONARIES[DEFAULT_LOCALE]
  if (!pseudo) return base
  const p = (s: string) => maybePseudo(s, true)
  return {
    ...base,
    heroTitleA: p(base.heroTitleA),
    heroTitleB: p(base.heroTitleB),
    heroLead: p(base.heroLead),
    heroCta: p(base.heroCta),
    heroSecondaryCta: p(base.heroSecondaryCta),
    howTitle: p(base.howTitle),
    diffTitle: p(base.diffTitle),
    closingTitle: p(base.closingTitle),
    closingCta: p(base.closingCta),
  }
}
