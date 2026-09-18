# Portfolio Project

This is a Next.js portfolio website for Arjun Sharma. It is built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and a small set of UI helpers from shadcn-style components.

The app is structured as a single-page portfolio with route-level sections for Home, Experience, Projects, Skills, and Contact. It also includes a few internal API endpoints for analytics/visitor tracking and monthly email reporting.

---

## 1) What this app is doing

### Main purpose
The app is a personal portfolio website that shows:
- Hero/about section
- Work experience timeline/cards
- Project showcase cards
- Skills section
- Contact form
- Visitor count analytics
- Monthly email notification logic for visitor stats

### Runtime stack
- Next.js 14 app router
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion for animated sections
- Next Themes for dark/light mode
- `nodemailer` for monthly email reporting
- `@emailjs/browser` and `emailjs-com` for contact email sending

### Key high-level behavior
- Static pages are rendered via the App Router in `app/`
- Reusable UI is in `components/`
- Shared logic is in `lib/`
- Visitor data is stored in `data/visitors.json`
- Environment variables control email reporting behavior

---

## 2) Repository structure

```text
.
├── app/
│   ├── api/
│   │   ├── send-monthly-report/
│   │   │   └── route.ts
│   │   ├── visit/
│   │   │   └── route.ts
│   │   └── visit-count/
│   │       └── route.ts
│   ├── contact/
│   │   └── page.tsx
│   ├── experience/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   └── skills/
│       └── page.tsx
├── components/
│   ├── photos/
│   │   ├── internship_logo/
│   │   ├── main_photo/
│   │   └── project_photos/
│   ├── ui/
│   ├── Contact.tsx
│   ├── experience.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── PageTransition.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── theme-provider.tsx
│   └── ...
├── data/
│   └── visitors.json
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   ├── utils.ts
│   └── visitor-store.ts
├── public/
│   └── (currently empty or not used for these imports)
├── components.json
├── LICENSE.md
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 3) Important app files and what they do

### `app/page.tsx`
This is the homepage. It simply renders the `Hero` component.

### `app/experience/page.tsx`
Renders the `Experience` component.

### `app/projects/page.tsx`
Renders the `Projects` component.

### `app/contact/page.tsx`
Renders the `Contact` form component.

### `components/Hero.tsx`
Contains the main landing section with:
- Profile image
- Name and role text
- Social links
- CTA button

This file imports the profile image using a static import:

```ts
import portfolioPic from "@/components/photos/main_photo/Portfolio_Pic.jpg"
```

### `components/experience.tsx`
Contains the experience cards and logo assets for companies. This is where the deployment bug happened.

The file imports assets like:

```ts
import att_logo from "@/components/photos/internship_logo/AT&T_logo.jpg"
import cie_logo from "@/components/photos/internship_logo/cie_logo.png"
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"
```

### `components/Projects.tsx`
Contains the project cards and project thumbnails. It imports images from `components/photos/project_photos/`.

### `lib/visitor-store.ts`
This is the analytics/data layer. It does all of the following:
- Creates the `data/` folder if needed
- Ensures `data/visitors.json` exists
- Reads and writes monthly visitor counts
- Resets counts every month
- Optionally sends a monthly email

This file uses `process.env.*` values for email delivery.

### `app/api/visit/route.ts`
Tracks a visit and returns visitor stats.

### `app/api/visit-count/route.ts`
Likely reads the current count for a UI/dashboard endpoint.

### `app/api/send-monthly-report/route.ts`
Calls the monthly reporting logic and sends an email if configured.

---

## 4) Environment variables used by the project

The app reads the following environment variables in `lib/visitor-store.ts`:

```bash
PORTFOLIO_NOTIFY_EMAIL
SMTP_HOST
SMTP_USER
SMTP_PASS
SMTP_PORT
SMTP_FROM
```

These are used for sending the monthly visit report if configured.

### Example `.env.local`
```bash
PORTFOLIO_NOTIFY_EMAIL=you@example.com
SMTP_HOST=smtp.gmail.com
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
SMTP_PORT=587
SMTP_FROM=you@gmail.com
```

On Vercel, these must be configured in the project dashboard under:
- Project → Settings → Environment Variables

---

## 5) Root cause of the Vercel build failure

The original deployment error was:

```text
Module not found: Can't resolve '/components/photos/internship_logo/cadence_logo.png'
```

This happens because the project was importing images using a path that looks like it starts at the filesystem root:

```ts
import cadence_logo from "/components/photos/internship_logo/cadence_logo.png"
```

That is not the correct static asset import pattern in a Next.js app. The correct pattern is either:

```ts
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"
```

or a file moved under `public/` with a URL like:

```ts
<img src="/images/cadence_logo.png" />
```

### Why it worked locally but failed on Vercel
Because the project was developed on Windows, the filesystem is case-insensitive, so a path like `cadence_logo.png` could still resolve to `cadence_Logo.png`.

Vercel deploys on Linux, which is case-sensitive. So this mismatch breaks:
- `cadence_logo.png` vs `cadence_Logo.png`

The real filename on disk is `cadence_Logo.png`, not `cadence_logo.png`.

This is a classic cross-platform path case issue.

---

## 6) Correct ways to make it work

### Option A: Keep assets in the project and import them correctly
This is the best approach for these image files.

Use:

```ts
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"
```

and ensure the actual filename matches exactly.

This is the project’s current working pattern.

#### Why this is recommended
- Works with Next.js `next/image`
- Keeps assets near the code that uses them
- No extra web server config needed
- Works cleanly on Vercel

---

### Option B: Move assets under `public/` and use a URL string
If you prefer web URLs instead of imported modules, put the image in a folder like:

```text
public/images/
```

Then reference it as:

```tsx
<Image src="/images/cadence_logo.png" alt="Cadence" width={40} height={40} />
```

or

```tsx
<img src="/images/cadence_logo.png" alt="Cadence" />
```

This works because `public/` is served directly by Next.js.

#### When to choose this
- You want plain static files
- The asset is not generated or transformed
- You prefer repository-independent URLs

---

### Option C: Use a remote image URL with `next/image`
If the image is hosted externally, you can use a remote URL with a configured `remotePatterns` in `next.config.mjs`.

Example:

```js
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.example.com' },
  ],
}
```

Then use:

```tsx
<Image src="https://images.example.com/logo.png" alt="Logo" width={200} height={100} />
```

#### When to choose this
- The logos are served from a CDN or cloud storage
- You want to avoid checking binary files into git

---

### Option D: Rename asset files to match exactly across all imports
If you want to keep the existing import style and file names, rename the file on disk to exactly match the import string:

```text
cadence_logo.png
```

This works only if the file name literally matches the import string in all cases.

#### Caution
- On Windows, this can be hidden by case-insensitive FS behavior
- On Linux/Vercel, exact case matters

---

## 7) Project build and deployment notes

### Local build command
```bash
npm install
npm run build
```

### Run locally
```bash
npm run dev
```

### Production start
```bash
npm run start
```

### Vercel setup
Use a standard Next.js project on Vercel. No special framework config is required beyond the standard Next.js project.

The app is compatible with Vercel as long as:
- all image imports resolve correctly
- all environment variables are set
- the repo is pushed to GitHub and connected to Vercel

---

## 8) Why this matters for AI and external LLMs

An external LLM needs to know these facts to debug this project correctly:

1. This is a Next.js 14 app using the App Router.
2. Images are imported with static imports and are not in `public/`.
3. The asset names are case-sensitive on Linux.
4. The production issue was caused by a wrong filename case mismatch.
5. `app/` routes correspond to pages and API endpoints.
6. `lib/visitor-store.ts` reads/writes `data/visitors.json`.
7. Email reporting depends on environment variables configured in Vercel.
8. Vercel builds are performed on Linux, not Windows.

That is the core reason a Windows-local build can succeed while a Vercel build fails.

---

## 9) Files directly involved in the bug

These are the exact files involved in the original issue:

- `components/experience.tsx`
- `components/photos/internship_logo/cadence_Logo.png`
- `components/photos/internship_logo/cadence_logo.png` (does not exist, or was referenced incorrectly)

The correct import is now:

```ts
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"
```

---

## 10) The deployment checklist

Before deploying to Vercel, confirm:

- [ ] All file names on disk match the import casing exactly
- [ ] No import uses a leading `/` for local project assets unless intentionally using `public/`
- [ ] `@/` alias resolves correctly via `tsconfig.json`
- [ ] All required env vars are set in Vercel
- [ ] `npm run build` passes locally
- [ ] You are using a supported Next.js version in `package.json`

---

## 11) Summary

The project was failing in production because of a Linux case-sensitive file mismatch in the image imports. The fix is to ensure the asset filenames match the import paths exactly and to use the correct Next.js import conventions. This is the core deployment issue to solve first.

If the repo is deployed to Vercel and you see a module-not-found error for an image under `components/photos`, the first thing to verify is case, exact filename, and whether the imported path is a project asset or a `public/` static URL.

For this project, the correct pattern is to keep the image files in `components/photos/` and import them with the exact case-sensitive path such as:

```ts
import cadence_logo from "@/components/photos/internship_logo/cadence_Logo.png"
```
