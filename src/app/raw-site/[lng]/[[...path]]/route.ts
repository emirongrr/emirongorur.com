import { STACKS } from "@components/SkillsSection/Skills/stacks";
import {
  type Locale,
  routeLabels,
  routeMetadata,
  siteConfig,
} from "../../../config/site";
import { useTranslation } from "../../../i18n";
import { languages } from "../../../i18n/settings";
import {
  formatDate,
  getAllPosts,
  getPost,
  getPostSlugs,
  renderBody,
} from "../../../lib/blog";
import { escapeHtml as e } from "../../../lib/html";
import { getFeaturedProjects } from "../../../lib/projects";

/**
 * Text-only edition, served on raw.emirongorur.com (see src/proxy.ts).
 * Route handlers return the HTML directly, so no framework JavaScript, fonts
 * or images are ever sent: each page is a single request.
 */
export const dynamic = "force-static";
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return languages.flatMap((lng) => [
    { lng, path: [] as string[] },
    ...slugs.map((slug) => ({ lng, path: ["blog", slug] })),
  ]);
}

const css =
  "body{background:#fff;color:#000;font:17px/1.6 system-ui,sans-serif;max-width:42rem;margin:0 auto;padding:1.5rem;overflow-wrap:break-word}h1,h2,h3{line-height:1.25}h1{font-size:1.6rem}h2{font-size:1.25rem;margin-top:2.2rem}h3{font-size:1.05rem}a{color:#00c}blockquote{margin:1rem 0;padding-left:1rem;border-left:2px solid #000}.table-scroll{overflow-x:auto}table{border-collapse:collapse}th,td{border:1px solid #999;padding:.35rem .6rem;text-align:left;vertical-align:top}";

const contentSecurityPolicy =
  "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

function page(options: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  body: string;
  canonical?: string | null;
  translated?: boolean;
}) {
  const { locale, path, title, description, body } = options;
  const mainUrl = `${siteConfig.url}/${locale}${path}`;
  const other: Locale = locale === "tr" ? "en" : "tr";
  const fullVersion = locale === "tr" ? "Tam sürüm" : "Full version";

  const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)}</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${e(options.canonical || mainUrl)}"><link rel="icon" href="data:,"><style>${css}</style></head><body><nav><a href="/${locale}">${e(siteConfig.name)}</a> | <a href="/${other}${options.translated === false ? "" : path}" lang="${other}">${other === "tr" ? "Türkçe" : "English"}</a> | <a href="${mainUrl}">${fullVersion}</a></nav><main>${body}</main></body></html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Language": locale,
      "Content-Security-Policy": contentSecurityPolicy,
    },
  });
}

async function homeBody(locale: Locale) {
  const { i18n } = await useTranslation(locale, [
    "landing",
    "about",
    "projects",
  ]);
  const landing = i18n.getFixedT(locale, "landing");
  const about = i18n.getFixedT(locale, "about");
  const projectText = i18n.getFixedT(locale, "projects");
  const labels = routeLabels[locale];
  const contact = locale === "tr" ? "İletişim" : "Contact";

  const [mainContent, quote] = about("aboutContent").split("\n\n> ");
  const projects = await getFeaturedProjects({
    portfolio: projectText("portfolioDescription"),
    ethrex: projectText("ethrexDescription"),
  });

  const paragraphs = mainContent
    .split("\n\n")
    .map((paragraph) => `<p>${e(paragraph)}</p>`)
    .join("");
  const posts = (await getAllPosts(locale))
    .map(
      (post) =>
        `<li><a href="/${locale}/blog/${post.slug}">${e(post.title)}</a> (${formatDate(post.published, locale)})</li>`,
    )
    .join("");
  const projectItems = projects
    .map(
      (project) =>
        `<li><a href="${e(project.href)}">${e(project.name)}</a>: ${e(project.tagline)}</li>`,
    )
    .join("");
  const socials = [
    ["GitHub", siteConfig.social.github],
    ["LinkedIn", siteConfig.social.linkedin],
    ["X", siteConfig.social.x],
    ["Farcaster", siteConfig.social.farcaster],
  ]
    .map(([name, href]) => `<li><a href="${href}">${name}</a></li>`)
    .join("");

  return [
    `<h1>${e(landing("landingTitle"))}</h1><p>${e(landing("landingContent"))}</p>`,
    posts ? `<h2>${labels.blog}</h2><ul>${posts}</ul>` : "",
    `<h2>${labels.about}</h2>${paragraphs}`,
    quote ? `<blockquote>${e(quote)}</blockquote>` : "",
    `<p>${e(about("resumeNotice"))}</p>`,
    `<h2>${e(about("technologiesSkills"))}</h2><p>${e(Object.keys(STACKS).join(", "))}</p>`,
    `<h2>${labels.projects}</h2><ul>${projectItems}</ul>`,
    `<h2>${contact}</h2><ul><li><a href="mailto:${siteConfig.email}">${siteConfig.email}</a></li>${socials}</ul>`,
  ].join("");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lng: string; path?: string[] }> },
) {
  const { lng, path = [] } = await params;
  if (!languages.includes(lng)) {
    return new Response("Not found", { status: 404 });
  }
  const locale: Locale = lng === "tr" ? "tr" : "en";

  if (path.length === 0) {
    const { title, description } = routeMetadata[locale].home;
    const body = await homeBody(locale);
    return page({ locale, path: "", title, description, body });
  }

  const isPost = path.length === 2 && path[0] === "blog";
  const post = isPost ? await getPost(path[1], locale) : null;
  if (!post) return new Response("Not found", { status: 404 });

  return page({
    locale,
    path: `/blog/${post.slug}`,
    canonical: post.canonicalLink,
    translated: post.languages.length > 1,
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    body: `<article><h1>${e(post.title)}</h1><p>${e(siteConfig.name)}, <time datetime="${post.published}">${formatDate(post.published, locale)}</time></p>${renderBody(post, { images: false })}</article>`,
  });
}
