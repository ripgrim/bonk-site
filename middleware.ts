import { next, rewrite } from "@vercel/functions/middleware";

export const config = { matcher: ["/", "/changelog"] };

const bots = /discordbot|twitterbot|slackbot|facebookexternalhit|telegrambot|whatsapp|linkedinbot|embedly|redditbot/i;

export default function middleware(request: Request) {
  if (bots.test(request.headers.get("user-agent") ?? "")) return rewrite(new URL("/api/share", request.url));
  return next();
}
