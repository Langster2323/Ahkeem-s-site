import tictactoe from './assets/tictactoe.jpg';
import volleyball from './assets/volleyball.jpg';
import ragapp from './assets/ragapp.jpg';
import rag from './assets/rag.jpg';

// All site copy lives here so it can be updated without touching components.

export const profile = {
  name: 'Ahkeem Lang',
  email: 'langahkeem@gmail.com',
  location: 'Based in Bangkok, Thailand · working remotely',
  github: 'https://github.com/Langster2323',
  linkedin: 'https://www.linkedin.com/in/ahkeem-lang-03667510b/',
};

export const stats = [
  { value: '9 yrs', label: 'shipping web & AI products' },
  { value: '$9M', label: 'revenue from acquisition UI in 3 months' },
  { value: '2M+', label: 'users on systems I helped build' },
];

export const currentWork = [
  {
    role: 'Co-founder & Founding Engineer',
    company: 'Dorothy',
    href: 'https://douladorothy.com',
    linkLabel: 'douladorothy.com',
    tagline: 'Voice-first AI platform for birth, postpartum & end-of-life doulas.',
    points: [
      'Used by 15 practicing doulas: they record sessions hands-free and get automatic transcripts and AI summaries.',
      'An AI coach built with RAG over doula-curated content, running on OpenAI and Anthropic Claude models.',
      'The full mobile-first platform: client records, scheduling and invoicing on Next.js and Supabase.',
      'Taken from user research to launch, with discovery done directly alongside doulas in the field.',
    ],
    tags: ['Next.js', 'Supabase', 'RAG', 'Speech-to-text', 'Claude', 'OpenAI'],
    featured: true,
  },
  {
    role: 'Technical Lead (Contract)',
    company: 'Corporate Housing Company',
    tagline: 'AI-assisted notification system.',
    points: [
      'Embedded with the client as sole technical lead, designing and building an AI-assisted notification system inside their Microsoft 365, SharePoint, Power Automate, HubSpot and CodeOne environment, with AI on Microsoft Foundry.',
      'Owning delivery end to end: requirements gathering, data audit, system integration and testing.',
    ],
    tags: ['Microsoft Foundry', 'Power Automate', 'SharePoint', 'Microsoft 365', 'HubSpot', 'CodeOne'],
  },
  {
    role: 'AI Engineer (Contract)',
    company: 'Real Estate Law Firm',
    tagline: 'Loan-document intelligence on Amazon Bedrock.',
    points: [
      "Turning a manual attorney workflow into an AI system that parses construction and CRE loan documents and CAMs, extracts loan types, lenders and key terms with Claude, and fills in the firm's review documents.",
      "Runs inside the client's AWS account so sensitive documents never leave it. Attorneys review AI-extracted data instead of raw document stacks.",
      "Earned a follow-on engagement from the firm's IT partner within weeks of starting.",
    ],
    tags: ['Amazon Bedrock', 'Claude', 'AWS', 'Structured extraction'],
  },
];

export const experience = [
  {
    period: 'Nov 2025 — Now',
    role: 'Applied AI Engineer',
    company: 'Independent',
    summary:
      'I embed with customers, learn how their work actually gets done, and ship AI systems into their environment end to end. Current engagements: sole technical lead for a corporate housing company, loan-document intelligence for a real estate law firm, and co-founding Dorothy.',
  },
  {
    period: 'Sep 2023 — Nov 2025',
    role: 'Co-founder',
    company: 'Spike It LLC',
    summary:
      'Ran user interviews, scoped the MVP for a volleyball community app and shipped it on Next.js and Supabase, then iterated directly from customer feedback.',
  },
  {
    period: 'Oct 2022 — Dec 2024',
    role: 'Senior Frontend Engineer (Frontend Lead, Acquisition)',
    company: 'inKind',
    summary:
      'Built acquisition UI that brought in $9M in 3 months and helped the platform grow to 2M+ users. Partnered with leadership, product and design on roadmap priorities, architected a shared design system (Storybook, Chromatic), and mentored 8 frontend engineers across 4 product areas.',
  },
  {
    period: 'Nov 2017 — Sep 2022',
    role: 'Frontend & Full-Stack Engineer',
    company: 'Client & product roles',
    summary:
      'Delivered production apps across 7 organizations and 5 industries (healthcare, AR/VR and edtech, enterprise consulting, industrial engineering, public sector) with React, Next.js, Node.js, GraphQL and Ruby on Rails.',
    companies: ['Goodside Health', 'Enduvo', 'Accenture', 'Raba Kistner', 'City of Austin', 'AmChart', 'Eduphoria'],
  },
];

export const projects = [
  {
    title: 'AI Chat Assistant',
    description:
      'End-to-end RAG chat assistant with agentic retrieval over a document store.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'LangGraph', 'OpenAI'],
    image: ragapp,
    href: 'https://github.com/Langster2323/AI-Agent-LangGraph',
  },
  {
    title: 'AI Agent Document Retrieval',
    description:
      'An agent that processes structured and unstructured data and answers questions about the documents.',
    tags: ['Next.js', 'TypeScript', 'LangChain', 'OpenAI'],
    image: rag,
    href: 'https://github.com/Langster2323/AI-Agent-LangChain',
  },
  {
    title: 'Spike It Volleyball',
    description:
      'A web app for finding local volleyball events and building communities around them.',
    tags: ['Next.js', 'Supabase', '0→1'],
    image: volleyball,
    href: 'https://www.spikeitvolleyball.com/',
  },
  {
    title: 'Tic-Tac-Toe Minimax',
    description:
      "Play against an AI driven by the minimax algorithm. You'll almost always lose.",
    tags: ['JavaScript', 'Algorithms'],
    image: tictactoe,
    href: 'https://github.com/Langster2323/Tic-Tac-Toe-Minimax',
  },
];

export const skills = [
  {
    group: 'AI',
    items: ['OpenAI', 'Anthropic Claude', 'LangChain', 'LangGraph', 'LangFlow', 'RAG', 'Embeddings', 'Vector search', 'Structured extraction', 'Tool calling', 'Speech-to-text', 'Prompt engineering'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Storybook', 'Chromatic', 'Figma'],
  },
  {
    group: 'Backend & Cloud',
    items: ['Node.js', 'GraphQL', 'Ruby on Rails', 'Supabase', 'PostgreSQL', 'AWS', 'Azure', 'Google Cloud', 'Vercel', 'Netlify'],
  },
  {
    group: 'Practice',
    items: ['Growth engineering', 'Design systems', '0→1 product discovery', 'Technical leadership', 'Mentoring'],
  },
];
