# Developer Portfolio — Tirth Gandhi

Personal developer portfolio showcasing cybersecurity, VAPT, and full-stack software engineering projects.

- **Live Demo:** [https://gtirth26.github.io/portfolio/](https://gtirth26.github.io/portfolio/)
- **Source:** [https://github.com/GTirth26/portfolio](https://github.com/GTirth26/portfolio)

## Tech Stack

- **Framework:** React 19, TypeScript 5.7, Vite 6.1
- **Styling & UI:** Tailwind CSS 3.4, Framer Motion 12.4, Lucide React
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions

## Repository Structure

```text
portfolio/
├── frontend/               # React + TypeScript + Vite source
│   ├── src/                # Components, sections, data, styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── backend/                # Serverless contact integration notes
├── other/                  # Local launcher scripts and utilities
└── .github/
    ├── dependabot.yml      # Weekly npm dependency checks
    └── workflows/          # GitHub Pages deploy & CI build check
```

## Local Development

```bash
cd frontend
npm install
npm run dev
```

## Production Build & Preview

```bash
cd frontend
npm run build
npm run preview
```

## Quality & Security Notes

- Production source maps are disabled in Vite build configuration.
- `npm run build` runs TypeScript type-checking (`tsc`) before bundling.
- Production artifacts in the deployment workflow pass through build hardening.
- Dependencies are monitored with Dependabot (`.github/dependabot.yml`).
- See [SECURITY.md](SECURITY.md) for responsible disclosure guidelines.

## Known Limitations

- Static hosting only: no server-side database or authenticated admin backend.
- Earlier Lighthouse audits showed SEO `100`, Best Practices `96`, Accessibility `95`, and Performance `56` (heavy client-side decoy JS added by build hardening impacts LCP/FCP).

## License

Licensed under the [MIT License](LICENSE).
