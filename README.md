# IBSAM® TECH — Portfolio & Command Center

Premium dark portfolio for **Muhammad Ibsam**, full-stack web developer based in Karachi.
Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma (SQLite in
development), bcrypt and signed httpOnly session cookies.

The public site is content-driven: projects, skills, experience and the home/about copy are
stored in the database and edited from the admin **Command Center** at `/admin`. Every save
is revalidated so the public pages update immediately.

---

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero with 3D scene, featured work, technology constellation, about, journey, services, CTA |
| `/about` | Bio, background, philosophy, career goals, learning roadmap, profile facts |
| `/projects` | Filterable, searchable archive of all nine projects plus a 3D project universe |
| `/projects/[slug]` | Case study: overview, purpose, problem, features, stack, showcase, prev/next, related |
| `/skills` | Skills grouped by area with core / familiar / learning tiers |
| `/experience` | Education, training, hackathons and project milestones |
| `/services` | Areas of work and the working process |
| `/lab` | Six interactive experiments (particles, metallic, orbit, shader, 3D type, SVG motion) |
| `/contact` | Direct channels and a message form that writes to the admin inbox |
| `/cv` | Stable public CV route — redirects to the active uploaded PDF, falling back to the bundled one |
| `/admin/login` | Command Center sign-in |
| `/admin` | Dashboard: stats, recent messages, notifications, recent projects |
| `/admin/projects` | Project list, publish/feature toggles, CRUD |
| `/admin/skills` | Skill groups, tiers, ordering |
| `/admin/experience` | Journey entries |
| `/admin/messages` | Inbox, archive, read state, reply by email |
| `/admin/media` | Image uploads served from `/uploads` |
| `/admin/content` | Home and about copy, with version snapshots |
| `/admin/profile` | Identity, biography, contact channels, availability, hero copy, statistics, portrait upload with crop focus |
| `/admin/cv` | Upload, activate, replace and delete CV PDFs |
| `/admin/settings` | Canonical URL, SEO metadata, footer stack line, live system status |
| `/admin/activity` | Append-only administrative log and content version restore |

A custom 404 lives at `src/app/not-found.tsx`.

---

## Local development

Requirements: Node 20+ (or Bun), and a writable project directory.

```bash
bun install                    # or npm install
cp .env.example .env           # then edit the values
bun x prisma db push           # creates prisma/dev.db from the schema
bun prisma/seed.ts             # seeds the admin account + nine projects + skills + journey
bun run dev                    # http://localhost:3000
```

The site runs at `http://localhost:3000` and the Command Center at
`http://localhost:3000/admin`.

### Environment variables

| Name | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | yes | `file:./dev.db` locally. Use a hosted Postgres/Turso URL in production. |
| `AUTH_SECRET` | yes | 32+ random characters. Signs the admin session JWT. |
| `ADMIN_EMAIL` | yes (seed) | First administrator's email. |
| `ADMIN_PASSWORD` | yes (seed) | Hashed with bcrypt (cost 12) during seeding. |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical origin used by metadata, sitemap and robots. |
| `RESEND_API_KEY` | optional | When set with `CONTACT_TO_EMAIL`, contact messages are also emailed via Resend. |
| `CONTACT_TO_EMAIL` | optional | Destination for those emails. |

Generate a secret with:

```bash
openssl rand -base64 48
```

### Creating an admin account

The seed script upserts the admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. To add another
administrator, run a short script with Prisma:

```ts
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
await db.admin.create({
  data: {
    email: "you@example.com",
    name: "Your Name",
    passwordHash: await bcrypt.hash("a-strong-password", 12),
  },
});
```

Changing the password of an existing admin uses the same `passwordHash` update.

---

## Security model

- Passwords are hashed with bcrypt (cost 12) and never stored or logged in plain text.
- Sessions are HS256 JWTs signed with `AUTH_SECRET`, stored in an `httpOnly`, `sameSite=lax`
  cookie, `secure` in production, expiring after 8 hours.
- `src/middleware.ts` verifies the token on every `/admin/*` request and clears invalid
  cookies before redirecting to `/admin/login`.
- Every mutating server action calls `requireSession()` before touching the database.
- `/admin` and `/api` are disallowed in `robots.txt`.
- The contact endpoint validates with Zod, caps message length and rate-limits by IP.

---

## Media uploads

