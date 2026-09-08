// site.config.ts

export const siteConfig = {
  /**
   * Global SEO and Site Identity
   * -------------------------------------------------------------------------
   * These values populate your HTML meta tags, RSS feed definitions,
   * and structural header components across the template.
   */
  site: {
    // The main title displayed in browser tabs and search engine results
    title: "Rushabh Chamle",

    // A short fallback summary of your site used for SEO and social share cards
    description: "Technical writings on DevOps, Kubernetes, AWS, Terraform, CI/CD, cloud infrastructure, automation, observability, and Platform Engineering.",

    // The production domain where your site is deployed (no trailing slash)
    url: "https://www.rushabhctl.dev",

    // Your name, utilized in copyright strings and author meta tags
    author: "Rushabh Chamle",

    // The primary language attribute for HTML accessibility engines (e.g., "en", "id")
    locale: "en",
  },

  /**
   * Primary Sidebar Navigation
   * -------------------------------------------------------------------------
   * Controls the links rendered inside your fixed navigation panel.
   * You can add, reorder, or remove objects here to update your site's structure.
   */
  navigation: [
    { label: "Home", href: "/" },
    { label: "Writings", href: "/writings" },
    { label: "RSS", href: "/rss.xml" },
  ],
}

export type SiteConfigType = typeof siteConfig
