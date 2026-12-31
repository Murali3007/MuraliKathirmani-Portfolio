// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Murali Kathirmani's Portfolio",
  tagline: 'Technical documentation, fiction, and personal essays',
  favicon: 'img/mk.svg',

  future: {
    v4: true,
    // Use the portable HTML minifier on Windows.
    ...(process.platform === 'win32' ? {faster: {swcHtmlMinimizer: false}} : {}),
  },

  url: 'https://murali3007.github.io',
  baseUrl: '/MuraliKathirmani-Portfolio/',

  organizationName: 'Murali3007',
  projectName: 'MuraliKathirmani-Portfolio',
  customFields: {contactEndpoint: process.env.CONTACT_ENDPOINT || ''},

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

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
        sitemap: {changefreq: 'monthly'},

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

      image: 'img/murali-kathirmani.jpeg',
      docs: {sidebar: {autoCollapseCategories: true}},
      navbar: {
        title: 'Murali Kathirmani',
        items: [
          {label: 'Work', type: 'dropdown', position: 'left', items: [
            {label: 'Selected work', to: '/#work'},
            {label: 'Tetragon documentation', to: '/docs/docs/'},
            {label: 'PulsePay API', to: '/pulsepay/'},
            {label: 'Blockchain whitepaper', to: '/whitepapers/consensus-mechanisms/'},
            {label: 'Case studies', to: '/projects/'},
            {label: 'Documentation Lab', to: '/lab/'},
          ]},
          {label: 'Resume', to: '/resume/', className: 'resume-action', position: 'left'},
          {label: 'About', to: '/about/', position: 'left'},
          {label: 'Creative writing', to: '/articles/', position: 'left'},
          {label: 'Contact', to: '/reach-out/', position: 'left'},
          {label: 'GitHub', href: 'https://github.com/Murali3007/MuraliKathirmani-Portfolio', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {title: 'Murali Kathirmani', items: [{html: '<span>Technical Writer and Storyteller</span>'}]},
          {title: 'Work', items: [
            {label: 'Tetragon documentation', to: '/docs/docs/'},
            {label: 'PulsePay API', to: '/pulsepay/'},
            {label: 'Blockchain whitepaper', to: '/whitepapers/consensus-mechanisms/'},
            {label: 'Documentation Lab', to: '/lab/'},
          ]},
          {title: 'Explore', items: [
            {label: 'About', to: '/about/'}, {label: 'Resume', to: '/resume/'},
            {label: 'Creative writing', to: '/articles/'},
            {label: 'Behind This Portfolio', to: '/behind/'},
          ]},
          {title: 'Connect', items: [
            {label: 'LinkedIn', href: 'https://www.linkedin.com/in/murali-kathirmani/', className: 'footer-linkedin'},
            {label: 'GitHub', href: 'https://github.com/Murali3007'},
            {label: 'Email', href: 'mailto:murali.kathirmani@gmail.com'},
            {label: 'Contact', to: '/reach-out/'},
          ]},
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Murali Kathirmani. Built with Docusaurus.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
