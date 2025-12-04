import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'My Developer Portfolio',
  tagline: 'DevSecOps Engineer & Full Stack Developer',
  favicon: 'img/favicon.ico',

  url: 'https://YOUR_USERNAME.github.io',
  baseUrl: process.env.NODE_ENV === 'development' ? '/' : '/Docusaurus-Portfolio/',

  organizationName: 'YOUR_USERNAME',
  projectName: 'Docusaurus-Portfolio',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/YOUR_USERNAME/Docusaurus-Portfolio/tree/main/',
          routeBasePath: '/docs',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/YOUR_USERNAME/Docusaurus-Portfolio/tree/main/',
          blogTitle: 'My Developer Blog',
          blogDescription: 'A blog about development, DevSecOps, and technology',
          routeBasePath: '/blog',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      hideOnScroll: true,
      style: 'primary',
    },
    footer: {
      style: 'dark',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,

  customFields: {
    documentationBaseUrl: process.env.DOCUMENTATION_BASE_URL || 'https://YOUR_DOCUMENTATION_SERVER/docs/projects',
  },
};

export default config;

