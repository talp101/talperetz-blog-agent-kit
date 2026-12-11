#!/usr/bin/env node
import { getPost, listPosts, searchPosts } from "../index.mjs";

const HELP = `talperetz-blog: read Tal Peretz's blog (https://talperetz.ai) from the terminal

Usage:
  talperetz-blog list              List every post, newest first
  talperetz-blog read <slug>       Print one post as Markdown
  talperetz-blog search <words>    List posts containing the words

Options:
  --json     Print JSON instead of text
  --help     Show this help`;

const args = process.argv.slice(2);
const json = args.includes("--json");
const [command, ...rest] = args.filter((a) => !a.startsWith("--"));

const row = (p) => `${p.date}  ${p.slug.padEnd(28)}  ${p.title}`;
const print = (posts) => console.log(json ? JSON.stringify(posts, null, 2) : posts.map(row).join("\n") || "No posts.");

try {
  if (!command || args.includes("--help")) {
    console.log(HELP);
  } else if (command === "list") {
    print(await listPosts());
  } else if (command === "read") {
    if (!rest[0]) throw new Error("Give a slug: talperetz-blog read <slug>");
    const post = await getPost(rest[0]);
    if (!post) throw new Error(`No post has the slug "${rest[0]}". Run: talperetz-blog list`);
    console.log(json ? JSON.stringify(post, null, 2) : `# ${post.title}\n\n${post.date} · ${post.url}\n\n${post.markdown}`);
  } else if (command === "search") {
    if (!rest.length) throw new Error("Give some words: talperetz-blog search <words>");
    print(await searchPosts(rest.join(" ")));
  } else {
    throw new Error(`Unknown command "${command}".\n\n${HELP}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
