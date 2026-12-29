import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

export type LocaleCode = "en" | "ru" | "es";

interface JsonLdContext {
  docsRoot: string;
  siteUrl: string;
  relativePath: string;
  locale: LocaleCode;
  canonical: string;
  title: string;
  description?: string;
  frontmatter: Record<string, unknown>;
}

interface ChildEntry {
  name: string;
  url: string;
  order: number;
}

interface FaqItem {
  question: string;
  answer: string;
}

const localeUrlPrefix: Record<LocaleCode, string> = {
  en: "",
  ru: "ru/",
  es: "es/",
};

const localeHomeName: Record<LocaleCode, string> = {
  en: "BiXBiT Docs",
  ru: "Документация BiXBiT",
  es: "Documentación BiXBiT",
};

const gitLastmodCache = new Map<string, string | undefined>();
const pageMetaCache = new Map<string, { title: string; order: number }>();

export function getGitLastmod(docsRoot: string, filePath: string): string | undefined {
  if (gitLastmodCache.has(filePath)) return gitLastmodCache.get(filePath);
  if (!existsSync(filePath)) {
    gitLastmodCache.set(filePath, undefined);
    return undefined;
  }
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", filePath], {
      cwd: docsRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const value = out || undefined;
    gitLastmodCache.set(filePath, value);
    return value;
  } catch {
    gitLastmodCache.set(filePath, undefined);
    return undefined;
  }
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\+\+([^+]+)\+\+/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function readPageMeta(filePath: string): { title: string; order: number } {
  const cached = pageMetaCache.get(filePath);
  if (cached) return cached;

  let title = "";
  let order = 0;

  if (existsSync(filePath)) {
    const raw = readFileSync(filePath, "utf8");
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;

    if (fmMatch) {
      const titleMatch = fmMatch[1].match(/^title:\s*(.+)$/m);
      if (titleMatch) {
        title = titleMatch[1].trim().replace(/^['"]|['"]$/g, "");
      }
      const orderMatch = fmMatch[1].match(/^order:\s*(-?\d+(?:\.\d+)?)/m);
      if (orderMatch) {
        order = Number(orderMatch[1]);
      }
    }

    if (!title) {
      const h1Match = body.match(/^#\s+(.+)$/m);
      if (h1Match) {
        title = stripMarkdown(h1Match[1]);
      }
    }
  }

  const meta = { title, order };
  pageMetaCache.set(filePath, meta);
  return meta;
}

function extractFaqFromMarkdown(filePath: string): FaqItem[] {
  if (!existsSync(filePath)) return [];
  const raw = readFileSync(filePath, "utf8");
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const lines = body.split(/\r?\n/);

  let inFaq = false;
  let currentQ = "";
  let currentALines: string[] = [];
  const items: FaqItem[] = [];

  const flush = () => {
    const q = stripMarkdown(currentQ);
    const a = stripMarkdown(currentALines.join(" "));
    if (q && a) items.push({ question: q, answer: a });
    currentQ = "";
    currentALines = [];
  };

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (inFaq) {
        flush();
        break;
      }
      if (/^(faq|frequently asked questions|часто задаваемые вопросы|preguntas frecuentes)\b/i.test(h2[1].trim())) {
        inFaq = true;
      }
      continue;
    }

    if (!inFaq) continue;

    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flush();
      currentQ = h3[1];
      continue;
    }

    if (currentQ && line.trim()) {
      currentALines.push(line.trim());
    }
  }

  if (inFaq) flush();
  return items;
}

function buildLocalizedUrl(siteUrl: string, locale: LocaleCode, sharedPath: string): string {
  const sitePath = sharedPath.replace(/index\.md$/, "").replace(/\.md$/, ".html");
  return new URL(`${localeUrlPrefix[locale]}${sitePath}`, `${siteUrl}/`).href;
}

