import assert from "node:assert/strict";
import { test } from "node:test";
import { getPost, listPosts } from "./index.mjs";

test("lists posts and reads the first one", async () => {
  const posts = await listPosts();
  assert.ok(Array.isArray(posts));
  if (posts.length === 0) return;
  const post = await getPost(posts[0].slug);
  assert.equal(post.slug, posts[0].slug);
  assert.equal(typeof post.markdown, "string");
});

test("an unknown slug gives null", async () => {
  assert.equal(await getPost("no-such-post-here"), null);
});
