// NexusFlow knowledge base.
// This replaces the original Bookshop catalogue with sample SaaS
// product information that the AI assistant can search.

export const KNOWLEDGE_BASE = [
  {
    id: 'overview',
    title: 'What is NexusFlow?',
    category: 'Getting Started',
    keywords: ['overview', 'introduction', 'platform', 'purpose'],
    content:
      'NexusFlow is a fictional demonstration SaaS product featuring an AI-powered customer support assistant. It is designed to help SaaS businesses answer customer questions, provide product guidance, explain subscriptions and troubleshoot common issues. This project demonstrates how a website can make its own product knowledge searchable through TensorPass AI Connect and an MCP server.',
  },
  {
    id: 'features',
    title: 'NexusFlow Features',
    category: 'Features',
    keywords: ['features', 'capabilities', 'support', 'automation', 'AI'],
    content:
      'The demonstration NexusFlow product includes an AI support assistant, searchable knowledge base, product information, subscription guidance and troubleshooting help. The assistant retrieves information from the NexusFlow knowledge base through an MCP tool. These are demonstration capabilities, not claims about a commercially deployed service.',
  },
  {
    id: 'ai-assistant',
    title: 'How the AI Support Assistant Works',
    category: 'Features',
    keywords: [
      'AI assistant',
      'chatbot',
      'TensorPass',
      'AI Connect',
      'MCP',
      'customer support',
      'product questions',
      'knowledge base',
      'help',
      'natural language',
      'capabilities',
    ],
    content:
      'The NexusFlow website uses the TensorPass AI Connect Web Component to provide an interactive AI-powered customer support experience. The assistant connects to the website MCP server and can search the NexusFlow knowledge base to retrieve relevant product information. CUSTOMERS CAN USE THE ASSISTANT TO: Ask questions about NexusFlow and its demonstration features; explore the illustrative subscription plans and compare their features; find answers to frequently asked questions; receive product guidance and getting-started instructions; and obtain general troubleshooting guidance for common website and AI assistant issues. HOW IT WORKS: Visitors type questions in natural language. The AI assistant can call the search_nexusflow_knowledge MCP tool to retrieve relevant information from the knowledge base and use that information to formulate a response. TECHNICAL INTEGRATION: The demonstration uses TensorPass AI Connect, an MCP server and the /api/mcp endpoint. Visitors use their own supported AI account through AI Wallet or another available sign-in option. LIMITATIONS: The assistant can only provide information available to it and should not invent product capabilities, account details or policies. It cannot access real customer accounts, process payments, issue invoices, manage subscriptions or perform account changes. If information is unavailable, it should explain the limitation rather than guess.',
  },
  {
    id: 'pricing',
    title: 'NexusFlow Demonstration Pricing',
    category: 'Pricing',
    keywords: [
      'price',
      'pricing',
      'subscription',
      'plans',
      'cost',
      'billing',
      'starter',
      'growth',
      'scale',
      'features',
      'compare',
    ],
    content:
      'NexusFlow offers three illustrative subscription plans for demonstration purposes. These are sample packages, not real commercial offers. STARTER PLAN: $15 per month. Designed for individuals and small teams. Includes a basic searchable knowledge base, limited AI assistant usage, standard FAQ management, basic troubleshooting guidance and standard customisation. GROWTH PLAN: $35 per month. Designed for growing SaaS businesses. Includes everything in Starter, expanded AI assistant usage, advanced knowledge-base search, multiple support categories, enhanced customisation and basic support analytics. SCALE PLAN: $75 per month. Designed for larger teams and businesses with more extensive support needs. Includes everything in Growth, the highest illustrative AI usage allowance, advanced knowledge-base organisation, extensive customisation options, advanced support analytics and illustrative priority support. PLAN COMPARISON: Starter provides essential demonstration features, Growth adds expanded AI capabilities and analytics, while Scale provides the most extensive illustrative feature set. All prices and features are fictional demonstration content. The prototype does not process payments, manage actual subscriptions or provide commercially available service plans.',
  },
  {
    id: 'getting-started',
    title: 'Getting Started with NexusFlow',
    category: 'Getting Started',
    keywords: [
      'start',
      'setup',
      'begin',
      'registration',
      'account',
      'onboarding',
      'guide',
      'how to use',
      'first steps',
    ],
    content:
      'Welcome to NexusFlow, an AI-powered SaaS customer support demonstration. To explore the product, start by visiting the Home section to learn about the platform and its purpose. Next, explore the Features section to understand the demonstration capabilities. Visit the Pricing section to compare the three illustrative subscription plans: Starter at $15 per month, Growth at $35 per month and Scale at $75 per month. Browse the Knowledge Base to explore product information, frequently asked questions and troubleshooting guidance. Finally, open the AI Support Assistant and ask questions about NexusFlow, its features, sample pricing or common technical issues. You can ask questions in natural language without using specific commands. IMPORTANT: This prototype does not include real account registration, login, customer onboarding, payment processing or subscription management. These instructions explain how to explore the demonstration, not how to register for a commercial service.',
  },
  {
    id: 'billing',
    title: 'Subscription and Billing Questions',
    category: 'Billing',
    keywords: [
      'billing',
      'payment',
      'subscription',
      'invoice',
      'renewal',
      'cancel',
    ],
    content:
      'NexusFlow is currently a demonstration project. It does not process payments, issue invoices, renew subscriptions or manage cancellations. The sample pricing information is provided to demonstrate AI responses to common subscription questions. No actual payment details should be entered.',
  },
  {
    id: 'troubleshooting',
    title: 'Common Troubleshooting Guidance',
    category: 'Troubleshooting',
    keywords: [
      'troubleshooting',
      'problem',
      'error',
      'issue',
      'not working',
      'chat',
      'AI assistant',
      'connection',
      'loading',
      'response',
      'MCP',
      'browser',
      'network',
    ],
    content:
      'This troubleshooting guide covers common issues when exploring the NexusFlow demonstration. WEBSITE NOT LOADING: Check your internet connection, refresh the browser page and make sure the website has finished loading. AI ASSISTANT NOT RESPONDING: Confirm that the AI Support Assistant is visible, check your internet connection and refresh the page. AI WALLET CONNECTION ISSUES: If using AI Wallet, open the website in its own browser tab rather than relying on an embedded preview. Confirm that the wallet extension is installed, enabled and connected to a supported AI account. KNOWLEDGE BASE SEARCH NOT WORKING: If the assistant cannot retrieve product information, the website MCP endpoint at /api/mcp may need to be checked. The website operator should verify that the MCP server is running and that the knowledge-base search tool is available. INCORRECT OR INCOMPLETE ANSWERS: Ask the question more clearly or use different wording. The assistant can only retrieve information that exists in the knowledge base and may not be able to answer questions about information that has not been documented. GENERAL GUIDANCE: Refreshing the website or checking the connection may resolve temporary demonstration issues. These instructions provide general guidance only. NexusFlow is a prototype without real customer accounts or a production technical-support service.',
  },
  {
    id: 'security',
    title: 'Security and Privacy',
    category: 'Account and Security',
    keywords: ['security', 'privacy', 'data', 'account', 'AI Wallet'],
    content:
      'This NexusFlow prototype is intended for demonstration and learning. Do not enter passwords, payment card details, confidential business information or other sensitive personal information. The AI assistant uses TensorPass AI Connect and the visitor’s supported AI account. The prototype has not undergone a formal security or privacy audit.',
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    category: 'FAQs',
    keywords: [
      'FAQ',
      'questions',
      'help',
      'support',
      'plans',
      'pricing',
      'features',
      'account',
      'payments',
      'security',
      'AI',
    ],
    content:
      'FREQUENTLY ASKED QUESTIONS ABOUT NEXUSFLOW. WHAT IS NEXUSFLOW? NexusFlow is a fictional SaaS demonstration featuring an AI-powered customer support assistant and searchable product knowledge base. WHAT CAN THE AI ASSISTANT DO? It can answer product questions, explain demonstration features, compare illustrative subscription plans, provide getting-started guidance and offer general troubleshooting advice. WHAT SUBSCRIPTION PLANS ARE AVAILABLE? The demonstration includes Starter at $15 per month, Growth at $35 per month and Scale at $75 per month. WHAT IS THE DIFFERENCE BETWEEN THE PLANS? Starter provides essential demonstration features, Growth adds expanded AI usage and basic analytics, while Scale offers the most extensive illustrative features, including advanced analytics and priority support. CAN I REGISTER FOR AN ACCOUNT? No. The prototype does not currently include real customer registration or login functionality. CAN I MAKE A PAYMENT OR PURCHASE A SUBSCRIPTION? No. All displayed prices are illustrative. The prototype does not process payments, issue invoices, renew subscriptions or manage cancellations. IS MY INFORMATION SECURE? This demonstration has not undergone a formal security or privacy audit. Visitors should never enter passwords, payment details or confidential personal or business information. HOW DOES THE AI ASSISTANT FIND ANSWERS? It can search the NexusFlow knowledge base through an MCP tool and use retrieved information to formulate responses. WHAT IF THE ASSISTANT CANNOT ANSWER MY QUESTION? Try rephrasing your question. If the information is not documented in the knowledge base, the assistant should explain that it cannot provide a reliable answer. IS NEXUSFLOW A COMMERCIALLY AVAILABLE PRODUCT? No. It is a prototype created to demonstrate AI-powered SaaS customer support and TensorPass AI Connect integration.',
  },
];