function buildBreadcrumbs(ctx: JsonLdContext, sharedPagePath: string) {
  const homeUrl = buildLocalizedUrl(ctx.siteUrl, ctx.locale, "index.md");
  const listItems: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: localeHomeName[ctx.locale],
      item: homeUrl,
    },
  ];

  const isIndex = sharedPagePath.endsWith("/index.md");
  const segments = sharedPagePath.split("/");
  const folderSegments = isIndex ? segments.slice(0, -2) : segments.slice(0, -1);

  let accPath = "";
  for (const seg of folderSegments) {
    accPath = accPath ? `${accPath}/${seg}` : seg;
    const indexRel = `${accPath}/index.md`;
    const indexAbs = resolve(ctx.docsRoot, ctx.locale, indexRel);
    const meta = readPageMeta(indexAbs);
    listItems.push({
      "@type": "ListItem",
      position: listItems.length + 1,
      name: meta.title || seg.replace(/_/g, " "),
      item: buildLocalizedUrl(ctx.siteUrl, ctx.locale, indexRel),
    });
  }

  listItems.push({
    "@type": "ListItem",
    position: listItems.length + 1,
    name: ctx.title,
    item: ctx.canonical,
  });

  return {
    "@type": "BreadcrumbList",
    itemListElement: listItems,
  };
}

