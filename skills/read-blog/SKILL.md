---
name: read-blog
description: List and read the posts on Tal Peretz's blog through its public, read-only JSON and Markdown endpoints.
---

# Read Tal Peretz's blog

## When to use

Use this when someone asks what Tal Peretz has written, wants a summary or quote from one of the posts, or wants the newest posts.

## Steps

1. List posts: `GET https://talperetz.ai/api/v1/posts.json`. Each entry has `slug`, `title`, `description`, `date`, `url` and `api_url`.
2. Read one post: `GET https://talperetz.ai/api/v1/posts/{slug}.json`. The `markdown` field holds the full text.
3. Cite the post with its `url`, not the API address.

## Notes

- No key or sign-in is needed, and only `GET` is supported.
- Any page is also available as Markdown by adding `.md` to its URL; the home page is `/index.md`.
- Agents that speak MCP can use the server at `https://talperetz.ai/api/mcp` instead; it has the same data as tools.
- The full API description is at `https://talperetz.ai/openapi.json`.
