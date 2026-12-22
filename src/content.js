// All site copy, French (default) and English.
// French: Québec French, always « tu ». Never: guaranteed returns or financing,
// get-rich-quick, risk-free, no money down, passive-income or yearly income promises.

export const content = {
  fr: {
    nav: {
      home: 'Accueil',
      program: 'Programme',
      community: 'Communauté privée',
      events: 'Conférences',
      about: 'À propos',
      members: 'Espace membre',
      cta: 'Réserve un appel',
      lang: 'EN',
      langLabel: 'Switch to English',
      menu: 'Menu',
    },
    footer: {
      tagline: 'Éducation en investissement immobilier. Montréal, Québec.',
      explore: 'Explorer',
      follow: 'Suivre',
      disclaimer:
        "Bâtisseur offre de la formation en investissement immobilier. Rien sur ce site n'est un conseil financier, juridique ou fiscal, ni une garantie de rendement ou de financement.",
      rights: 'Tous droits réservés.',
    },
    home: {
      eyebrow: 'Éducation en investissement immobilier · Montréal',
      title: ['Ton premier immeuble peut te ', 'propulser', '… ou te bloquer pendant 5 ans.'],
      lead:
        "Bâtisseur t'aide à acheter ton premier immeuble à revenus, ou ton prochain, avec un plan clair : financement, analyse, structure.",
      ctaPrimary: 'Découvre le Blueprint',
      ctaSecondary: 'Calcule ton Score Bâtisseur',
      stats: [
        { value: '175', label: 'participants à la conférence du 4 octobre 2026' },
        { value: '2', label: 'conférences gratuites à Montréal en 2026' },
        { value: '250+', label: 'membres dans la communauté privée Bâtisseur' },
      ],
      idea: {
        kicker: "L'idée centrale",
        title: 'Les banques financent des structures, pas des immeubles.',
        body: [
          'La plupart des gens cherchent le deal en premier. Ils trouvent un plex, font une offre, puis découvrent que le financement bloque.',
          "Chez Bâtisseur, on commence par la structure : ta qualification, ton capital, ton plan. Ensuite, les immeubles.",
        ],
        punch: ['Même propriété.', 'Structure différente.', 'Réponse complètement différente.'],
      },
      audience: {
        kicker: 'Pour qui',
        title: 'Deux points de départ. Le même besoin : un plan clair.',
        items: [
          {
            tag: 'Premier achat',
            title: 'Tu veux acheter ton premier immeuble à revenus',
            body: "Tu as un revenu stable, un peu d'épargne, et tu te demandes par où commencer. On te montre les vraies étapes d'un premier duplex ou triplex.",
          },
          {
            tag: 'Prochain achat',
            title: 'Tu es déjà propriétaire et tu prépares le prochain',
            body: "Avant d'ajouter une propriété, regarde la structure de ton projet. Le prochain immeuble mérite un plan aussi clair que le premier.",
          },
        ],
      },
      method: {
        kicker: 'Ce que tu apprends',
        title: 'Le concret, pas la théorie.',
        items: [
          { n: '01', title: 'Financement', body: 'Comprendre ce que la banque regarde, avant que le financement te bloque.' },
          { n: '02', title: 'Analyse', body: 'Évaluer un plex : revenus, dépenses, capital nécessaire.' },
          { n: '03', title: 'Planification', body: 'Bâtir ton plan d’investissement sur le long terme, pas un deal à la fois.' },
          { n: '04', title: 'Erreurs à éviter', body: 'Ce qui fait perdre des années aux premiers acheteurs, et comment l’éviter.' },
        ],
      },
      path: {
        kicker: 'Le parcours Bâtisseur',
        title: 'Quatre étapes, à ton rythme.',
        items: [
          {
            step: 'Étape 1',
            title: 'Le Score Bâtisseur',
            body: 'Un calculateur de plex gratuit : cashflow, capital nécessaire, combien de plex tu peux te permettre.',
            cta: 'Calcule ton score',
            link: 'calculator',
          },
          {
            step: 'Étape 2',
            title: 'La communauté privée Bâtisseur',
            body: 'Un espace réservé aux membres pour apprendre quoi acheter, quoi éviter et comment structurer ton premier immeuble.',
            cta: 'Demande ton accès',
            link: 'bookCall',
          },
          {
            step: 'Étape 3',
            title: 'Les conférences Bâtisseur',
            body: 'Une journée gratuite, en personne, à Montréal. Tu poses tes questions face à face.',
            cta: 'Voir les conférences',
            to: '/conferences',
          },
          {
            step: 'Étape 4',
            title: 'Bâtisseur Blueprint',
            body: 'Le programme : un plan étape par étape, de la qualification bancaire à ton 5e immeuble.',
            cta: 'Découvre le programme',
            to: '/programme',
          },
        ],
      },
      community: {
        kicker: 'Communauté privée',
        title: 'La communauté Bâtisseur',
        body: 'Apprends quoi acheter, quoi éviter et comment structurer ton premier immeuble. Un espace réservé aux membres, créé par Serujan Kaneshalingam.',
        points: ['Accès réservé aux membres', 'Plus de 250 membres', 'L’équipe te guide pour y accéder'],
        cta: 'Demande ton accès',
        badge: 'Privée',
      },
      beliefs: {
        kicker: 'Ce qu’on croit',
        title: 'Quatre idées qui guident tout ce qu’on enseigne.',
        items: [
          'Les banques financent des structures, pas des immeubles.',
          'Ton premier immeuble détermine tout ce qui suit.',
          'Commence par la structure, pas par les deals.',
          'Comprends le financement avant qu’il te bloque.',
        ],
      },
      score: {
        kicker: 'Outil gratuit',
        title: 'Combien de plex peux-tu te permettre?',
        body: 'Entre tes chiffres dans Le Score Bâtisseur et vois ton cashflow, le capital nécessaire et ce que ton budget permet, avant de parler à une banque.',
        cta: 'Calcule ton Score Bâtisseur',
        points: ['Cashflow', 'Capital nécessaire', 'Nombre de plex'],
      },
      testimonials: {
        kicker: 'Témoignages',
        title: 'Ils étaient à la conférence. Écoute-les.',
        lead: 'Des participants de nos conférences à Montréal racontent ce qu’ils en ont retiré, dans leurs mots.',
        placeholder: 'Vidéo témoignage',
        prev: 'Témoignage précédent',
        next: 'Témoignage suivant',
      },
      proof: {
        title: 'Bâtisseur en chiffres',
        items: [
          { value: '175', label: 'participants à la conférence du 4 octobre 2026' },
          { value: '300', label: 'places à la conférence Niveau 1 Bâtisseur du 28 février 2026' },
          { value: '250+', label: 'membres dans la communauté privée Bâtisseur' },
          { value: '7', label: 'témoignages vidéo de participants' },
        ],
      },
      founder: {
        kicker: 'Ton formateur',
        name: 'Serujan Kaneshalingam',
        role: 'Fondateur de Bâtisseur',
        body: [
          'Serujan a fondé Bâtisseur pour une raison simple : trop de gens achètent leur premier immeuble sans plan, et restent bloqués des années.',
          'Il a créé la communauté privée Bâtisseur et anime les conférences Bâtisseur à Montréal, avec une approche directe : la structure d’abord, les immeubles ensuite.',
        ],
        quote: 'Les banques financent des structures, pas des immeubles.',
        cta: 'Découvre son histoire',
        badge: 'Fondateur · Bâtisseur',
        card: 'Créateur de Niveau 1 Bâtisseur',
      },
      faq: {
        kicker: 'Questions fréquentes',
        title: 'Avant de te lancer.',
        items: [
          {
            q: "J'ai jamais investi. Est-ce que c'est pour moi?",
            a: 'Oui. Le Niveau 1 Bâtisseur est pensé pour les débutants. Le Blueprint va jusqu’au 5e immeuble, donc il sert aussi aux propriétaires qui préparent leur prochain achat.',
          },
          {
            q: "J'ai pas encore assez d'argent pour acheter.",
            a: 'C’est souvent le meilleur moment pour bâtir ta structure : comprendre ta qualification et le capital nécessaire avant de chercher un immeuble. Le Score Bâtisseur est un bon point de départ.',
          },
          {
            q: 'Est-ce que je vais apprendre quelque chose de concret?',
            a: 'C’est le but. On parle des vraies étapes d’un premier duplex ou triplex : financement, évaluation d’une propriété, planification et erreurs à éviter.',
          },
          {
            q: 'Combien faut-il de mise de fonds pour acheter un plex?',
            a: 'Ça dépend du nombre de logements, de si tu habites l’immeuble et de ton dossier. Les règles changent entre un duplex, un triplex et un 5 logements et plus. On t’aide à calculer ce qui s’applique à ta situation avant de chercher.',
          },
          {
            q: 'Duplex ou triplex : lequel choisir comme premier immeuble?',
            a: 'Il n’y a pas de bonne réponse universelle. Ça dépend de ton budget, de si tu veux y habiter et du cashflow visé. On t’apprend à comparer les deux avec les bons chiffres.',
          },
          {
            q: 'Comment rejoindre la communauté privée Bâtisseur?',
            a: 'L’accès est réservé aux membres. Remplis le formulaire de contact : l’équipe Bâtisseur te revient avec les détails et la prochaine étape pour toi.',
          },
          {
            q: 'Les conférences sont vraiment gratuites?',
            a: 'Oui, gratuites, avec inscription. On y présente aussi le Bâtisseur Blueprint pour ceux qui veulent aller plus loin. Tu décides ensuite, sans obligation.',
          },
          {
            q: 'Est-ce que Bâtisseur garantit un financement ou un rendement?',
            a: 'Non. Personne ne peut garantir ça honnêtement. On t’apprend à comprendre les chiffres et à préparer ton dossier pour prendre de meilleures décisions.',
          },
        ],
      },
      final: {
        title: 'Ton prochain immeuble commence par un plan.',
        body: 'Parle avec l’équipe Bâtisseur et vois si le Blueprint est fait pour toi.',
        cta: 'Réserve un appel',
      },
    },
    program: {
      eyebrow: 'Programme pour acheter ton premier plex',
      title: 'Bâtisseur Blueprint',
      lead: 'Un plan étape par étape, de la qualification bancaire à ton 5e immeuble.',
      cta: 'Réserve un appel',
      ctaSecondary: 'Calcule ton score d’abord',
      why: {
        kicker: 'Pourquoi un Blueprint',
        title: 'Commence par la structure, pas par les deals.',
        body: 'Un premier immeuble acheté sans plan peut bloquer le deuxième pendant des années. Le Blueprint te donne l’ordre des étapes, pour que chaque achat prépare le suivant.',
      },
      phases: {
        kicker: 'Le parcours',
        title: 'De la banque au 5e immeuble.',
        items: [
          { n: '01', title: 'Qualification et structure', body: 'Comprendre ce que la banque finance et préparer ton dossier.' },
          { n: '02', title: 'Analyse et prospection', body: 'Trouver et évaluer des plex avec les bons chiffres.' },
          { n: '03', title: 'Première acquisition', body: 'Passer de l’analyse à l’achat, étape par étape.' },
          { n: '04', title: 'Prochaine acquisition', body: 'Utiliser ton premier immeuble pour préparer le suivant, jusqu’au 5e.' },
        ],
      },
      included: {
        kicker: 'Ce qui est inclus',
        title: 'Ce que tu reçois.',
        items: [
          'Le plan étape par étape, de la qualification bancaire à ton 5e immeuble',
          'Les outils Bâtisseur, dont Le Score Bâtisseur',
        ],
      },
      who: {
        kicker: 'Pour qui',
        yes: {
          title: 'C’est pour toi si…',
          items: [
            'Tu veux acheter ton premier duplex ou triplex avec un plan clair',
            'Tu es propriétaire et tu prépares ton prochain achat',
            'Tu veux comprendre le financement avant de faire une offre',
          ],
        },
        no: {
          title: 'Ce n’est pas pour toi si…',
          items: [
            'Tu cherches une façon de t’enrichir vite',
            'Tu veux acheter sans regarder les chiffres',
            'Tu veux qu’on te garantisse un rendement',
          ],
        },
      },
      deposit: {
        title: 'Comment rejoindre le Blueprint',
        body: 'Le programme est présenté à nos conférences et lors d’un appel avec l’équipe. Un dépôt de 500 $ réserve ta place.',
        cta: 'Réserve un appel',
      },
    },
    events: {
      eyebrow: 'Conférences immobilières gratuites à Montréal',
      title: ['Apprends en personne. ', 'Repars avec un plan.'],
      lead: 'Nos conférences gratuites à Montréal te montrent comment acheter un premier immeuble à revenus : financement, évaluation, planification et erreurs à éviter. En personne, avec tes questions.',
      primary: 'Avertis-moi de la prochaine date',
      secondary: 'Parle avec l’équipe',
      heroAlt: 'Serujan Kaneshalingam sur scène à une conférence Bâtisseur',
      stats: [
        { value: '2', label: 'conférences gratuites à Montréal en 2026' },
        { value: '300', label: 'places au Niveau 1 Bâtisseur, février 2026' },
        { value: '175', label: 'participants à la conférence d’octobre 2026' },
        { value: '4', label: 'Bâtisseurs reconnus sur scène en octobre' },
      ],
      film: {
        kicker: 'En vidéo',
        title: ['Vis l’ambiance ', 'd’une conférence Bâtisseur.'],
        lead: 'Une salle pleine, des conférenciers sur scène et des participants qui repartent avec un plan. 1 min 21 s.',
        play: 'Lire la vidéo',
        label: 'Vidéo des conférences Bâtisseur à Montréal',
      },
      cases: {
        kicker: 'Études de cas',
        title: ['Deux conférences. ', 'Une même approche.'],
        lead: 'Chaque conférence suit le même fil : comprendre le financement, analyser un immeuble avec les bons chiffres et bâtir un plan.',
        covered: 'Au programme',
        items: [
          {
            tag: 'Mini-conférence · Gratuit',
            date: '28 février 2026',
            name: 'Niveau 1 Bâtisseur',
            place: '2, rue de la Commune Ouest, Montréal',
            body: 'Une journée complète pour comprendre les vraies étapes d’un premier duplex ou triplex, du financement à l’analyse.',
            metrics: [{ value: '300', label: 'places' }, { value: '10 h–17 h', label: 'une journée complète' }],
            points: ['Ce que la banque regarde avant de financer', 'Évaluer un plex avec les bons chiffres', 'Les erreurs qui font perdre des années'],
            img: 'serujan-walking.jpg',
            alt: 'Serujan Kaneshalingam sur scène',
          },
          {
            tag: 'Conférence · Gratuit',
            date: '4 octobre 2026',
            name: 'Conférence Bâtisseur',
            place: '417, rue Berri, Montréal',
            body: 'Une salle pleine de futurs investisseurs et de propriétaires, des questions en personne, et des membres reconnus sur scène pour leur progression.',
            metrics: [{ value: '175', label: 'participants' }, { value: '4', label: 'prix remis sur scène' }],
            points: ['Financement et structure de projet', 'Planifier son premier et son prochain immeuble', 'Reconnaissance des membres sur scène'],
            img: 'serujan-seated.jpg',
            alt: 'Serujan Kaneshalingam assis sur scène',
          },
        ],
      },
      awards: {
        kicker: 'Reconnus sur scène',
        title: ['Des Bâtisseurs ', 'qui avancent.'],
        lead: 'À la conférence du 4 octobre 2026, Serujan a remis des prix à des membres pour souligner leur progression.',
        items: [
          { img: 'award-premier-plex.jpg', club: 'Bâtisseur Club', title: '1er plex', sub: 'Premier immeuble' },
          { img: 'award-capital-100k.jpg', club: 'Bâtisseur Club Capital', title: '100 K$ +', sub: 'Capital mobilisé' },
          { img: 'award-capital-200k.jpg', club: 'Bâtisseur Club Capital', title: '200 000 $ +', sub: 'Capital mobilisé' },
          { img: 'award-transformation.jpg', club: 'Prix spécial', title: 'Transformation financière', sub: 'Une nouvelle liberté de manœuvre' },
        ],
        note: 'Résultats individuels de membres. Ils ne sont ni garantis ni typiques : chaque projet dépend de ta situation.',
      },
      next: {
        kicker: 'Prochaine conférence',
        title: 'La date sera annoncée bientôt.',
        body: 'Laisse ton nom pour être averti en premier quand les inscriptions ouvrent.',
        cta: 'Avertis-moi',
      },
      leave: {
        kicker: 'Ce que tu en retires',
        items: [
          'Les vraies étapes d’un premier duplex ou triplex',
          'Ce que la banque regarde avant de financer',
          'Comment évaluer un immeuble avec les bons chiffres',
          'Les erreurs qui font perdre des années',
        ],
      },
    },
    about: {
      eyebrow: 'À propos de Bâtisseur',
      title: 'Bâtisseur donne aux futurs investisseurs la clarté pour passer à l’action.',
      lead: 'On t’aide à acheter ton premier immeuble à revenus et à bâtir ta richesse à long terme, avec les connaissances, la clarté et la confiance qu’il faut.',
      founder: {
        kicker: 'Le fondateur',
        name: 'Serujan Kaneshalingam',
        role: 'Fondateur, Bâtisseur',
        bio: '[BIO DE SERUJAN À CONFIRMER : parcours, années en immobilier, nombre de portes]',
        photo: 'Photo de Serujan',
      },
      values: {
        kicker: 'Notre façon de faire',
        items: [
          { title: 'Concret', body: 'Les vraies étapes, avec de vrais chiffres. Pas de théorie pour la théorie.' },
          { title: 'Réaliste', body: 'Pas de promesses de rendement. Juste ce qu’il faut pour décider avec confiance.' },
          { title: 'Axé sur l’action', body: 'Tu repars avec un plan, pas seulement de l’inspiration.' },
        ],
      },
    },
  },

  en: {
    nav: {
      home: 'Home',
      program: 'Program',
      community: 'Private community',
      events: 'Conferences',
      about: 'About',
      members: 'Member area',
      cta: 'Book a call',
      lang: 'FR',
      langLabel: 'Passer en français',
      menu: 'Menu',
    },
    footer: {
      tagline: 'Real estate investment education. Montréal, Québec.',
      explore: 'Explore',
      follow: 'Follow',
      disclaimer:
        'Bâtisseur provides real estate investment education. Nothing on this site is financial, legal or tax advice, or a guarantee of returns or financing.',
      rights: 'All rights reserved.',
    },
    home: {
      eyebrow: 'Real estate investment education · Montréal',
      title: ['Your first property can ', 'launch you', '… or hold you back for 5 years.'],
      lead:
        'Bâtisseur helps you buy your first income property, or your next one, with a clear plan: financing, analysis, structure.',
      ctaPrimary: 'Discover the Blueprint',
      ctaSecondary: 'Get your Score Bâtisseur',
      stats: [
        { value: '175', label: 'attendees at the October 4, 2026 conference' },
        { value: '2', label: 'free conferences in Montréal in 2026' },
        { value: '250+', label: 'members in the Bâtisseur private community' },
      ],
      idea: {
        kicker: 'The core idea',
        title: 'Banks finance structures, not buildings.',
        body: [
          'Most people look for the deal first. They find a plex, make an offer, then discover the financing won’t go through.',
          'At Bâtisseur, we start with the structure: your qualification, your capital, your plan. Then the properties.',
        ],
        punch: ['Same property.', 'Different structure.', 'Completely different answer.'],
      },
      audience: {
        kicker: 'Who it’s for',
        title: 'Two starting points. One need: a clear plan.',
        items: [
          {
            tag: 'First purchase',
            title: 'You want to buy your first income property',
            body: 'You have a stable income, some savings, and you’re not sure where to start. We show you the real steps of a first duplex or triplex.',
          },
          {
            tag: 'Next purchase',
            title: 'You already own and you’re planning the next one',
            body: 'Before adding a property, look at the structure of your project. Your next building deserves a plan as clear as your first.',
          },
        ],
      },
      method: {
        kicker: 'What you learn',
        title: 'Practical steps, not theory.',
        items: [
          { n: '01', title: 'Financing', body: 'Understand what the bank looks at, before financing holds you back.' },
          { n: '02', title: 'Analysis', body: 'Evaluate a plex: income, expenses, capital needed.' },
          { n: '03', title: 'Planning', body: 'Build a long-term investment plan, not one deal at a time.' },
          { n: '04', title: 'Mistakes to avoid', body: 'What costs first-time buyers years, and how to avoid it.' },
        ],
      },
      path: {
        kicker: 'The Bâtisseur path',
        title: 'Four steps, at your own pace.',
        items: [
          {
            step: 'Step 1',
            title: 'Le Score Bâtisseur',
            body: 'A free plex calculator: cash flow, capital needed, how many plexes you can afford.',
            cta: 'Get your score',
            link: 'calculator',
          },
          {
            step: 'Step 2',
            title: 'The Bâtisseur private community',
            body: 'A members-only space to learn what to buy, what to avoid and how to structure your first property.',
            cta: 'Request access',
            link: 'bookCall',
          },
          {
            step: 'Step 3',
            title: 'Bâtisseur conferences',
            body: 'A free, in-person day in Montréal. Ask your questions face to face.',
            cta: 'See conferences',
            to: '/conferences',
          },
          {
            step: 'Step 4',
            title: 'Bâtisseur Blueprint',
            body: 'The program: a step-by-step plan, from bank qualification to your 5th property.',
            cta: 'Discover the program',
            to: '/programme',
          },
        ],
      },
      community: {
        kicker: 'Private community',
        title: 'The Bâtisseur community',
        body: 'Learn what to buy, what to avoid and how to structure your first property. A members-only space created by Serujan Kaneshalingam.',
        points: ['Members-only access', 'More than 250 members', 'Our team guides you to join'],
        cta: 'Request access',
        badge: 'Private',
      },
      beliefs: {
        kicker: 'What we believe',
        title: 'Four ideas behind everything we teach.',
        items: [
          'Banks finance structures, not buildings.',
          'Your first property shapes everything that follows.',
          'Start with the structure, not the deals.',
          'Understand financing before it holds you back.',
        ],
      },
      score: {
        kicker: 'Free tool',
        title: 'How many plexes can you afford?',
        body: 'Enter your numbers in Le Score Bâtisseur and see your cash flow, the capital you need and what your budget allows, before you talk to a bank.',
        cta: 'Get your Score Bâtisseur',
        points: ['Cash flow', 'Capital needed', 'Number of plexes'],
      },
      testimonials: {
        kicker: 'Testimonials',
        title: 'They were at the conference. Hear it from them.',
        lead: 'Attendees of our Montréal conferences share what they took away, in their own words (in French).',
        placeholder: 'Video testimonial',
        prev: 'Previous testimonial',
        next: 'Next testimonial',
      },
      proof: {
        title: 'Bâtisseur by the numbers',
        items: [
          { value: '175', label: 'attendees at the October 4, 2026 conference' },
          { value: '300', label: 'seats at the Niveau 1 Bâtisseur conference, February 28, 2026' },
          { value: '250+', label: 'members in the Bâtisseur private community' },
          { value: '7', label: 'video testimonials from attendees' },
        ],
      },
      founder: {
        kicker: 'Your trainer',
        name: 'Serujan Kaneshalingam',
        role: 'Founder of Bâtisseur',
        body: [
          'Serujan founded Bâtisseur for a simple reason: too many people buy their first property without a plan, and stay stuck for years.',
          'He created the Bâtisseur private community and leads the Bâtisseur conferences in Montréal, with a direct approach: structure first, properties second.',
        ],
        quote: 'Banks finance structures, not buildings.',
        cta: 'Read his story',
        badge: 'Founder · Bâtisseur',
        card: 'Creator of Niveau 1 Bâtisseur',
      },
      faq: {
        kicker: 'FAQ',
        title: 'Before you start.',
        items: [
          {
            q: 'I’ve never invested. Is this for me?',
            a: 'Yes. Niveau 1 Bâtisseur is built for beginners. The Blueprint goes up to your 5th property, so it also serves owners planning their next purchase.',
          },
          {
            q: 'I don’t have enough money to buy yet.',
            a: 'That’s often the best time to build your structure: understand your qualification and the capital you need before looking at properties. Le Score Bâtisseur is a good place to start.',
          },
          {
            q: 'Will I learn something practical?',
            a: 'That’s the point. We cover the real steps of a first duplex or triplex: financing, evaluating a property, planning and mistakes to avoid.',
          },
          {
            q: 'How much down payment do I need to buy a plex?',
            a: 'It depends on the number of units, whether you live in the building and your file. The rules differ between a duplex, a triplex and 5+ units. We help you work out what applies to your situation before you start looking.',
          },
          {
            q: 'Duplex or triplex: which should be my first property?',
            a: 'There is no universal answer. It depends on your budget, whether you want to live there and the cash flow you aim for. We teach you to compare both with the right numbers.',
          },
          {
            q: 'How do I join the Bâtisseur private community?',
            a: 'Access is for members only. Fill out the contact form and the Bâtisseur team will get back to you with the details and your next step.',
          },
          {
            q: 'Are the conferences really free?',
            a: 'Yes, free with registration. We also present the Bâtisseur Blueprint for those who want to go further. You decide afterwards, with no obligation.',
          },
          {
            q: 'Do you guarantee financing or returns?',
            a: 'No. Nobody can honestly guarantee that. We teach you to understand the numbers and prepare your file so you make better decisions.',
          },
        ],
      },
      final: {
        title: 'Your next property starts with a plan.',
        body: 'Talk with the Bâtisseur team and see if the Blueprint is right for you.',
        cta: 'Book a call',
      },
    },
    program: {
      eyebrow: 'Program to buy your first plex',
      title: 'Bâtisseur Blueprint',
      lead: 'A step-by-step plan, from bank qualification to your 5th property.',
      cta: 'Book a call',
      ctaSecondary: 'Get your score first',
      why: {
        kicker: 'Why a Blueprint',
        title: 'Start with the structure, not the deals.',
        body: 'A first property bought without a plan can block the second one for years. The Blueprint gives you the order of the steps, so each purchase sets up the next.',
      },
      phases: {
        kicker: 'The path',
        title: 'From the bank to your 5th property.',
        items: [
          { n: '01', title: 'Qualification and structure', body: 'Understand what the bank finances and prepare your file.' },
          { n: '02', title: 'Analysis and prospecting', body: 'Find and evaluate plexes with the right numbers.' },
          { n: '03', title: 'First acquisition', body: 'Go from analysis to purchase, step by step.' },
          { n: '04', title: 'Next acquisition', body: 'Use your first property to set up the next, up to your 5th.' },
        ],
      },
      included: {
        kicker: 'What’s included',
        title: 'What you get.',
        items: [
          'The step-by-step plan, from bank qualification to your 5th property',
          'Bâtisseur tools, including Le Score Bâtisseur',
        ],
      },
      who: {
        kicker: 'Who it’s for',
        yes: {
          title: 'It’s for you if…',
          items: [
            'You want to buy your first duplex or triplex with a clear plan',
            'You already own and you’re planning your next purchase',
            'You want to understand financing before making an offer',
          ],
        },
        no: {
          title: 'It’s not for you if…',
          items: [
            'You’re looking for a way to get rich fast',
            'You want to buy without looking at the numbers',
            'You want someone to guarantee your returns',
          ],
        },
      },
      deposit: {
        title: 'How to join the Blueprint',
        body: 'The program is presented at our conferences and on a call with the team. A $500 deposit secures your spot.',
        cta: 'Book a call',
      },
    },
    events: {
      eyebrow: 'Free real estate conferences in Montréal',
      title: ['Learn in person. ', 'Leave with a plan.'],
      lead: 'Our free conferences in Montréal show you how to buy a first income property: financing, evaluation, planning and mistakes to avoid. In person, with your questions.',
      primary: 'Notify me of the next date',
      secondary: 'Talk to our team',
      heroAlt: 'Serujan Kaneshalingam on stage at a Bâtisseur conference',
      stats: [
        { value: '2', label: 'free conferences in Montréal in 2026' },
        { value: '300', label: 'seats at Niveau 1 Bâtisseur, February 2026' },
        { value: '175', label: 'attendees at the October 2026 conference' },
        { value: '4', label: 'members recognized on stage in October' },
      ],
      film: {
        kicker: 'On video',
        title: ['Feel the energy ', 'of a Bâtisseur conference.'],
        lead: 'A full room, speakers on stage and attendees leaving with a plan. 1 min 21 s (in French).',
        play: 'Play the video',
        label: 'Video of the Bâtisseur conferences in Montréal',
      },
      cases: {
        kicker: 'Case studies',
        title: ['Two conferences. ', 'One approach.'],
        lead: 'Each conference follows the same thread: understand financing, analyze a property with the right numbers and build a plan.',
        covered: 'On the agenda',
        items: [
          {
            tag: 'Mini-conference · Free',
            date: 'February 28, 2026',
            name: 'Niveau 1 Bâtisseur',
            place: '2 De la Commune St W, Montréal',
            body: 'A full day to understand the real steps of a first duplex or triplex, from financing to analysis.',
            metrics: [{ value: '300', label: 'seats' }, { value: '10–5', label: 'a full day' }],
            points: ['What the bank looks at before financing', 'Evaluating a plex with the right numbers', 'The mistakes that cost people years'],
            img: 'serujan-walking.jpg',
            alt: 'Serujan Kaneshalingam on stage',
          },
          {
            tag: 'Conference · Free',
            date: 'October 4, 2026',
            name: 'Bâtisseur Conference',
            place: '417 Berri St, Montréal',
            body: 'A room full of future investors and owners, questions asked in person, and members recognized on stage for their progress.',
            metrics: [{ value: '175', label: 'attendees' }, { value: '4', label: 'awards on stage' }],
            points: ['Financing and project structure', 'Planning your first and next property', 'Member recognition on stage'],
            img: 'serujan-seated.jpg',
            alt: 'Serujan Kaneshalingam seated on stage',
          },
        ],
      },
      awards: {
        kicker: 'Recognized on stage',
        title: ['Builders ', 'moving forward.'],
        lead: 'At the October 4, 2026 conference, Serujan presented awards to members to recognize their progress.',
        items: [
          { img: 'award-premier-plex.jpg', club: 'Bâtisseur Club', title: '1st plex', sub: 'First property' },
          { img: 'award-capital-100k.jpg', club: 'Bâtisseur Club Capital', title: '$100K +', sub: 'Capital raised' },
          { img: 'award-capital-200k.jpg', club: 'Bâtisseur Club Capital', title: '$200,000 +', sub: 'Capital raised' },
          { img: 'award-transformation.jpg', club: 'Special award', title: 'Financial transformation', sub: 'A new freedom to move' },
        ],
        note: 'Individual member results. They are neither guaranteed nor typical: every project depends on your situation.',
      },
      next: {
        kicker: 'Next conference',
        title: 'The date will be announced soon.',
        body: 'Leave your name to be the first to know when registration opens.',
        cta: 'Notify me',
      },
      leave: {
        kicker: 'What you leave with',
        items: [
          'The real steps of a first duplex or triplex',
          'What the bank looks at before financing',
          'How to evaluate a property with the right numbers',
          'The mistakes that cost people years',
        ],
      },
    },
    about: {
      eyebrow: 'About Bâtisseur',
      title: 'Bâtisseur gives aspiring investors the clarity to take action.',
      lead: 'We help you buy your first income property and build long-term wealth, with the knowledge, clarity and confidence it takes.',
      founder: {
        kicker: 'The founder',
        name: 'Serujan Kaneshalingam',
        role: 'Founder, Bâtisseur',
        bio: '[SERUJAN BIO TO CONFIRM: background, years in real estate, number of units]',
        photo: 'Photo of Serujan',
      },
      values: {
        kicker: 'How we work',
        items: [
          { title: 'Practical', body: 'Real steps, with real numbers. No theory for its own sake.' },
          { title: 'Realistic', body: 'No promises of returns. Just what you need to decide with confidence.' },
          { title: 'Action-oriented', body: 'You leave with a plan, not just inspiration.' },
        ],
      },
    },
  },
}
