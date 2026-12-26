# NexusFlow – AI-Powered SaaS Support Assistant

NexusFlow is a demonstration project exploring how AI-powered customer support can help SaaS businesses deliver faster, more accessible and consistent customer experiences.

Built using **TensorPass AI Connect** and a **Model Context Protocol (MCP) server**, NexusFlow connects an AI support assistant to a structured product knowledge base.

## Features

- **AI Support Assistant:** Answers product and customer-support questions using the NexusFlow knowledge base.
- **Knowledge Base:** Organised information covering product features, pricing, onboarding, billing, security and troubleshooting.
- **Product Information:** Explains the demonstration subscription plans and their illustrative features.
- **Troubleshooting Guidance:** Provides guidance for common website, assistant and connection issues.
- **SaaS Website:** Includes Home, Features, Pricing, Knowledge Base and AI Support Assistant sections.

## Technology

- JavaScript
- Node.js
- TensorPass AI Connect Web Components
- Model Context Protocol (MCP)
- HTML and CSS

## How It Works

1. The website provides an interface for visitors to interact with the AI Support Assistant.
2. TensorPass AI Connect provides the AI chat integration.
3. The MCP server exposes a knowledge-search tool named `search_nexusflow_knowledge`.
4. The assistant uses this tool to retrieve relevant information from the NexusFlow knowledge base.
5. Responses are generated using the available product information. Unsupported information should not be presented as fact.

## Running the Project Locally

Install the project dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server runs on port `7107`:

```text
http://localhost:7107
```

The MCP endpoint is:

```text
/api/mcp
```

## Demonstration Pricing

| Plan | Illustrative price |
|---|---:|
| Starter | $15/month |
| Growth | $35/month |
| Scale | $75/month |

These prices and plan features are illustrative prototype content, not live commercial offers.

## Prototype Limitations

NexusFlow is a learning and demonstration prototype, not a production-ready SaaS service.

- It does not process payments or issue invoices.
- It does not create customer accounts or manage subscriptions.
- It does not execute subscription renewals or cancellations.
- Its security has not undergone a formal production audit.
- Visitors should not submit sensitive or confidential information.

## Project Purpose
This project was developed as a practical exploration of TensorPass AI Connect, MCP-based tool integration and AI-powered SaaS customer-support experiences.

It demonstrates how a structured knowledge base can be connected to an AI assistant to support product discovery, customer enquiries and troubleshooting.
