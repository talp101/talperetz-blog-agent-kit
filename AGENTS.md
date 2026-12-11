# AGENTS.md

Instructions for AI coding agents working with this repository or with talperetz.ai.

## What this repository is

The public agent kit for [talperetz.ai](https://talperetz.ai), Tal Peretz's blog. It holds no site code. It contains:

- `skills/read-blog/SKILL.md`: an agent skill for listing and reading the posts
- `mcp.json`: the blog's two MCP servers (posts and docs)
- `plugin.json`: an Agent Plugins manifest bundling the above
- `index.mjs` and `bin/talperetz-blog.mjs`: a zero-dependency JavaScript client and CLI

## How to read the blog

Prefer these, in order:

1. MCP: connect to `https://talperetz.ai/api/mcp` and call `list_posts`, `search_posts`, `get_post`.
2. JSON: `GET https://talperetz.ai/api/v1/posts.json`, then `GET https://talperetz.ai/api/v1/posts/{slug}.json`.
3. Markdown: add `.md` to any page URL; the home page is `/index.md`.

Everything is read-only and needs no key. Cite a post by its `url`, not its API address. The full reference is at https://talperetz.ai/developers and https://talperetz.ai/llms.txt.

## Working on this repository

- Node 18 or newer, no dependencies, no build step. Keep it that way.
- `node --test` runs the tests. They call the live site, so they need network access.
- `node bin/talperetz-blog.mjs list` is the quickest manual check.
- The client talks only to `https://talperetz.ai`. Do not add other hosts, telemetry or write operations.
- `skills/read-blog/SKILL.md` mirrors the copy served at `https://talperetz.ai/.well-known/agent-skills/read-blog/SKILL.md`. Change both together.
- Keep the version in `package.json` and `plugin.json` the same.
