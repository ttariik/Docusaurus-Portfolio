import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'My Developer Portfolio',
  tagline: 'DevSecOps Engineer & Full Stack Developer',
  favicon: 'img/favicon.ico',

  url: 'https://YOUR_USERNAME.github.io',
  baseUrl: '/Docusaurus-Portfolio/',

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
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/YOUR_USERNAME/Docusaurus-Portfolio/tree/main/',
          blogTitle: 'My Developer Blog',
          blogDescription: 'A blog about development, DevSecOps, and technology',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'My Portfolio',
      logo: {
        alt: 'Portfolio Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Projects',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/YOUR_USERNAME',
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
              label: 'Projects',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/YOUR_USERNAME',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} My Portfolio. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

