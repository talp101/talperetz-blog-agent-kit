# talperetz-blog agent kit

Tools for reading [talperetz.ai](https://talperetz.ai), Tal Peretz's blog, from an agent or a script. Everything here is read-only and needs no key.

## CLI

```bash
npx talperetz-blog list
npx talperetz-blog search pricing
npx talperetz-blog read hello-world
```

Add `--json` for JSON output.

## JavaScript client

```js
import { listPosts, getPost, searchPosts } from "talperetz-blog";

const posts = await listPosts();
const post = await getPost(posts[0].slug);
```

## Agent skills

```bash
npx skills add talp101/talperetz-blog-agent-kit
```

Installs three skills:

| Skill | Use it to |
| --- | --- |
| `read-blog` | List the posts and read one in full |
| `search-blog` | Find which posts mention a topic |
| `connect-blog-mcp` | Set up the blog's MCP servers in a client |

## MCP servers

| Server | Address | Tools |
| --- | --- | --- |
| Posts | `https://talperetz.ai/api/mcp` | `list_posts`, `get_post`, `search_posts` |
| Docs | `https://talperetz.ai/api/docs-mcp` | `list_docs`, `get_doc`, `search_docs` |

Both are in [mcp.json](mcp.json). The posts server is listed in the official MCP Registry as `ai.talperetz/blog`.

## Agent plugin

[plugin.json](plugin.json) bundles the skill and the MCP servers as an [Agent Plugin](https://agent-plugins.org).

## More

- API docs: https://talperetz.ai/developers
- MCP docs: https://talperetz.ai/mcp
- Site index for agents: https://talperetz.ai/llms.txt
