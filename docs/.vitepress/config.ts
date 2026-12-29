import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";
import llmstxt from "vitepress-plugin-llms";
import { getPublicImageDimensions } from "./imageDimensions";
import { buildPageJsonLd, getGitLastmod, serializeJsonLd } from "./jsonld";
import { navEn, navEs, navRu, withLocalizedSidebar } from "./sidebar";
import { generateDistWebpImages, getWebpSrcIfLocalImage } from "./webp";

const base = "/";
const siteUrl = "https://docs.bixbit.io";
const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const locales = [
  { code: "en", dir: "en", hreflang: "en", ogLocale: "en_US", urlPrefix: "", defaultOgImage: "/images/og-docs.png" },
  { code: "ru", dir: "ru", hreflang: "ru", ogLocale: "ru_RU", urlPrefix: "ru/", defaultOgImage: "/images/og-docs-ru.png" },
  { code: "es", dir: "es", hreflang: "es", ogLocale: "es_ES", urlPrefix: "es/", defaultOgImage: "/images/og-docs-es.png" },
] as const;

type LocaleCode = (typeof locales)[number]["code"];

function getPageLocale(relativePath: string): LocaleCode {
  if (relativePath.startsWith("ru/")) return "ru";
  if (relativePath.startsWith("es/")) return "es";
  return "en";
}

