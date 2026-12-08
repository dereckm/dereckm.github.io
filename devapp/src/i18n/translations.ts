export type Language = 'en' | 'fr';

export interface ExperienceItem {
  title: string;
  employer: string;
  date: string;
  tasks: string[];
}

export interface SkillCategory {
  key: string;
  title: string;
  skills: string[];
}

export interface ProjectTranslation {
  title: string;
  description: string;
  tags: string[];
}

export interface Translations {
  nav: {
    about: string;
    resume: string;
    projects: string;
    contact: string;
    switchLangLabel: string;
  };
  about: {
    heading: string;
    overline: string;
    subtitle: string;
    tagline: string;
    summaryPart1: string;
    summaryPart2: string;
    summaryPart3: string;
  };
  resume: {
    heading: string;
    skillsHeading: string;
    experiencesHeading: string;
    skillCategories: SkillCategory[];
    experiences: ExperienceItem[];
  };
  projects: {
    heading: string;
    sourceCode: string;
    chess: ProjectTranslation;
    formBuilder: ProjectTranslation;
    bedrock: ProjectTranslation;
  };
  contact: {
    heading: string;
    description: string;
    emailMe: string;
    linkedin: string;
  };
  chat: {
    launcherLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    inputPlaceholder: string;
    send: string;
    clearChat: string;
    close: string;
    starterQuestions: string[];
    confirmTitle: string;
    confirmDescription: string;
    confirmSizeLabel: string;
    confirmSizeValue: string;
    confirmPrivacyNote: string;
    confirmMobileNote: string;
    confirmButton: string;
    cancelButton: string;
    downloadingTitle: string;
    initializingModel: string;
    readyBadge: string;
    thinking: string;
    disclaimer: string;
    errorGeneric: string;
    retry: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      about: 'About me',
      resume: 'Resume',
      projects: 'Projects',
      contact: 'Contact',
      switchLangLabel: 'Passer en français',
    },
    about: {
      heading: 'About me',
      overline: 'Hi, my name is',
      subtitle: 'Software Dev Team Lead, B. Eng.',
      tagline:
        'Building high-performance backend engines, scalable cloud architectures, and cohesive software development teams.',
      summaryPart1:
        'Software development team lead working full time for Ubisoft Montreal. Currently leading a team of passionate developers, administrators, and QA engineers to improve ',
      summaryPart2:
        " and other awesome player support products. I'm passionate about technologies, problem-solving, and particularly enjoy bringing cohesion between business domain and technical expertise.",
      summaryPart3:
        'Previously worked on CRM solutions such as an Audience Management Platform and more technical products such as a calculation and propagation engine for RF simulations.',
    },
    resume: {
      heading: 'Resume',
      skillsHeading: 'Software expertise',
      experiencesHeading: 'Experiences',
      skillCategories: [
        {
          key: 'languages',
          title: 'Programming Languages',
          skills: ['C#', 'Javascript / Typescript', 'Python', 'HTML', 'CSS', 'SQL'],
        },
        {
          key: 'frameworks',
          title: 'Frameworks & Libraries',
          skills: ['.NET / .NET Core', 'Entity Framework (EF)', 'React', 'Next.js'],
        },
        {
          key: 'cloud',
          title: 'Cloud & Database',
          skills: [
            'AWS (EC2, ECS, S3, DynamoDB, Aurora, IAM)',
            'GCP (Machine Translation, reCaptcha Enterprise)',
            'Redis / ElastiCache',
            'MySQL / PostgreSQL',
          ],
        },
        {
          key: 'tools',
          title: 'Software Tools & CI/CD',
          skills: [
            'Git / GitHub / GitLab',
            'Jenkins',
            'Octopus Deploy',
            'Rider',
            'Visual Studio',
            'dotPeek',
            'dotTrace',
            'dotMemory',
          ],
        },
        {
          key: 'concepts',
          title: 'Concepts & Architectures',
          skills: [
            'Agile / Scrum / Kanban',
            'Microservices',
            'Domain-Centric Architecture',
            'Event-Driven Architecture',
            'REST APIs',
            'SRE / DevOps',
            'CI/CD',
            'SOLID / Design Patterns',
            'TDD / Unit & Integration Testing',
          ],
        },
      ],
      experiences: [
        {
          title: 'Software development Team Lead',
          employer: 'Ubisoft Montreal - Online Programmer (Ubisoft Help)',
          date: '2024 (current)',
          tasks: [
            'Manage the performance and professional development of 10–12 technical direct reports (developers, administrators, QA engineers)',
            'Define the optimal resource allocation to execute a roadmap for 4 products, including shipping features for Bug Reporter adopted by Rainbow Six Siege',
            'Continue to provide technical leadership to the team via coaching, knowledge sharing sessions, and experimenting with AI chatbot capabilities for player support',
            'Communicate with other development teams and key partners to deliver ambitious initiatives',
          ],
        },
        {
          title: 'Technical lead',
          employer: 'Ubisoft Montreal - Online Programmer (Ubisoft Help)',
          date: '2022 - 2024',
          tasks: [
            'Analyze and make recommendations on code quality, in alignment with business objectives',
            'Define software engineering standards and the software architecture suited to customer service needs',
            'Resolve technical obstacles in a complex ecosystem',
            'Ensure the resilience of support services offered to players submitting thousands of cases daily',
            'Lead cross-functional technical convergence initiatives to technologically align public-facing applications',
          ],
        },
        {
          title: 'Senior full-stack developer',
          employer: 'Ubisoft Montreal - Personalization',
          date: '2020 - 2022',
          tasks: [
            'Design cost-effective cloud solutions for data processing',
            'Develop microservices and tools used by CRM operators for content segmentation and personalization for players',
            'Deploy and monitor the health of web services',
          ],
        },
        {
          title: 'C# .NET Software developer',
          employer: 'iBwave Solutions Inc, Montreal',
          date: '2018 - 2020',
          tasks: [
            'Implement the module for high-performance simulations (calculation engine and ray-tracing) of wave propagation in MIMO systems',
            'Contribute to the architecture team for a system serialization overhaul project (approx. 300 distinct types)',
            'Implement the conversion of part of a monolithic system into microservices (3 new services)',
          ],
        },
        {
          title: 'Web developer',
          employer: 'Bathfitter (Bain Magique), Saint-Eustache',
          date: '2015 - 2016',
          tasks: [
            'Develop various services (RESTful APIs) and web interfaces',
            'Design databases and web software to accelerate sales, such as a "design your own bathroom" app',
            'Set up Orchard CMS and implement additional modules',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projects',
      sourceCode: 'Source Code',
      chess: {
        title: 'Chess Engine',
        description:
          'An interactive chess board and custom chess engine running directly in the browser. Powered by optimized search heuristics and move evaluation.',
        tags: [
          'Bitboards',
          'Minimax',
          'Quiescence Search',
          'Iterative Deepening',
          'Heuristic Scoring',
        ],
      },
      formBuilder: {
        title: 'Form Builder',
        description:
          'A schema-driven dynamic form generator that allows building fully validated multi-step workflows using structured JSON configurations.',
        tags: ['State Machine', 'JSON Schema', 'Dynamic Rendering', 'Regex Validation'],
      },
      bedrock: {
        title: 'AWS Bedrock Calculator',
        description:
          'An interactive cost estimation dashboard for AWS Bedrock Agents and RAG. Simulates multi-turn conversation token compounding and ReAct orchestration steps.',
        tags: [
          'AWS Bedrock',
          'RAG & Agents',
          'Cost Optimization',
          'Interactive Analytics',
          'SVG Visualization',
        ],
      },
    },
    contact: {
      heading: 'Contact',
      description:
        'Always happy to connect to discuss technology, software engineering, or team leadership opportunities.',
      emailMe: 'Email Me',
      linkedin: 'LinkedIn',
    },
    chat: {
      launcherLabel: 'Ask AI',
      title: 'Ask about Dereck',
      subtitle: 'Local in-browser AI assistant',
      welcome:
        "Hi! I'm a small local AI assistant running directly in your browser. Ask me anything about Dereck's background, engineering leadership, tech stack, or projects.",
      inputPlaceholder: 'Ask a question about Dereck...',
      send: 'Send',
      clearChat: 'Clear chat',
      close: 'Close',
      starterQuestions: [
        'What is Dereck’s current role and team scope?',
        'What technologies and cloud tools does he use?',
        'Tell me about his recent projects and AI work.',
      ],
      confirmTitle: 'Download Local AI Model?',
      confirmDescription:
        'To answer your question privately without any backend server, your browser needs to download a small quantized LLM (Qwen2.5-0.5B-Instruct).',
      confirmSizeLabel: 'Estimated download',
      confirmSizeValue: '~380 MB (cached locally after first load)',
      confirmPrivacyNote: '100% client-side — your questions never leave your device.',
      confirmMobileNote:
        'If you are on a limited mobile data plan, you may want to wait until you are on Wi-Fi.',
      confirmButton: 'Download & Answer',
      cancelButton: 'Cancel',
      downloadingTitle: 'Downloading local model...',
      initializingModel: 'Initializing AI runtime in browser...',
      readyBadge: 'Local AI ready',
      thinking: 'Thinking...',
      disclaimer: 'Runs locally via Transformers.js. Answers are grounded in Dereck’s profile.',
      errorGeneric:
        'Unable to load the local AI model on this device. Feel free to reach out to Dereck directly via Email or LinkedIn.',
      retry: 'Try again',
    },
  },
  fr: {
    nav: {
      about: 'À propos',
      resume: 'CV',
      projects: 'Projets',
      contact: 'Contact',
      switchLangLabel: 'Switch to English',
    },
    about: {
      heading: 'À propos',
      overline: 'Bonjour, je m’appelle',
      subtitle: 'Chef d’équipe en développement logiciel, B. Ing.',
      tagline:
        'Conception de moteurs backend haute performance, d’architectures infonuagiques évolutives et d’équipes de développement logiciel cohésives.',
      summaryPart1:
        'Chef d’équipe en développement logiciel à temps plein chez Ubisoft Montréal. Je dirige actuellement une équipe passionnée de développeurs, d’administrateurs et d’ingénieurs QA pour améliorer ',
      summaryPart2:
        ' ainsi que d’autres produits de soutien aux joueurs. Passionné par la technologie et la résolution de problèmes, j’apprécie particulièrement créer une forte cohésion entre les enjeux d’affaires et l’expertise technique.',
      summaryPart3:
        'Auparavant, j’ai travaillé sur des solutions CRM telles qu’une plateforme de gestion d’audience, ainsi que sur des produits plus techniques comme un moteur de calcul et de propagation d’ondes pour des simulations RF.',
    },
    resume: {
      heading: 'CV',
      skillsHeading: 'Expertise logicielle',
      experiencesHeading: 'Expériences',
      skillCategories: [
        {
          key: 'languages',
          title: 'Langages de programmation',
          skills: ['C#', 'Javascript / Typescript', 'Python', 'HTML', 'CSS', 'SQL'],
        },
        {
          key: 'frameworks',
          title: 'Frameworks & Bibliothèques',
          skills: ['.NET / .NET Core', 'Entity Framework (EF)', 'React', 'Next.js'],
        },
        {
          key: 'cloud',
          title: 'Cloud & Bases de données',
          skills: [
            'AWS (EC2, ECS, S3, DynamoDB, Aurora, IAM)',
            'GCP (Machine Translation, reCaptcha Enterprise)',
            'Redis / ElastiCache',
            'MySQL / PostgreSQL',
          ],
        },
        {
          key: 'tools',
          title: 'Outils logiciels & CI/CD',
          skills: [
            'Git / GitHub / GitLab',
            'Jenkins',
            'Octopus Deploy',
            'Rider',
            'Visual Studio',
            'dotPeek',
            'dotTrace',
            'dotMemory',
          ],
        },
        {
          key: 'concepts',
          title: 'Concepts & Architectures',
          skills: [
            'Agile / Scrum / Kanban',
            'Microservices',
            'Architecture orientée domaine',
            'Architecture événementielle',
            'API REST',
            'SRE / DevOps',
            'CI/CD',
            'SOLID / Patrons de conception',
            'TDD / Tests unitaires et d’intégration',
          ],
        },
      ],
      experiences: [
        {
          title: 'Chef d’équipe en développement logiciel',
          employer: 'Ubisoft Montréal - Programmeur en ligne (Ubisoft Help)',
          date: '2024 (actuel)',
          tasks: [
            'Gérer la performance et le développement professionnel de 10 à 12 employés directs aux profils techniques (développeurs, administrateurs, ingénieurs QA)',
            'Définir l’allocation optimale des ressources pour exécuter la feuille de route de 4 produits, incluant la livraison de fonctionnalités pour Bug Reporter adopté par Rainbow Six Siege',
            'Continuer d’offrir un leadership technique via le coaching, des séances de partage de connaissances et l’expérimentation d’agents conversationnels IA pour aider les joueurs',
            'Collaborer avec les autres équipes de développement et les partenaires clés pour livrer des initiatives ambitieuses',
          ],
        },
        {
          title: 'Responsable technique (Tech Lead)',
          employer: 'Ubisoft Montréal - Programmeur en ligne (Ubisoft Help)',
          date: '2022 - 2024',
          tasks: [
            'Analyser et formuler des recommandations sur la qualité du code en alignement avec les objectifs d’affaires',
            'Définir les standards d’ingénierie logicielle et l’architecture adaptée aux besoins du service client',
            'Résoudre des obstacles techniques au sein d’un écosystème complexe',
            'Assurer la résilience des services de soutien utilisés par des milliers de joueurs chaque jour',
            'Diriger des initiatives transversales de convergence technique pour aligner les applications publiques',
          ],
        },
        {
          title: 'Développeur full-stack senior',
          employer: 'Ubisoft Montréal - Personnalisation',
          date: '2020 - 2022',
          tasks: [
            'Concevoir des solutions infonuagiques rentables pour le traitement de données',
            'Développer des microservices et des outils utilisés par les opérateurs CRM pour la segmentation et la personnalisation du contenu',
            'Déployer et surveiller la santé des services web',
          ],
        },
        {
          title: 'Développeur logiciel C# .NET',
          employer: 'iBwave Solutions Inc, Montréal',
          date: '2018 - 2020',
          tasks: [
            'Implémenter le module de simulations haute performance (moteur de calcul et ray-tracing) de propagation d’ondes dans les systèmes MIMO',
            'Contribuer à l’équipe d’architecture pour la refonte de la sérialisation du système (environ 300 types distincts)',
            'Réaliser la conversion d’une partie d’un système monolithique vers des microservices (3 nouveaux services)',
          ],
        },
        {
          title: 'Développeur web',
          employer: 'Bain Magique (Bathfitter), Saint-Eustache',
          date: '2015 - 2016',
          tasks: [
            'Développer divers services (API RESTful) et interfaces web',
            'Concevoir des bases de données et des logiciels web pour accélérer les ventes, notamment une application « concevez votre salle de bain »',
            'Mettre en place Orchard CMS et développer des modules additionnels',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projets',
      sourceCode: 'Code source',
      chess: {
        title: 'Moteur d’échecs',
        description:
          'Un échiquier interactif et un moteur d’échecs personnalisé exécuté directement dans le navigateur, propulsé par des heuristiques de recherche et d’évaluation optimisées.',
        tags: [
          'Bitboards',
          'Minimax',
          'Recherche de quiescence',
          'Approfondissement itératif',
          'Évaluation heuristique',
        ],
      },
      formBuilder: {
        title: 'Générateur de formulaires',
        description:
          'Un générateur de formulaires dynamiques piloté par schéma permettant de bâtir des parcours multi-étapes validés à partir de configurations JSON structurées.',
        tags: ['Machine à états', 'JSON Schema', 'Rendu dynamique', 'Validation Regex'],
      },
      bedrock: {
        title: 'Calculateur AWS Bedrock',
        description:
          'Un tableau de bord interactif d’estimation des coûts pour AWS Bedrock Agents et RAG. Simule la croissance des jetons sur plusieurs tours et l’orchestration ReAct.',
        tags: [
          'AWS Bedrock',
          'RAG & Agents',
          'Optimisation des coûts',
          'Analytique interactive',
          'Visualisation SVG',
        ],
      },
    },
    contact: {
      heading: 'Contact',
      description:
        'Toujours ravi d’échanger sur la technologie, l’ingénierie logicielle ou le leadership d’équipe.',
      emailMe: 'M’écrire',
      linkedin: 'LinkedIn',
    },
    chat: {
      launcherLabel: 'IA',
      title: 'Questions sur Dereck',
      subtitle: 'Assistant IA local dans votre navigateur',
      welcome:
        'Bonjour ! Je suis un petit assistant IA exécuté directement dans votre navigateur. Posez-moi vos questions sur le parcours, le leadership, la pile technique ou les projets de Dereck.',
      inputPlaceholder: 'Posez une question sur Dereck...',
      send: 'Envoyer',
      clearChat: 'Effacer',
      close: 'Fermer',
      starterQuestions: [
        'Quel est le rôle actuel de Dereck et la taille de son équipe ?',
        'Quelles technologies et plateformes cloud maîtrise-t-il ?',
        'Parle-moi de ses projets récents et de son travail en IA.',
      ],
      confirmTitle: 'Télécharger le modèle IA local ?',
      confirmDescription:
        'Pour répondre de façon privée sans serveur externe, votre navigateur doit télécharger un petit modèle de langage quantifié (Qwen2.5-0.5B-Instruct).',
      confirmSizeLabel: 'Téléchargement estimé',
      confirmSizeValue: '~380 Mo (mis en cache après le premier chargement)',
      confirmPrivacyNote: '100 % côté client — vos questions ne quittent jamais votre appareil.',
      confirmMobileNote:
        'Si vous utilisez un forfait de données mobiles limité, il peut être préférable d’attendre d’être en Wi-Fi.',
      confirmButton: 'Télécharger et répondre',
      cancelButton: 'Annuler',
      downloadingTitle: 'Téléchargement du modèle local...',
      initializingModel: 'Initialisation du moteur IA dans le navigateur...',
      readyBadge: 'IA locale prête',
      thinking: 'Réflexion...',
      disclaimer:
        'Exécuté localement via Transformers.js. Réponses basées sur le profil de Dereck.',
      errorGeneric:
        'Impossible de charger le modèle IA local sur cet appareil. N’hésitez pas à contacter Dereck directement par courriel ou LinkedIn.',
      retry: 'Réessayer',
    },
  },
};