function getSectionChildren(ctx: JsonLdContext, sharedPagePath: string): ChildEntry[] {
  const sectionRelDir = dirname(sharedPagePath);
  const sectionAbsDir = resolve(ctx.docsRoot, ctx.locale, sectionRelDir);
  if (!existsSync(sectionAbsDir)) return [];

  const entries: ChildEntry[] = [];
  for (const dirent of readdirSync(sectionAbsDir, { withFileTypes: true })) {
    if (dirent.name.startsWith(".")) continue;

    if (dirent.isDirectory()) {
      const childIndexAbs = join(sectionAbsDir, dirent.name, "index.md");
      if (!existsSync(childIndexAbs)) continue;
      const meta = readPageMeta(childIndexAbs);
      const childShared =
        sectionRelDir === "." ? `${dirent.name}/index.md` : `${sectionRelDir}/${dirent.name}/index.md`;
      entries.push({
        name: meta.title || dirent.name.replace(/_/g, " "),
        url: buildLocalizedUrl(ctx.siteUrl, ctx.locale, childShared),
        order: meta.order,
      });
    } else if (dirent.isFile() && dirent.name.endsWith(".md") && dirent.name !== "index.md" && dirent.name !== "docs.md") {
      const childAbs = join(sectionAbsDir, dirent.name);
      const meta = readPageMeta(childAbs);
      const childShared = sectionRelDir === "." ? dirent.name : `${sectionRelDir}/${dirent.name}`;
      entries.push({
        name: meta.title || dirent.name.replace(/\.md$/, "").replace(/_/g, " "),
        url: buildLocalizedUrl(ctx.siteUrl, ctx.locale, childShared),
        order: meta.order,
      });
    }
  }

  return entries.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

function getFaqItems(frontmatter: Record<string, unknown>, filePath: string): FaqItem[] {
  if (Array.isArray(frontmatter.faq)) {
    const fromFm = frontmatter.faq
      .filter((item): item is { question?: string; q?: string; answer?: string; a?: string } =>
        Boolean(item && typeof item === "object"),
      )
      .map((item) => ({
        question: String(item.question ?? item.q ?? "").trim(),
        answer: String(item.answer ?? item.a ?? "").trim(),
      }))
      .filter((item) => item.question && item.answer);
    if (fromFm.length > 0) return fromFm;
  }
  return extractFaqFromMarkdown(filePath);
}

export function buildPageJsonLd(ctx: JsonLdContext): Record<string, unknown> | null {
  const sharedPagePath = ctx.relativePath.replace(/^(en|ru|es)\//, "");
  if (sharedPagePath === "docs.md") return null;

  const websiteId = `${ctx.siteUrl}/#website`;
  const orgId = "https://bixbit.io/#organization";

  // Locale homepages: WebSite + Organization
  if (sharedPagePath === "index.md") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: "BiXBiT Docs",
          url: `${ctx.siteUrl}/`,
          inLanguage: ["en", "ru", "es"],
          publisher: { "@id": orgId },
        },
        {
          "@type": "Organization",
          "@id": orgId,
          name: "BiXBiT",
          url: "https://bixbit.io/en/",
          logo: {
            "@type": "ImageObject",
            url: `${ctx.siteUrl}/images/logo.svg`,
          },
          sameAs: ["https://bixbit.io/en/", "https://ams.bixbit.io/"],
        },
      ],
    };
  }

  const graph: Record<string, unknown>[] = [];
  const filePath = resolve(ctx.docsRoot, ctx.locale, sharedPagePath);

  // Section index pages: CollectionPage + ItemList + BreadcrumbList
  if (sharedPagePath.endsWith("/index.md")) {
    const children = getSectionChildren(ctx, sharedPagePath);
    const collectionPage: Record<string, unknown> = {
      "@type": "CollectionPage",
      "@id": ctx.canonical,
      name: ctx.title,
      url: ctx.canonical,
      inLanguage: ctx.locale,
      isPartOf: { "@id": websiteId },
    };

    if (ctx.description) {
      collectionPage.description = ctx.description;
    }

    if (children.length > 0) {
      collectionPage.mainEntity = {
        "@type": "ItemList",
        itemListElement: children.map((child, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: child.name,
          url: child.url,
        })),
      };
    }

    graph.push(collectionPage, buildBreadcrumbs(ctx, sharedPagePath));
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // Article pages: TechArticle + BreadcrumbList (+ FAQPage / HowTo when present)
  const dateModified = getGitLastmod(ctx.docsRoot, filePath);
  const abstract =
    typeof ctx.frontmatter.abstract === "string" && ctx.frontmatter.abstract.trim()
      ? ctx.frontmatter.abstract.trim()
      : undefined;

  const article: Record<string, unknown> = {
    "@type": "TechArticle",
    "@id": `${ctx.canonical}#article`,
    headline: ctx.title,
    url: ctx.canonical,
    inLanguage: ctx.locale,
    isPartOf: { "@id": websiteId },
    publisher: {
      "@type": "Organization",
      "@id": orgId,
      name: "BiXBiT",
      url: "https://bixbit.io/en/",
    },
  };

  if (ctx.description) article.description = ctx.description;
  if (abstract) article.abstract = abstract;
  if (dateModified) article.dateModified = dateModified;

  graph.push(article);

  // Optional HowTo from frontmatter: howTo: [{ name, text?, anchor? }]
  if (Array.isArray(ctx.frontmatter.howTo) && ctx.frontmatter.howTo.length > 0) {
    const steps = ctx.frontmatter.howTo
      .filter((s): s is { name?: string; text?: string; anchor?: string } => Boolean(s && typeof s === "object"))
      .map((s, idx) => {
        const step: Record<string, unknown> = {
          "@type": "HowToStep",
          position: idx + 1,
          name: String(s.name ?? "").trim(),
        };
        if (s.text) step.text = String(s.text).trim();
        if (s.anchor) step.url = `${ctx.canonical}#${String(s.anchor).replace(/^#/, "")}`;
        return step;
      })
      .filter((s) => Boolean(s.name));

    if (steps.length > 0) {
      graph.push({
        "@type": "HowTo",
        "@id": `${ctx.canonical}#howto`,
        name: ctx.title,
        inLanguage: ctx.locale,
        step: steps,
      });
    }
  }

  // Automatic FAQPage from frontmatter `faq` or `## FAQ` section in markdown
  const faqItems = getFaqItems(ctx.frontmatter, filePath);
  if (faqItems.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${ctx.canonical}#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  graph.push(buildBreadcrumbs(ctx, sharedPagePath));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
