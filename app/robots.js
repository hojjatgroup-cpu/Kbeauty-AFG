export const dynamic = "force-static";

const PRIVATE = ["/admin/", "/account/", "/api/"];
// AI assistants and search engines are explicitly welcome
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Bingbot", "Applebot", "Applebot-Extended"];

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: PRIVATE }, ...AI.map((a) => ({ userAgent: a, allow: "/", disallow: PRIVATE }))],
    sitemap: "https://kbeautyaf.com/sitemap.xml",
  };
}
