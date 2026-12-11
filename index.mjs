// A small client for the public, read-only API of https://talperetz.ai.
// No dependencies; needs Node 18+ (or any runtime with fetch).

const BASE = "https://talperetz.ai";

async function getJson(path) {
  const res = await fetch(new URL(path, BASE), { headers: { Accept: "application/json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`talperetz.ai answered ${res.status} for ${path}`);
  return res.json();
}

/** Every published post, newest first: [{ slug, title, description, date, url, api_url }]. */
export async function listPosts() {
  const posts = [];
  let path = "/api/v1/posts.json?limit=100";
  while (path) {
    const page = await getJson(path);
    if (!page) break;
    posts.push(...page.posts);
    path = page.next_cursor ? `/api/v1/posts.json?limit=100&cursor=${encodeURIComponent(page.next_cursor)}` : null;
  }
  return posts;
}

/** One post with its Markdown text, or null if no post has that slug. */
export function getPost(slug) {
  return getJson(`/api/v1/posts/${encodeURIComponent(slug)}.json`);
}

/** Posts whose title, description or text contains the query (case-insensitive). */
export async function searchPosts(query) {
  const needle = String(query).toLowerCase();
  const matches = [];
  for (const summary of await listPosts()) {
    const post = await getPost(summary.slug);
    if (!post) continue;
    const text = `${post.title}\n${post.description ?? ""}\n${post.markdown}`.toLowerCase();
    if (text.includes(needle)) matches.push(summary);
  }
  return matches;
}
