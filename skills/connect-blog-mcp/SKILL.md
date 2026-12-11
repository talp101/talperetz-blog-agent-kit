---
name: connect-blog-mcp
description: Connect an MCP client to the servers for Tal Peretz's blog, one for the posts and one for the API documentation.
---

# Connect to the MCP servers for Tal Peretz's blog

## When to use

Use this when an agent or its user wants the blog available as MCP tools, for example to keep reading new posts over several sessions, or when setting up a client configuration.

## Steps

1. Add the posts server: `https://talperetz.ai/api/mcp` (Streamable HTTP, no key). Tools: `list_posts`, `get_post`, `search_posts`.
2. Optionally add the docs server: `https://talperetz.ai/api/docs-mcp`. Tools: `list_docs`, `get_doc`, `search_docs`. It answers questions about the blog's API, not about the posts.
3. In a JSON client configuration:

```json
{
  "mcpServers": {
    "talperetz-blog": { "type": "http", "url": "https://talperetz.ai/api/mcp" },
    "talperetz-blog-docs": { "type": "http", "url": "https://talperetz.ai/api/docs-mcp" }
  }
}
```

4. Check the connection by calling `list_posts`.

## Notes

- Both servers are read-only and stateless; there is nothing to sign in to.
- The posts server is in the official MCP Registry as `ai.talperetz/blog`.
- Server card: `https://talperetz.ai/.well-known/mcp/server-card.json`.
