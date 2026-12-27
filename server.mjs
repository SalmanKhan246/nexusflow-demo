import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { BOOK_TOOLS, SEARCH_BOOKS, searchBooks } from './catalog.mjs';

import { prepareMcp } from './cors.mjs';
import { serveDiscovery } from './discovery.mjs';

const PORT = Number(process.env.PORT) || 7107;

// The sites allowed to call this server from another origin.
// Leave empty when the website and MCP server share one origin.
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';

function nexusFlowServer() {
  const server = new Server(
    { name: 'nexusflow', version: '1.0.0' },
    { capabilities: { tools: {} } }
  );

  // Tell the AI assistant which knowledge-base tools are available.
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: BOOK_TOOLS,
  }));

  // Handle requests to search the NexusFlow knowledge base.
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name !== SEARCH_BOOKS) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Unknown tool ${params.name}`,
          },
        ],
      };
    }

    const found = searchBooks(params.arguments ?? {});

    if ('error' in found) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: found.error,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(found.books),
        },
      ],
    };
  });

  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) {
    return;
  }

  const server = nexusFlowServer();

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  response.on('close', () => {
    void transport.close();
    void server.close();
  });

  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));

  response
    .writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
    })
    .end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');

  console.log(`Incoming request: ${request.method} ${pathname}`);

  if (serveDiscovery(request, response, pathname, PORT)) {
    return;
  }

  const handled =
    pathname === '/api/mcp'
      ? handleMcp(request, response)
      : handlePage(response);

  handled.catch((error) => {
    console.error(error);
    response.writeHead(500).end();
  });
}).listen(PORT, () => {
  console.log(`NexusFlow running on http://localhost:${PORT}`);
});
