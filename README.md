<!-- Epic Header -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=gradient&customColorList=12&text=Aayu%20Sanjeevni&fontColor=fff&fontSize=35&animation=fadeIn&fontAlignY=35&desc=Healthcare%20NGO%20Portal%2C%20Medical%20Camps%20%26%20CMS%20Platform&descAlignY=55&descSize=15" alt="Header"/>
</div>

# Aayu Sanjeevni — Healthcare NGO Portal & CMS

[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.6-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![NextAuth v5](https://img.shields.io/badge/NextAuth-v5-7C3AED?style=flat)](https://authjs.dev/)

Full-stack healthcare foundation web platform built with Next.js 16, TypeScript, Prisma ORM (PostgreSQL), NextAuth v5, Sharp/Cloudinary media optimization, DOMPurify HTML sanitization, and Resend transactional contact delivery.

## Key Capabilities

- **Public Humanitarian Portal (`/`, `/about`, `/services`, `/events`, `/blogs`, `/contact`)**: Bilingual emergency bar, patient journey overview, dynamic event listings, medical campaign blogs, and rate-limited contact workflow.
- **Admin CMS (`/admin/*`)**: Role-authenticated portal (`NextAuth`) for managing `PUBLISHED`/`DRAFT` blogs, `UPCOMING`/`ONGOING`/`PAST` medical camps & event galleries, SEO metadata (`SeoMeta`), and Sharp WebP media uploads/deletions (`/api/upload`, `/api/media/[id]`).
- **Security Hardening**: Server-side HTML sanitization via `isomorphic-dompurify` (`sanitizeHtml`), sliding-window contact rate limiting, authenticated draft guards on `/api/blogs/[id]`, and Cloudinary production enforcement.

## Setup & Environment

Configure `.env` with PostgreSQL (`DATABASE_URL`), `NEXTAUTH_SECRET`, `NEXT_PUBLIC_APP_URL`, `ADMIN_SEED_PASSWORD`, `CLOUDINARY_*`, and `RESEND_API_KEY` (optional `NEXT_PUBLIC_WHATSAPP_NUMBER` for WhatsApp helpline links):

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

## Author & Developer

Developed by **Tushar Basak** ([Portfolio](https://tusharbasak.vercel.app/) · [Link in Bio](https://tusharbasak97.github.io/link-in-bio-website-dark/) · [LinkedIn](https://www.linkedin.com/in/tusharbasak97/) · [GitHub](https://github.com/tusharbasak97/aayu-sanjeevni)).

<!-- Epic Footer -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12&height=100&section=footer&animation=twinkling" alt="Footer"/>
</div>
