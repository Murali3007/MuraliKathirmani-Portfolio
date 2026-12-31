// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Murali Kathirmani's Portfolio",
  tagline: 'Technical documentation, fiction, and personal essays',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://murali3007.github.io',
  baseUrl: '/MuraliKathirmani-Portfolio/',

  organizationName: 'Murali3007',
  projectName: 'MuraliKathirmani-Portfolio',
  customFields: {contactEndpoint: process.env.CONTACT_ENDPOINT || ''},

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'articles',
        path: 'articles',
        routeBasePath: 'articles',
        sidebarPath: './articles.sidebars.js',
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
        },

        blog: false,

        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: "Murali Kathirmani's Portfolio",

        items: [
          {to: '/resume/', label: 'Resume', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {to: '/whitepapers/consensus-mechanisms/', label: 'Whitepaper', position: 'left'},
          {
            to: '/articles',
            label: 'Creative Articles',
            position: 'left',
          },
          {to: '/reach-out/', label: 'Reach Out', position: 'left'},
          {
            href: 'https://github.com/Murali3007/MuraliKathirmani-Portfolio',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',

        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Docs',
                to: '/docs/docs',
              },
              {
                label: 'Features',
                to: '/docs/features',
              },
            ],
          },
          {
            title: 'Writing',
            items: [{label: 'Creative Articles', to: '/articles'}],
          },
          {
            title: 'Source',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/Murali3007/MuraliKathirmani-Portfolio',
              },
            ],
          },
          {
            title: 'Connect',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/murali-kathirmani/',
                className: 'footer-linkedin',
              },
            ],
          },
        ],

        copyright: `Copyright © ${new Date().getFullYear()} Murali Kathirmani's Portfolio. Built with Docusaurus.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