function getSharedPagePath(relativePath: string) {
  return relativePath.replace(/^(en|ru|es)\//, "");
}

function toSitePath(sharedPagePath: string) {
  return sharedPagePath.replace(/index\.md$/, "").replace(/\.md$/, ".html");
}

function getLocalizedUrl(locale: LocaleCode, sharedPagePath: string) {
  const sitePath = toSitePath(sharedPagePath);
  const prefix = locales.find((item) => item.code === locale)?.urlPrefix ?? "";
  return new URL(`${prefix}${sitePath}`, `${siteUrl}/`).href;
}

function getCanonicalUrl(relativePath: string) {
  const locale = getPageLocale(relativePath);
  return getLocalizedUrl(locale, getSharedPagePath(relativePath));
}

function getAbsoluteUrl(url: string) {
  return new URL(url, `${siteUrl}/`).href;
}

function localePageExists(locale: LocaleCode, sharedPagePath: string) {
  const dir = locales.find((item) => item.code === locale)?.dir ?? locale;
  return existsSync(resolve(docsRoot, dir, sharedPagePath));
}

function getAlternateLinks(relativePath: string) {
  const sharedPagePath = getSharedPagePath(relativePath);

  if (sharedPagePath === "docs.md") return [];

  const links: [string, Record<string, string>][] = [];

  for (const locale of locales) {
    if (!localePageExists(locale.code, sharedPagePath)) continue;
    links.push([
      "link",
      {
        rel: "alternate",
        hreflang: locale.hreflang,
        href: getLocalizedUrl(locale.code, sharedPagePath),
      },
    ]);
  }

  if (localePageExists("en", sharedPagePath)) {
    links.push([
      "link",
      {
        rel: "alternate",
        hreflang: "x-default",
        href: getLocalizedUrl("en", sharedPagePath),
      },
    ]);
  }

  return links;
}

function getSitemapUrlToSourcePath(url: string) {
  const cleanUrl = url.replace(/^\/+/, "");
  let locale: LocaleCode = "en";
  let rest = cleanUrl;

  if (cleanUrl.startsWith("ru/")) {
    locale = "ru";
    rest = cleanUrl.slice(3);
  } else if (cleanUrl.startsWith("es/")) {
    locale = "es";
    rest = cleanUrl.slice(3);
  }

  const sharedPagePath =
    rest === "" || rest.endsWith("/")
      ? `${rest}index.md`
      : rest.endsWith(".html")
        ? rest.replace(/\.html$/, ".md")
        : `${rest}.md`;

  return {
    locale,
    sharedPagePath,
    filePath: resolve(docsRoot, locale, sharedPagePath),
  };
}

function getSitemapAlternateLinks(sharedPagePath: string) {
  const links: { url: string; lang: string }[] = [];

  for (const locale of locales) {
    if (!localePageExists(locale.code, sharedPagePath)) continue;
    links.push({
      lang: locale.hreflang,
      url: getLocalizedUrl(locale.code, sharedPagePath),
    });
  }

  if (localePageExists("en", sharedPagePath)) {
    links.push({
      lang: "x-default",
      url: getLocalizedUrl("en", sharedPagePath),
    });
  }

  return links.length > 0 ? links : undefined;
}

const localSearchOptions = {
  locales: {
    root: {
      translations: {
        button: {
          buttonText: "Search",
          buttonAriaLabel: "Search documentation",
        },
        modal: {
          noResultsText: "No results found",
          resetButtonTitle: "Reset search",
          backButtonTitle: "Back",
          displayDetails: "Display detailed list",
          footer: {
            selectText: "to select",
            selectKeyAriaLabel: "enter",
            navigateText: "to navigate",
            navigateUpKeyAriaLabel: "up arrow",
            navigateDownKeyAriaLabel: "down arrow",
            closeText: "to close",
            closeKeyAriaLabel: "escape",
          },
        },
      },
    },
    ru: {
      translations: {
        button: {
          buttonText: "Поиск",
          buttonAriaLabel: "Поиск по документации",
        },
        modal: {
          noResultsText: "Ничего не найдено",
          resetButtonTitle: "Сбросить",
          backButtonTitle: "Назад",
          displayDetails: "Показать подробности",
          footer: {
            selectText: "перейти",
            selectKeyAriaLabel: "Enter",
            navigateText: "навигация",
            navigateUpKeyAriaLabel: "Стрелка вверх",
            navigateDownKeyAriaLabel: "Стрелка вниз",
            closeText: "закрыть",
            closeKeyAriaLabel: "Escape",
          },
        },
      },
    },
    es: {
      translations: {
        button: {
          buttonText: "Buscar",
          buttonAriaLabel: "Buscar en la documentación",
        },
        modal: {
          noResultsText: "No se encontraron resultados",
          resetButtonTitle: "Restablecer",
          backButtonTitle: "Atrás",
          displayDetails: "Mostrar lista detallada",
          footer: {
            selectText: "para seleccionar",
            selectKeyAriaLabel: "enter",
            navigateText: "para navegar",
            navigateUpKeyAriaLabel: "flecha arriba",
            navigateDownKeyAriaLabel: "flecha abajo",
            closeText: "para cerrar",
            closeKeyAriaLabel: "escape",
          },
        },
      },
    },
  },
};

export default defineConfig(
  withLocalizedSidebar({
    base,
    vite: {
      plugins: [
        llmstxt({
          workDir: "en",
          baseUrl: siteUrl,
          title: "BiXBiT Docs",
          description:
            "BiXBiT documentation for Antminer and Whatsminer: firmware installation and updates, overclocking, immersion cooling, SD card flashing, error codes, AMS, and Farm Protect.",
          ignoreFiles: ["docs.md", "**/docs.md"],
          sidebar: (configSidebar) => {
            if (!configSidebar || Array.isArray(configSidebar)) return configSidebar;
            const enSidebar = configSidebar["/"];
            if (!enSidebar) return configSidebar;
            const addLeadingSlash = (items: typeof enSidebar.items): typeof enSidebar.items =>
              items.map((item) => ({
                ...item,
                ...(item.link ? { link: `/${item.link.replace(/^\/+/, "")}` } : {}),
                ...(item.items ? { items: addLeadingSlash(item.items) } : {}),
              }));
            return Array.isArray(enSidebar)
              ? { "/": addLeadingSlash(enSidebar) }
              : { "/": { ...enSidebar, items: addLeadingSlash(enSidebar.items) } };
          },
        }),
      ],
      resolve: {
        alias: [
          {
            find: /^.*\/VPSidebarItem\.vue$/,
            replacement: fileURLToPath(new URL("./theme/components/VPSidebarItem.vue", import.meta.url)),
          },
        ],
      },
    },
    async buildEnd(siteConfig) {
      await generateDistWebpImages(siteConfig.outDir);
    },
    sitemap: {
      hostname: siteUrl,
      transformItems: (items) =>
        items
          .filter((item) => !/(^|\/)docs(\.html)?\/?$/.test(item.url))
          .map((item) => {
            const { sharedPagePath, filePath } = getSitemapUrlToSourcePath(item.url);
            const lastmod = getGitLastmod(docsRoot, filePath);
            const links = getSitemapAlternateLinks(sharedPagePath);
            return {
              ...item,
              ...(lastmod ? { lastmod } : {}),
              ...(links ? { links } : {}),
            };
          }),
    },
    rewrites: (id) => (id.startsWith("en/") ? id.slice(3) : id),
    transformPageData(pageData) {
      const seoTitle = typeof pageData.frontmatter.seoTitle === "string" ? pageData.frontmatter.seoTitle.trim() : "";
      const pageHeading =
        (typeof pageData.frontmatter.title === "string" && pageData.frontmatter.title.trim()) ||
        pageData.title ||
        seoTitle;
      const title = seoTitle || pageData.title;
      const description = pageData.description;
      const ogImage = pageData.frontmatter.ogImage;
      const locale = getPageLocale(pageData.relativePath);
      const canonical = getCanonicalUrl(pageData.relativePath);
      const ogLocale = locales.find((item) => item.code === locale)?.ogLocale ?? "en_US";

      if (seoTitle) {
        pageData.title = seoTitle;
        pageData.titleTemplate = ":title";
      }

      const sharedPagePath = getSharedPagePath(pageData.relativePath);
      const isSectionOrHome = sharedPagePath === "index.md" || sharedPagePath.endsWith("/index.md");
      const ogType = isSectionOrHome ? "website" : "article";
      const defaultOgImage = locales.find((item) => item.code === locale)?.defaultOgImage ?? "/images/og-docs.png";
      const resolvedOgImage =
        typeof ogImage === "string" && ogImage.trim() ? ogImage.trim() : defaultOgImage;
      const ogImageUrl = getAbsoluteUrl(resolvedOgImage);
      const ogImageDims = getPublicImageDimensions(docsRoot, resolvedOgImage);

      pageData.frontmatter.head ??= [];
      pageData.frontmatter.head.push(
        ["link", { rel: "canonical", href: canonical }],
        ...getAlternateLinks(pageData.relativePath),
        ["meta", { property: "og:site_name", content: "BiXBiT Docs" }],
        ["meta", { property: "og:title", content: title }],
        ["meta", { property: "og:url", content: canonical }],
        ["meta", { property: "og:type", content: ogType }],
        ["meta", { property: "og:locale", content: ogLocale }],
        ["meta", { property: "og:image", content: ogImageUrl }],
        ["meta", { property: "og:image:alt", content: title || "BiXBiT Docs" }],
        ["meta", { name: "twitter:card", content: "summary_large_image" }],
        ["meta", { name: "twitter:title", content: title }],
        ["meta", { name: "twitter:image", content: ogImageUrl }],
      );

      if (ogImageDims) {
        pageData.frontmatter.head.push(
          ["meta", { property: "og:image:width", content: String(ogImageDims.width) }],
          ["meta", { property: "og:image:height", content: String(ogImageDims.height) }],
        );
      }

      if (description) {
        pageData.frontmatter.head.push(
          ["meta", { property: "og:description", content: description }],
          ["meta", { name: "twitter:description", content: description }],
        );
      }

      const jsonLd = buildPageJsonLd({
        docsRoot,
        siteUrl,
        relativePath: pageData.relativePath,
        locale,
        canonical,
        title: pageHeading,
        description: description || undefined,
        frontmatter: pageData.frontmatter,
      });

      if (jsonLd) {
        pageData.frontmatter.head.push(["script", { type: "application/ld+json" }, serializeJsonLd(jsonLd)]);
      }
    },
    head: [
      ["link", { rel: "icon", type: "image/png", href: `${base}favicon-512.png` }],
      ["link", { rel: "apple-touch-icon", href: `${base}favicon-512.png` }],
      ["link", { rel: "mask-icon", href: `${base}images/logo.svg`, color: "#d9017a" }],
    ],
    markdown: {
      image: {
        lazyLoading: true,
      },
      config(md) {
        md.inline.ruler.before("emphasis", "underline", (state, silent) => {
          const match = /^\+\+(.+?)\+\+/.exec(state.src.slice(state.pos));
          if (!match) return false;
          if (!silent) {
            const token = state.push("html_inline", "", 0);
            token.content = `<u>${md.renderInline(match[1])}</u>`;
          }
          state.pos += match[0].length;
          return true;
        });

        const defaultImageRender =
          md.renderer.rules.image ??
          ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

        md.renderer.rules.image = (tokens, idx, options, env, self) => {
          const token = tokens[idx];
          const src = token.attrGet("src") ?? "";
          if (!token.attrGet("loading")) token.attrSet("loading", "lazy");
          if (!token.attrGet("decoding")) token.attrSet("decoding", "async");

          if (!token.attrGet("width") && !token.attrGet("height")) {
            const dims = getPublicImageDimensions(docsRoot, src, 1600);
            if (dims) {
              token.attrSet("width", String(dims.width));
              token.attrSet("height", String(dims.height));
            }
          }

          const imgHtml = defaultImageRender(tokens, idx, options, env, self);
          if (process.argv.includes("build")) {
            const webpSrc = getWebpSrcIfLocalImage(docsRoot, src);
            if (webpSrc) {
              const escapedWebpSrc = webpSrc.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
              return `<picture><source :srcset="'${escapedWebpSrc}'" type="image/webp">${imgHtml}</picture>`;
            }
          }
          return imgHtml;
        };
      },
    },
    themeConfig: {
      logo: {
        light: "/images/logo.svg",
        dark: "/images/logo-dark.svg",
        alt: "AMS Docs",
      },
      search: {
        provider: "local",
        options: localSearchOptions,
      },
    },
    locales: {
      root: {
        label: "English",
        lang: "en-US",
        title: "Documentation",
        description: "Documentation",
        themeConfig: {
          nav: navEn,
          outline: { label: "On this page", level: [1, 6] },
          docFooter: { prev: "Previous", next: "Next" },
          sidebarMenuLabel: "Menu",
          returnToTopLabel: "Return to top",
          darkModeSwitchLabel: "Appearance",
          lightModeSwitchTitle: "Switch to light theme",
          darkModeSwitchTitle: "Switch to dark theme",
          langMenuLabel: "Change language",
          skipToContentLabel: "Skip to content",
        },
      },
      ru: {
        label: "Русский",
        lang: "ru-RU",
        link: "/ru/",
        title: "Документация",
        description: "Документация",
        themeConfig: {
          nav: navRu,
          outline: { label: "На этой странице", level: [1, 6] },
          docFooter: { prev: "Назад", next: "Далее" },
          sidebarMenuLabel: "Меню",
          returnToTopLabel: "Наверх",
          darkModeSwitchLabel: "Тема оформления",
          lightModeSwitchTitle: "Светлая тема",
          darkModeSwitchTitle: "Тёмная тема",
          langMenuLabel: "Язык",
          skipToContentLabel: "Перейти к содержимому",
        },
      },
      es: {
        label: "Español",
        lang: "es-ES",
        link: "/es/",
        title: "Documentación",
        description: "Documentación",
        themeConfig: {
          nav: navEs,
          outline: { label: "En esta página", level: [1, 6] },
          docFooter: { prev: "Anterior", next: "Siguiente" },
          sidebarMenuLabel: "Menú",
          returnToTopLabel: "Volver arriba",
          darkModeSwitchLabel: "Apariencia",
          lightModeSwitchTitle: "Cambiar a tema claro",
          darkModeSwitchTitle: "Cambiar a tema oscuro",
          langMenuLabel: "Idioma",
          skipToContentLabel: "Saltar al contenido",
        },
      },
    },
  }),
);
