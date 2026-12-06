# Lend My Hand Digital

Portfolio website for **Lend My Hand Digital** — Customer Support and Administrative Virtual Assistant services.

> *Here, we are "Client First".*

## Overview

A responsive, accessible portfolio built with React, TypeScript, Vite, and Tailwind CSS. It showcases virtual assistant services, background credentials, an interactive client-fit assessment quiz, and verified contact channels.

## Features

- **Theme Support**: Cycles cleanly between System, Light, and Dark modes.
- **Sticky Navigation & Scroll-Spy**: Highlights the active section as visitors scroll, with a collapsible mobile drawer.
- **Services & Pre-Filled Inquiry**: Clicking any service card directs visitors to the contact form with that service pre-selected.
- **Education & Credentials**: Displays academic background, certifications, and tool training.
- **Interactive Client-Fit Quiz**: 3-step assessment that generates a tailored support recommendation and transfers the summary straight into the contact form.
- **Demo Contact Panel**: Client-side validated inquiry form alongside direct links to email, website, Facebook, and Instagram.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React icons

## Local Development

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local development server
npm run dev

# Type-check and build for production
npm run lint
npm run build
```

The production output is generated in `./dist`.

## Deploying to GitHub Pages

This repository includes a pre-configured workflow at `.github/workflows/deploy.yml` that installs dependencies with `npm install --legacy-peer-deps`, builds the site into `./dist`, and deploys it to GitHub Pages.

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run via the **Actions** tab) will automatically build `./dist` and publish your site.

## Contact

- **Email**: lendmyhand.va@gmail.com
- **Website**: [lendmyhandfrlnc.wordpress.com](https://lendmyhandfrlnc.wordpress.com/)
- **Facebook**: [Lend My Hand Freelancing Services](https://www.facebook.com/lendmyhandfreelancingservices)
- **Instagram**: [@lmh.digital](https://www.instagram.com/lmh.digital/)
