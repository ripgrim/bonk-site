import { next, rewrite } from "@vercel/functions/middleware";

export const config = { matcher: ["/", "/changelog", "/changelog/:path*"] };

const bots = /discordbot|twitterbot|slackbot|facebookexternalhit|telegrambot|whatsapp|linkedinbot|embedly|redditbot/i;

export default function middleware(request: Request) {
  if (!bots.test(request.headers.get("user-agent") ?? "")) return next();
  const share = new URL("/api/share", request.url);
  const path = new URL(request.url).pathname.replace(/\/+$/, "");
  if (path === "/changelog") share.searchParams.set("entry", "latest");
  else if (path.startsWith("/changelog/")) share.searchParams.set("entry", decodeURIComponent(path.slice("/changelog/".length)));
  return rewrite(share);
}
