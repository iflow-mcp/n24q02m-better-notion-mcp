/**
 * Better Notion MCP Server
 * Using composite tools for human-friendly AI agent interactions
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { registerTools } from './tools/registry.js'

export async function initServer() {
  // Get Notion token from environment
  const notionToken = process.env.NOTION_TOKEN || 'test_token_for_testing_only'

  if (!process.env.NOTION_TOKEN) {
    console.warn('NOTION_TOKEN environment variable is required for production use')
    console.warn('Using test token for development testing only')
  }

  // Create MCP server
  const server = new Server(
    {
      name: '@n24q02m-better-notion-mcp',
      version: '1.0.0'
    },
    {
      capabilities: {
        tools: {},
        resources: {}
      }
    }
  )

  // Register composite tools
  registerTools(server, notionToken)

  // Connect stdio transport
  const transport = new StdioServerTransport()
  await server.connect(transport)
  return server
}