# PHANEETH OS — Cybersecurity Portfolio

Personal cybersecurity portfolio website for **Kandukuri Phaneeth**, B.Tech Cybersecurity student at GD Goenka University, Gurugram, India.

Built with **React**, **Vite**, **Tailwind CSS**, and **Motion** using a mobile-optimized Liquid Glass Cyber OS interface, continuous scrolling binary backdrop, interactive terminal, project case studies, TryHackMe & learning roadmap, and full-resolution certificate viewer.

## Features

- **Liquid Glass Cyber OS Workspace**: Responsive desktop and 60fps mobile-tuned layout with scrolling binary (`0`/`1`) background and GPU-friendly aurora glows.
- **Featured Projects**: Showcases [FraudShield AI](https://fraudshield-ai-one-psi.vercel.app/) and [Bioplastic](https://bioplastic-ten.vercel.app/) (with a "Security Tested" badge) plus interactive case study modals.
- **Security Arsenal**: Filterable skill cards across OS & Networking, Security Tools, and Programming with honest proficiency tiers (`Learning`, `Comfortable`, `Strong`).
- **Labs, Certifications & Write-ups**: TryHackMe profile (`@kandukuriphaneeth750`), animated learning roadmap, MyCaptain C++ certificates with fullscreen lightbox viewer, and CTF write-up outlines.
- **Interactive Cyber Terminal**: Run `whoami`, `skills`, `projects`, `tryhackme`, `learning`, `contact`, or `goto <section>`.
- **Single-File Content Updates**: Edit `src/data/portfolioData.ts` to update projects, TryHackMe stats, new certifications, or write-ups.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Check

```bash
npm run lint
npm run build
npm run preview
```

## Publish on GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy-pages.yml` workflow will automatically build and publish your live portfolio on every push to `main`.

## Publish on Vercel

1. Import the GitHub repository in [Vercel](https://vercel.com/).
2. Keep the default Vite preset (`npm run build`, output directory `dist`) and click **Deploy**.
