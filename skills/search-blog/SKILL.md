---
name: search-blog
description: Find which posts on Tal Peretz's blog mention a topic, using its keyword search endpoints.
---

# Search Tal Peretz's blog

## When to use

Use this when someone asks whether Tal Peretz has written about a topic, or wants the posts that mention a particular word, company or idea. To read a post you already know, use `read-blog` instead.

## Steps

1. Ask in plain language: `POST https://talperetz.ai/ask` with the JSON body `{"query":{"text":"your question"}}`. The response lists matching posts under `results`, each with `name`, `url` and `description`.
2. If `_meta.response_type` is `failure` with the code `NO_RESULTS`, no post contains those words. Try one or two different words before concluding the topic is not covered.
3. Open a result in full by adding `.md` to its `url`.

## Notes

- The search matches words, not meaning. Search for the specific terms a post would use.
- Agents that speak MCP can call the `search_posts` tool at `https://talperetz.ai/api/mcp` instead.
- No key is needed. Requests are limited to 120 a minute.
