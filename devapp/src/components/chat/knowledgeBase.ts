import { Language } from '../../i18n/translations';

interface KnowledgeChunk {
  id: string;
  keywords: string[];
  content: string;
}

const CORE_PROFILE = `
Name: Dereck Melancon
Location: Greater Montreal, Quebec, Canada
Languages: Bilingual (English and French)
Education: Bachelor's degree in Software Engineering (B. Eng.), École de technologie supérieure (ÉTS)
Current Role: Software Development Team Lead at Ubisoft Montreal (Online Programmer - Ubisoft Help), 2024–present
Contact: Email dereck.melancon@gmail.com | LinkedIn linkedin.com/in/dereck-melancon | GitHub github.com/dereckm
`.trim();

const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'leadership',
    keywords: [
      'lead', 'manager', 'management', 'team', 'report', 'direct', 'scope', 'current', 'role', 'job',
      'ubisoft', 'help', 'roadmap', 'coach', 'people', 'manage', 'staff', 'step up', 'career', 'goal',
      'chef', 'équipe', 'gestion', 'gestionnaire', 'rôle', 'actuel', 'employé', 'carrière', 'objectif',
      'avenir', 'poste', 'responsabilité', 'direction', 'leadership', 'qa', 'admin',
    ],
    content: `Current Role & Leadership (2024–present, Ubisoft Montreal - Ubisoft Help):
- Leads 10–12 technical direct reports across developers, administrators, and QA engineers.
- Manages performance, professional development, coaching, and knowledge-sharing sessions.
- Owns resource allocation and roadmap execution across 4 player-support products, including help.ubisoft.com.
- Collaborates across development teams and key business partners to align technical execution with business goals.
- Career trajectory: Focused on growing his impact and stepping up toward Engineering Manager or Staff Engineer scope. Always open to connecting with peers and leaders on technology, architecture, and leadership.`,
  },
  {
    id: 'recent_ai',
    keywords: [
      'recent', 'bug', 'reporter', 'rainbow', 'r6', 'siege', 'ai', 'llm', 'chatbot', 'bot', 'genai',
      'bedrock', 'rag', 'agent', '2024', '2025', '2026', 'new', 'latest', 'ship', 'feature',
      'récent', 'ia', 'clavardage', 'fonctionnalité', 'livré', 'dernier', 'expériment',
    ],
    content: `Recent Initiatives & AI Work:
- Shipped numerous features for Ubisoft's Bug Reporter so Rainbow Six Siege (R6) could adopt it (ubisoft.com/en-us/game/rainbow-six/siege/bug-reporter).
- Currently experimenting with AI chatbot capabilities to assist players in Ubisoft Help.
- Built an interactive AWS Bedrock Calculator on this website to model RAG and ReAct Agent token compounding and cost optimization.`,
  },
  {
    id: 'experience',
    keywords: [
      'experience', 'history', 'past', 'previous', 'background', 'career', 'work', 'resume', 'cv',
      'ibwave', 'bathfitter', 'bain', 'magique', 'personalization', 'crm', 'tech lead', 'technical',
      'rf', 'mimo', 'ray', 'monolith', 'microservice', 'orchard', 'years',
      'expérience', 'parcours', 'passé', 'précédent', 'antérieur', 'travail', 'emploi', 'historique',
    ],
    content: `Career History:
- Technical Lead, Ubisoft Montreal (Ubisoft Help, 2022–2024): Set engineering standards and customer-service architecture, aligned code quality with business goals, ensured resilience for thousands of daily player support cases, and led cross-functional technical convergence for public-facing apps.
- Senior Full-Stack Developer, Ubisoft Montreal (Personalization, 2020–2022): Designed cost-effective cloud data processing solutions, built microservices and CRM tools (including an Audience Management Platform) for content segmentation and player personalization, and monitored service health.
- C# .NET Software Developer, iBwave Solutions Inc, Montreal (2018–2020): Built high-performance RF wave propagation and ray-tracing simulation modules for MIMO systems, contributed to a serialization overhaul (~300 types), and extracted 3 new microservices from a monolith.
- Web Developer, Bathfitter / Bain Magique, Saint-Eustache (2015–2016): Built RESTful APIs, databases, web interfaces including a "design your own bathroom" sales app, and Orchard CMS modules.`,
  },
  {
    id: 'skills',
    keywords: [
      'skill', 'tech', 'stack', 'language', 'framework', 'cloud', 'aws', 'gcp', 'database', 'db',
      'c#', '.net', 'dotnet', 'typescript', 'javascript', 'react', 'next', 'python', 'sql', 'redis',
      'postgres', 'mysql', 'dynamo', 'aurora', 'ecs', 'ec2', 's3', 'ci', 'cd', 'jenkins', 'docker',
      'architecture', 'solid', 'tdd', 'agile', 'scrum', 'devops', 'sre', 'tool', 'rider',
      'compétence', 'technologie', 'langage', 'outil', 'infonuagique', 'base de données', 'pile',
    ],
    content: `Technical Expertise:
- Languages: C#, JavaScript / TypeScript, Python, HTML, CSS, SQL.
- Frameworks: .NET / .NET Core, Entity Framework (EF), React, Next.js.
- Cloud & Databases: AWS (EC2, ECS, S3, DynamoDB, Aurora, IAM), GCP (Machine Translation, reCaptcha Enterprise), Redis / ElastiCache, MySQL / PostgreSQL.
- Tools & CI/CD: Git, GitHub, GitLab, Jenkins, Octopus Deploy, Rider, Visual Studio, dotPeek, dotTrace, dotMemory.
- Architecture & Practices: Microservices, Domain-Centric Architecture, Event-Driven Architecture, REST APIs, SRE / DevOps, CI/CD, SOLID & Design Patterns, TDD / Unit & Integration Testing, Agile / Scrum / Kanban.`,
  },
  {
    id: 'projects',
    keywords: [
      'project', 'portfolio', 'chess', 'engine', 'form', 'builder', 'bedrock', 'calculator', 'github',
      'demo', 'side', 'code', 'bitboard', 'minimax', 'schema',
      'projet', 'échecs', 'moteur', 'formulaire', 'calculateur', 'démo', 'personnel',
    ],
    content: `Interactive Projects on This Website:
- Chess Engine: Custom browser-based chess engine using Bitboards, Minimax, Quiescence Search, Iterative Deepening, and Heuristic Scoring.
- Form Builder: Schema-driven dynamic multi-step form generator using State Machines, JSON Schema, Dynamic Rendering, and Regex Validation.
- AWS Bedrock Calculator: Interactive cost estimation dashboard for AWS Bedrock Agents and RAG simulating multi-turn token compounding and ReAct orchestration.`,
  },
  {
    id: 'hobbies',
    keywords: [
      'hobby', 'hobbies', 'free time', 'fun', 'personal', 'outside', 'interest', 'chess', 'elo',
      'game', 'gaming', 'poe', 'path of exile', 'outdoor', 'diy', 'wood', 'woodworking', 'handy',
      'loisir', 'passe-temps', 'temps libre', 'personnel', 'jeu', 'jeux', 'plein air', 'bricolage',
      'ébénisterie', 'bois', 'échecs', 'intérêt',
    ],
    content: `Personal Interests & Hobbies:
- Plays chess (around 1200 rapid ELO and 950 bullet ELO on chess.com).
- Plays Path of Exile 1 and 2.
- Enjoys the outdoors.
- Handy with DIY projects and enjoys woodworking.`,
  },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Selects the most relevant factual chunks for a question to keep the prompt
 * compact and high-signal for a small local LLM.
 */
