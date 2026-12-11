# Dependency maintenance

Use npm with `package-lock.json` and Node.js 22.13 or newer. The current build depends on React 19, Vite 7, Tailwind CSS 4, Three.js/React Three Fiber, Framer Motion, and a small set of UI and QR libraries. Run `npm ci`, typecheck, lint, tests, and a production build after dependency changes. Update `package.json` and the lockfile together. Next.js, Prisma, PostgreSQL, Resend, jobs parsing libraries, and their related packages are no longer required.
