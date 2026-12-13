# Calvin Konyana — Developer Portfolio

Personal portfolio for Calvin Konyana, a Java backend and full-stack developer based in Pretoria, South Africa.

**Live site:** [konyana.me](https://konyana.me)

## About

The portfolio introduces Calvin, presents selected software and client work, outlines his current technology stack, and links to verified credentials. It is designed to help recruiters and local businesses quickly review his work and contact him about opportunities.

## Featured work

- **CarelStock — Inventory & Storefront:** A full-stack inventory administration portal and public storefront for the Pretoria streetwear and canvas-art brand flying Jvck. Built with Java 21, Jakarta EE, PostgreSQL, Paystack, Cloudinary, and Docker.
- **Dikotla — Pantry & Recipe Planner:** A React 19 SPA backed by Java 21, Spring Boot 4, and PostgreSQL with Flyway migrations. Pantry-driven recipe matching, JPQL `JOIN FETCH` queries, JUnit 5/Mockito tests, and Docker.
- **Mboni Bhila Projects (Pty) Ltd:** A mobile-first website for a South African renovations, carpentry, shuttle, and décor business, with quote and booking inquiries routed to email and WhatsApp.

## Technology

The portfolio highlights Java 21, Jakarta EE (Servlets, JSP, and WebFilters), Spring Boot 4, React 19, JDBC, HikariCP, PostgreSQL, Flyway, Docker, Render, Railway, Vercel, HTML, CSS, JavaScript, Bootstrap 5, Python, Git, GitHub, and Linux.

## Credentials

The main page features selected credentials, including HackerRank Java (Basic) and Credly-verified Cisco badges. The [certificate archive](./certificates.html) provides certificate images, verification links, and a slide viewer with keyboard and touch navigation.

## Contact

- Email: [konyanacv@gmail.com](mailto:konyanacv@gmail.com)
- [GitHub](https://github.com/Calvin-Reinc)
- [LinkedIn](https://www.linkedin.com/in/konyanacv)

## Run locally

This is a static site and does not require a build step or package installation. From the repository root, start a local web server:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl+C`.

## Project structure

```text
.
├── index.html          # Main portfolio page
├── certificates.html   # Credential archive
├── portfolio.css       # Site styles and responsive layouts
├── portfolio.js        # Navigation, contact form, and certificate viewer
├── CNAME               # Custom domain for GitHub Pages
└── media/              # Certificate images, icons, and portrait media
```

The site is configured for GitHub Pages and uses `konyana.me` as its custom domain. The feedback form submits through FormSubmit; no application server is required.
