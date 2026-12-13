import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const CRAWLERS = [
  '*',
  'Googlebot',
  'Bingbot',
  'Applebot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'Amazonbot',
  'DuckAssistBot',
  'MistralAI-User',
  'CCBot',
];

export function GET() {
  const rules = CRAWLERS.map((agent) => `User-agent: ${agent}\nAllow: /\nDisallow: /api/`).join('\n\n');
  const body = [
    '# Insta Downloader is updated often. All pages are open to crawl (/llms.txt for AI assistants); only /api/ is off limits.',
    '',
    rules,
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