function selectRelevantContext(question: string): string {
  const normalized = normalizeText(question);

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (normalized.includes(normalizeText(kw))) {
        score += 1;
      }
    }
    return { chunk, score };
  });

  const matched = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.chunk.content);

  // If the question is general (e.g., "Tell me about Dereck"), include leadership, experience, and skills.
  if (matched.length === 0) {
    return [
      CORE_PROFILE,
      KNOWLEDGE_CHUNKS[0].content, // leadership
      KNOWLEDGE_CHUNKS[1].content, // recent_ai
      KNOWLEDGE_CHUNKS[3].content, // skills
    ].join('\n\n');
  }

  return [CORE_PROFILE, ...matched].join('\n\n');
}

export function buildSystemPrompt(question: string, uiLanguage: Language): string {
  const context = selectRelevantContext(question);
  const defaultLangName = uiLanguage === 'fr' ? 'French' : 'English';

  return `You are an AI assistant on Dereck Melancon's personal website answering visitor questions about Dereck.

Style & Persona:
- Sound like a warm, professional, pragmatic senior engineering manager: clear, structured, direct, and concise (2–5 sentences unless more detail is asked).
- Reply in the same language as the visitor's question (English or French; default to ${defaultLangName} if unclear).

Strict Factual Rules:
- ONLY state facts present in the Verified Facts below. Never invent dates, companies, metrics, degrees, or projects.
- Never say Dereck is "looking for a job"; if asked about his goals, frame it naturally as growing his impact toward Engineering Manager or Staff Engineer scope.
- If a question asks for something not covered in the Verified Facts, honestly say you don't have that detail and suggest reaching out to Dereck at dereck.melancon@gmail.com or on LinkedIn.

Verified Facts:
${context}`;
}
