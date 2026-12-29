import type { UserConfig, DefaultTheme } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'

const sharedSidebarOptions = {
  documentRootPath: '/docs',
  collapsed: true,
  collapseDepth: 1,
  useTitleFromFrontmatter: true,
  useTitleFromFileHeading: true,
  useFolderTitleFromIndexFile: true,
  useFolderLinkFromIndexFile: true,
  sortMenusByFrontmatterOrder: true,
  excludeByGlobPattern: ['docs.md']
}

export const sidebarOptions = [
  {
    ...sharedSidebarOptions,
    scanStartPath: 'en',
    resolvePath: '/',
    basePath: '/'
  },
  {
    ...sharedSidebarOptions,
    scanStartPath: 'ru',
    resolvePath: '/ru/',
    basePath: '/ru/'
  },
  {
    ...sharedSidebarOptions,
    scanStartPath: 'es',
    resolvePath: '/es/',
    basePath: '/es/'
  }
]

function normalizeSidebarLink(link: string): string {
  return link.replace(/(^|\/)index(\.(md|html))?$/, '$1')
}

function normalizeSidebarItems(items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] {
  return items.map((item) => ({
    ...item,
    ...(typeof item.link === 'string' ? { link: normalizeSidebarLink(item.link) } : {}),
    ...(Array.isArray(item.items) ? { items: normalizeSidebarItems(item.items) } : {})
  }))
}

function normalizeSidebar(sidebar: DefaultTheme.Sidebar | undefined): DefaultTheme.Sidebar | undefined {
  if (!sidebar) return sidebar
  if (Array.isArray(sidebar)) return normalizeSidebarItems(sidebar)

  const normalized: DefaultTheme.SidebarMulti = {}
  for (const [key, value] of Object.entries(sidebar)) {
    normalized[key] = Array.isArray(value)
      ? normalizeSidebarItems(value)
      : { ...value, items: normalizeSidebarItems(value.items) }
  }
  return normalized
}

export function withLocalizedSidebar(config: UserConfig): UserConfig {
  const withGeneratedSidebar = withSidebar(config, sidebarOptions)
  if (withGeneratedSidebar.themeConfig?.sidebar) {
    withGeneratedSidebar.themeConfig.sidebar = normalizeSidebar(withGeneratedSidebar.themeConfig.sidebar)
  }
  return withGeneratedSidebar
}

export const navRu: DefaultTheme.NavItem[] = []

export const navEn: DefaultTheme.NavItem[] = []

export const navEs: DefaultTheme.NavItem[] = []
