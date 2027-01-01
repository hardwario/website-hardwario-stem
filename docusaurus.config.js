// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes} = require('prism-react-renderer');
// Code colours at WCAG AA (4.5:1 on the block background), as on docs: the github and dracula
// themes with each failing token colour darkened (light) or lightened (dark) along its own hue.
const withColours = (theme, map) => ({
  ...theme,
  styles: theme.styles.map((s) => (map[s.style.color] ? { ...s, style: { ...s.style, color: map[s.style.color] } } : s)),
});
const lightCodeTheme = withColours(themes.github, {
  '#999988': '#717161', // comment, 2.7 → 4.7
  '#e3116c': '#da1067', // string, 4.3 → 4.6
  '#36acaa': '#277b7a', // number, constant, property, 2.6 → 4.7
  '#00a4db': '#0078a0', // atrule, attr-name, 2.7 → 4.7
  '#d73a49': '#d42d3d', // function, 4.3 → 4.7
});
const darkCodeTheme = withColours(themes.dracula, {
  'rgb(98, 114, 164)': '#8692b9', // comment, 3.0 → 4.6
});
// Every YouTube embed becomes a click-to-play poster (no Google request before
// the click); see the file.
const youtubeFacade = require('./src/remark/youtube-facade');
// The first picture of a page loads at once when it stands on the first screen; see the file.
const firstImageEager = require('./src/remark/first-image-eager');

// The footer's copyright line per locale, with the year of the build. The Czech one lives here, not in
// i18n/cs/docusaurus-theme-classic/footer.json: a translation file cannot compute the year, and its 2026
// would have stayed in the Czech footer after New Year.
const COPYRIGHT_YEAR = new Date().getFullYear();
const COPYRIGHT = {
  en: `<nav aria-label="Other HARDWARIO websites" style="margin-bottom:8px"><span class="footer-sites-label">Other HARDWARIO websites:</span> <a href="https://www.hardwario.com/" target="_blank" rel="noopener noreferrer">Homepage</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.engineering/" target="_blank" rel="noopener noreferrer">Engineering</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.studio/" target="_blank" rel="noopener noreferrer">Studio</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.academy/" target="_blank" rel="noopener noreferrer">Academy</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://docs.hardwario.com/" target="_blank" rel="noopener noreferrer">Docs</a></nav>Copyright © ${COPYRIGHT_YEAR} HARDWARIO a.s.`,
  cs: `<nav aria-label="Další weby HARDWARIO" style="margin-bottom:8px"><span class="footer-sites-label">Další weby HARDWARIO:</span> <a href="https://www.hardwario.com/cs/" target="_blank" rel="noopener noreferrer">Hlavní stránka</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.engineering/cs/" target="_blank" rel="noopener noreferrer">Engineering</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.studio/cs/" target="_blank" rel="noopener noreferrer">Studio</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.academy/cs/" target="_blank" rel="noopener noreferrer">Academy</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://docs.hardwario.com/cs/" target="_blank" rel="noopener noreferrer">Docs</a></nav>Copyright © ${COPYRIGHT_YEAR} HARDWARIO a.s.`,
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'HARDWARIO STEM',
  tagline: 'STEM learning platform for schools',
  url: 'https://stem.hardwario.com',
  baseUrl: '/',
  // Workers static assets serve `x/index.html` at `/x/` and 307 `/x` to it, so
  // emit trailing-slash URLs everywhere (links, canonical, hreflang, sitemap)
  // to avoid a redirect hop on every first navigation and sitemap entry.
  trailingSlash: true,
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',

  // Docusaurus Faster (@docusaurus/faster): Rspack bundler, SWC JS loader and
  // minifier, Lightning CSS, SSG worker threads, as on docs.hardwario.com. The
  // worker threads need the v4 flag that drops the legacy postBuild({head}) API,
  // which no plugin here uses; the other v4 flags (CSS cascade layers, storage
  // namespacing) would change the site and stay off. Two faster options stay off:
  // - swcHtmlMinimizer: it reports invalid markup on 9 pages (nested <a>, stray
  //   </p>) and on docs it changed the DOM of such pages; the default minifier
  //   leaves the markup as written.
  // - gitEagerVcs: in a submodule checkout it lost <lastmod> for every sitemap
  //   URL. The default per-file git strategy keeps them.
  future: {
    v4: { removeLegacyPostBuildHeadAttribute: true },
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: false,
    },
  },

  // Identify this property as the learning website, with the legal company as
  // its publisher. This keeps search engines from confusing STEM with the
  // parent company's industrial-product site.
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://stem.hardwario.com/#website',
        name: 'HARDWARIO STEM',
        url: 'https://stem.hardwario.com/',
        logo: 'https://stem.hardwario.com/img/logo.svg',
        description: 'STEM learning platform for schools using hands-on Internet of Things lessons and projects.',
        publisher: {
          '@type': 'Organization',
          '@id': 'https://www.hardwario.com/#organization',
          name: 'HARDWARIO a.s.',
          url: 'https://www.hardwario.com/',
        },
      }),
    },
  ],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'cs'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      cs: {
        label: 'Čeština',
        htmlLang: 'cs-CZ',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'stem',
          path: 'stem',
          sidebarPath: require.resolve('./sidebars-stem.js'),
          editUrl: 'https://github.com/hardwario/website-hardwario-stem/edit/main',
          remarkPlugins: [youtubeFacade, firstImageEager],
        },
        // Learning content lives in the three docs instances below; there is
        // no STEM blog. Avoid publishing an empty, indexable /blog route.
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          // Emit <lastmod> for freshness signals and keep Docusaurus boilerplate
          // out of the sitemap. Docusaurus emits one sitemap per locale, so the
          // cs URLs live in /cs/sitemap.xml — both are referenced from robots.txt.
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/search', '/markdown-page', '/cs/search', '/cs/markdown-page'],
          filename: 'sitemap.xml',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'projects',
        path: 'projects',
        routeBasePath: 'projects',
        sidebarPath: require.resolve('./sidebars-projects.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-stem/edit/main',
        remarkPlugins: [youtubeFacade, firstImageEager],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'mini-course',
        path: 'mini-course',
        routeBasePath: 'mini-course',
        sidebarPath: require.resolve('./sidebars-mini-course.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-stem/edit/main',
        remarkPlugins: [youtubeFacade, firstImageEager],
      }),
    ],
    [
      '@docusaurus/plugin-ideal-image',
      {
        quality: 70,
        max: 1200,
        min: 640,
        steps: 2,
        disableInDev: false,
      },
    ],
    // WebP and AVIF sources for <Image img={require('x.webp')} />: the plugin above resizes PNG and JPEG
    // only; this adds their pixel size so src/theme/IdealImage reserves their space.
    require.resolve('./src/plugins/webp-image-size'),
    require.resolve("docusaurus-plugin-image-zoom"),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      navbar: {
        logo: {
          alt: 'HARDWARIO Logo',
          src: 'img/logo.svg',
          srcDark: 'img/logo-dark.svg',
        },
        items: [
          {
            to: '/mini-course/',
            label: 'Mini Course',
            position: 'left',
            activeBaseRegex: `/mini-course/`,
          },
          {
            to: '/stem/',
            label: 'STEM',
            position: 'left',
            activeBaseRegex: `/stem/`,
          },
          {
            to: '/projects/',
            label: 'Projects',
            position: 'left',
            activeBaseRegex: `/projects/`,
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            href: 'https://github.com/hardwario/website-hardwario-stem',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      zoom: {
        selector: '.markdown :not(em) > img',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(50, 50, 50)'
        },
        config: {
          // options you can specify via https://github.com/francoischalifour/medium-zoom#usage
        }
      },
      footer: {
        style: 'dark',
        // The Reversed HARDWARIO logo (Red and White), the version the Brand Guidelines give for
        // Ink (HBG.261028.01, chapter 02); the same master file as the design-system footer.
        // Without href the logo links to the locale's home page.
        logo: { alt: 'HARDWARIO', src: 'img/hardwario-logo-reversed.svg', width: 183, height: 40 },
        links: [
          {
            title: 'Sites',
            items: [
              {
                label: 'Homepage',
                href: 'https://www.hardwario.com',
              },
              {
                label: 'Store',
                href: 'https://www.hardwario.store',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/hardwario/',
              },
              {
                label: 'X (Twitter) (EN)',
                href: 'https://x.com/hardwario_en',
              },
              {
                label: 'X (Twitter) (CZ)',
                href: 'https://x.com/hardwario_cz',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/hardwario',
              },
              {
                label: 'GitLab',
                href: 'https://gitlab.hardwario.com',
              },
            ],
          },
        ],
        copyright: COPYRIGHT.en,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      colorMode: {
        defaultMode: 'light', // Default to light mode
        disableSwitch: false, // Allow switching themes
      },
    }),
};