`/admin/media` writes files to `public/uploads` and records them in the `MediaAsset` table.
That works locally and on any host with a persistent filesystem, including a VPS.

The same filesystem-backed upload path is used by the portrait (`/admin/profile`) and CV
(`/admin/cv`) uploads.

**Vercel's filesystem is read-only.** Uploads will fail there. For production media choose
one of:

1. Keep images in `public/images/projects/` and reference them by path (current thumbnails
   already work this way).
2. Use Cloudinary — add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and
   `CLOUDINARY_API_SECRET`, and change `uploadMediaAction` to call the Cloudinary upload API.
   `next.config.ts` already allows `res.cloudinary.com` images.

---

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel.
2. Add the environment variables above in **Project → Settings → Environment Variables**.
3. **Database:** SQLite does not persist on Vercel. Switch Prisma to a hosted database:
   - Create a Postgres database (Neon, Supabase, Vercel Postgres) or a Turso database.
   - In `prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`.
   - Set `DATABASE_URL` to the hosted connection string.
   - Run `bun x prisma db push` against it, then `bun prisma/seed.ts`.
4. Build command `bun run build` (or `npm run build`); the `postinstall` script runs
   `prisma generate` automatically.
5. After the first deploy, sign in at `/admin/login`, then change the seeded password.

Do not commit `.env` or `prisma/dev.db`; both are git-ignored.

---

## Project structure

```
prisma/
  schema.prisma        Admin, Profile, CvDocument, Project, Skill, Experience, Message,
                       MediaAsset, SiteContent, ContentVersion, ActivityLog, Notification
  seed.ts              Idempotent seed for admin + content
public/
  images/projects/     Real screenshots of the nine live projects
  cv/                  Generated CV PDF
src/
  app/
    (site)/            Public pages with shared navbar/footer shell
    admin/             Login + Command Center (server actions in actions.ts)
    api/contact/       Contact form endpoint
    sitemap.ts, robots.ts, not-found.tsx
  components/
    site/              Navbar, Hero, HeroScene, ProjectCard, ProjectGallery, LabExperiments, …
    admin/             Sidebar, LoginForm, LoginScene, ProjectForm
    ui/Reveal.tsx      Scroll reveal that never leaves content hidden
  lib/                 content.ts, projects.ts, queries.ts, profile.ts, auth.ts, db.ts, assets.ts, fonts.ts
scripts/
  make-cv.mjs          Regenerates the CV PDF with pdf-lib
  capture-projects.mjs Screenshot capture helper for project thumbnails
```

### Content sources

- `src/lib/projects.ts` — the nine verified projects (live URL, real features, actual stack).
- `src/lib/content.ts` — brand, contact links, services, skill groups, journey, lab experiments.
- Database rows take precedence; the seed data is the fallback so the site is never empty.

Regenerate the CV PDF after editing its content:

```bash
bun scripts/make-cv.mjs
```

---

## Notes on content honesty

The portfolio intentionally avoids invented employment, awards, testimonials or statistics.
The only claims are verifiable ones: nine live project URLs, SMIT web development training,
matriculation, current college study, and two hackathon participations (no awards claimed).

No GitHub repository links are shown for the projects because no public repositories were
provided.

### Portrait

The real photograph lives at `public/images/portrait.webp` and is used on the home, about and
contact pages. It can also be replaced from `/admin/profile` — the upload writes to
`public/uploads/portrait-<timestamp>.<ext>`, stores the path on the `Profile` row and supports a
top/centre/bottom crop focus. Removing the upload falls back to the bundled file; if neither
exists, the components render an editorial "MI" plate instead of a broken image.

### Profile, CV and publishing

- `Profile` (single row, id `main`) is the source of truth for name, title, location, bios,
  email, phone, WhatsApp, social links, availability, hero heading, hero intro and the three
  hero statistics. Header, footer, home, about and contact all read it per request.
- `CvDocument` rows track uploaded PDFs; exactly one is active. `/cv` reads the active row and
  redirects to it, so every Download CV button in the site updates with one upload.
- `/admin/content` and `/admin/settings` write a `ContentVersion` snapshot before saving; the
  newest twelve are listed on `/admin/activity` with a restore action.
- Every administrative write appends an `ActivityLog` row with the admin email, entity and time.

---

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Development server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run db:push` | Sync the Prisma schema to the database |
| `bun run db:seed` | Seed admin, projects, skills and journey |
| `bun run db:studio` | Open Prisma Studio |
