# Sapthagiri Hatcheries website

Redesigned pages: homepage (`/`), Products & Solutions (`/solutions`), Technology & Infrastructure (`/tech`), BMC (`/bmc`), Why Sapthagiri (`/why-sapthagiri`) and About Us (`/about`).

Next.js, Tailwind CSS 4, GSAP with ScrollTrigger.

    npm install
    npm run images   # recommended: full-resolution photos from the current site
    npm run dev      # http://localhost:3000

- `lib/content.ts`: homepage copy, menu links and contact details.
- `lib/solutions.ts`: all Products & Solutions copy.
- `lib/technology.ts`: all Technology & Infrastructure copy and specifications.
- `lib/bmc.ts`: all BMC copy and specifications.
- `lib/why.ts`: all Why Sapthagiri copy, figures and certifications.
- `lib/about.ts`: all About Us copy and leadership profiles.
- `components/PageShell.tsx`: top bar, navbar, animations and footer shared by every page.
- `app/globals.css`: colours, type scale, buttons and form fields.
- `components/Motion.tsx`: every scroll animation, switched on with data attributes.
- `components/Contact.tsx`: the form opens the visitor's email app. To reuse the existing site's handler, call it in `onSubmit`.
