# Docusaurus Portfolio

## Repository Description

This repository hosts a personal portfolio website built with Docusaurus and React. The portfolio integrates seamlessly with an existing Docusaurus blog, providing a unified platform for showcasing projects, skills, and technical articles. The implementation follows DevSecOps best practices with secure configuration management, automated CI/CD pipelines, and comprehensive documentation.

## Table of Contents

- [Repository Description](#repository-description)
- [Table of Contents](#table-of-contents)
- [Quickstart](#quickstart)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Local Development](#local-development)
  - [Build](#build)
- [Usage](#usage)
  - [Configuration](#configuration)
  - [Customization](#customization)
  - [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Components](#components)
- [Security Guidelines](#security-guidelines)
- [Testing](#testing)
- [License](#license)
- [Contact](#contact)

## Quickstart

### Prerequisites

- Node.js v20 or later
- npm or pnpm package manager
- Git

### Installation

```bash
npm install
```

### How to Start

To start the development server locally:

```bash
npm start
```

This command starts a local development server and opens a browser window. Most changes are reflected live without restarting the server.

The application will be available at `http://localhost:3000`.

### Build

To create a production build:

```bash
npm run build
```

This command generates static content into the `build` directory, ready for deployment to any static hosting service.

## Usage

### Configuration

1. Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

2. Update `docusaurus.config.ts` with your GitHub username and repository name:

```typescript
url: 'https://YOUR_USERNAME.github.io',
baseUrl: '/Docusaurus-Portfolio/',
organizationName: 'YOUR_USERNAME',
projectName: 'Docusaurus-Portfolio',
```

3. Update component files with your personal information:
   - `src/components/Hero/index.tsx` - Name and title
   - `src/components/my-skills/index.tsx` - Skills and icons
   - `src/components/Projects/index.tsx` - Project details and links
   - `src/components/Contact/index.tsx` - Contact information

### Customization

All portfolio components are located in `src/components/` and use CSS Modules for styling:

- `Header/` - Navigation header component
- `Hero/` - Hero section with introduction
- `my-skills/` - Skills showcase with icon cards
- `Projects/` - Featured projects display
- `Contact/` - Contact form and information
- `Footer/` - Footer with scroll-to-top and copyright information

Each component has its own `.module.css` file for modular, scoped styling. All components are stored in their own folders within `src/components/`, with the component file named `index.tsx`.

### Deployment

#### GitHub Pages Deployment

1. Ensure GitHub Pages is enabled in your repository settings
2. Configure the deployment source to use GitHub Actions
3. Push changes to the `main` branch
4. The CI/CD pipeline will automatically build and deploy the site

Manual deployment:

```bash
USE_SSH=true npm run deploy
```

Or without SSH:

```bash
GIT_USER=YOUR_USERNAME npm run deploy
```

## Project Structure

```
.
├── blog/                    # Blog posts (MDX format)
├── docs/                    # Documentation pages
├── src/
│   ├── components/          # React portfolio components
│   │   ├── Header/          # Header component (index.tsx)
│   │   ├── Hero/            # Hero component (index.tsx)
│   │   ├── my-skills/       # Skills component (index.tsx)
│   │   ├── Projects/       # Projects component (index.tsx)
│   │   ├── Contact/         # Contact component (index.tsx)
│   │   └── Footer/          # Footer component (index.tsx)
│   ├── css/
│   │   └── custom.css       # Global styles
│   └── pages/
│       └── index.tsx        # Home page with portfolio
├── static/                  # Static assets (images, icons)
├── .github/
│   └── workflows/
│       └── deploy.yml       # CI/CD pipeline
├── docusaurus.config.ts     # Docusaurus configuration
├── sidebars.ts              # Documentation sidebar structure
└── package.json             # Dependencies and scripts
```

## Components

### Header

Navigation header component with links to Home, Projects, Blog, and Contact sections.

### Hero

Introduction section displaying name, title, description, and call-to-action buttons.

### MySkills

Skills showcase with icon-based cards displaying various technologies and tools.

### Footer

Footer component with scroll-to-top functionality, copyright information, and legal notice link.

### Projects

Featured projects display with technologies, descriptions, and links to documentation, GitHub repositories, and demos.

### Contact

Contact form and information section with email, GitHub, and location details.

## Security Guidelines

- Never commit sensitive information (SSH keys, passwords, tokens) to the repository
- Use environment variables for sensitive configurations
- Review `.gitignore` to ensure sensitive files are excluded
- Regularly update dependencies to patch security vulnerabilities
- Validate all user inputs in forms
- Use HTTPS for all external links

## Testing

Before deployment, verify:

- [ ] Portfolio is responsive on desktop and mobile devices
- [ ] All navigation links work correctly
- [ ] Project documentation links lead to correct Docusaurus sections
- [ ] GitHub repository links are correct
- [ ] CI/CD pipeline executes successfully
- [ ] All components render without errors
- [ ] TypeScript types are properly defined
- [ ] CSS Modules styles are applied correctly

## License

MIT License

## Contact

For questions or contributions, please open an issue on GitHub or contact via the portfolio contact form.

