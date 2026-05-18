# Harshed V Portfolio

A modern portfolio website built with React, TypeScript, Vite, and Tailwind CSS. This project showcases a cinematic single-page portfolio experience with smooth scrolling, animated hero content, responsive layout, and a working contact form.

## Live Demo

[![Live Website](https://img.shields.io/badge/Visit-Portfolio-000?style=for-the-badge&logo=vercel)](https://harshed-portfolio.vercel.app/)

## Features

- React 19 + TypeScript frontend
- Vite development experience with fast refresh
- Tailwind CSS styling and custom animations
- TanStack Router + React Start for routing and page rendering
- Responsive portfolio sections: Work, Skills, Bio, Contact
- Contact form backed by `api/contact.ts` using Nodemailer
- Auto-updating year in the hero section

## Getting Started

```bash
npm install
npm run dev
```

Open the local dev server URL shown in the terminal.

## Build & Preview

```bash
npm run build
npm run preview
```

## Project Scripts

- `npm run dev` — start local development server
- `npm run build` — create production build
- `npm run build:dev` — build using development mode
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across the codebase
- `npm run format` — format files with Prettier

## Contact Form Setup

The contact endpoint is implemented in `api/contact.ts` and requires SMTP credentials.

Create a `.env` file in the project root with the following values:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@example.com
SMTP_PASS=your-google-app-password
SMTP_FROM_NAME="HARSHED V"
SMTP_FROM_EMAIL=your-email@example.com
SMTP_TO_EMAIL=harshedv4@gmail.com
CONTACT_SOURCE_LABEL="HARSHED V Portfolio"
```

> If deploying to platforms like Vercel, add these same environment variables to your deployment settings.

## Project Structure

- `src/` — React application source code
- `src/components/portfolio/` — portfolio page sections and UI components
- `src/components/ui/` — reusable UI primitives
- `src/routes/` — route definitions and route root
- `api/contact.ts` — backend contact form API route
- `index.html` — application entry HTML
- `vite.config.ts` — Vite configuration

## Notes

- The hero section now renders the current year automatically using `new Date().getFullYear()`.
- The contact form posts via `fetch()` and does not open an external mail client.

## License

Designed and developed by Harshed V.

This repository is intended for personal inspiration and portfolio reference only.
Commercial redistribution or resale of the source code is not permitted.