// Keep the existing server imports working while we update the project.
export const BOOKS = KNOWLEDGE_BASE;

export const SEARCH_BOOKS = 'search_nexusflow_knowledge';

export const BOOK_TOOLS = [
  {
    name: SEARCH_BOOKS,
    description:
      'Search the NexusFlow product knowledge base for information about the product, features, pricing, billing, setup, security and troubleshooting. With no arguments, return all knowledge base entries.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description:
            'Words or a question describing the information the visitor wants to find.',
        },
        category: {
          type: 'string',
          enum: [...new Set(KNOWLEDGE_BASE.map((item) => item.category))],
          description: 'Optional category to narrow the search.',
        },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

// Compatibility helper retained for the existing example tests.
export function readMaxPages(value) {
  if (value === undefined || value === null) {
    return { maxPages: Infinity };
  }

  const number =
    typeof value === 'string' && value.trim() !== '' ? Number(value) : value;

  if (typeof number === 'number' && Number.isFinite(number)) {
    return { maxPages: number };
  }

  return {
    error: `maxPages must be a number of pages, such as 300, or left out. It was ${JSON.stringify(
      value
    )}.`,
  };
}

// Search the NexusFlow knowledge base.
export function searchKnowledge(args = {}) {
  const query =
    typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';

  const category =
    typeof args.category === 'string' ? args.category.toLowerCase() : '';

  const results = KNOWLEDGE_BASE.filter((item) => {
    const matchesCategory =
      !category || item.category.toLowerCase() === category;

    const searchableText = [
      item.title,
      item.category,
      item.content,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    const matchesQuery =
      !query ||
      query.split(/\s+/).some((word) => searchableText.includes(word));

    return matchesCategory && matchesQuery;
  });

  return { items: results };
}

// Compatibility wrapper for the existing server.
export function searchBooks(args = {}) {
  return { books: searchKnowledge(args).items };
}