// The Legal footer column points at www.hardwario.com in the locale being
// built. A function, not the object: Docusaurus loads this module once and
// calls the function for every locale. Labels stay English; the cs
// footer.json translates them.
function legalColumn(locale) {
  const www = locale === 'cs' ? 'https://www.hardwario.com/cs' : 'https://www.hardwario.com';
  return {
    title: 'Legal',
    items: [
      { label: 'Privacy notice', href: `${www}/legal/privacy/` },
      { label: 'Cookie policy', href: `${www}/legal/cookies/` },
      { label: 'All legal documents', href: `${www}/legal/` },
    ],
  };
}

// The Sites column in the visitor's language: www serves Czech under /cs/, the store under /cz/.
function localColumn(column, locale) {
  if (locale !== 'cs' || column.title !== 'Sites') return column;
  const czech = (href) =>
    href.replace(/^https:\/\/www\.hardwario\.com\/?$/, 'https://www.hardwario.com/cs/').replace(/^https:\/\/www\.hardwario\.store\/?$/, 'https://www.hardwario.store/cs');
  return { ...column, items: column.items.map((item) => (item.href ? { ...item, href: czech(item.href) } : item)) };
}

module.exports = () => {
  const locale = process.env.DOCUSAURUS_CURRENT_LOCALE === 'cs' ? 'cs' : 'en';
  const footer = config.themeConfig.footer;
  return {
    ...config,
    themeConfig: {
      ...config.themeConfig,
      footer: { ...footer, copyright: COPYRIGHT[locale], links: [...footer.links.map((column) => localColumn(column, locale)), legalColumn(locale)] },
    },
  };
};
