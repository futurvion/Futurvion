# Project overview

Futurvion is a public marketing site for a digital solutions studio. Visitors can learn about services, read articles, explore illustrative work concepts, use free browser tools, and prepare an email enquiry. Service descriptions and illustrative concepts are not evidence of completed client work.

The current implementation is a static React/Vite build. Routes are selected in `src/main.tsx`; public content comes from typed files in `data/`. The build prerenders 30 marketing pages plus a 404 page for initial HTML and creates a sitemap of the 24 indexable pages. Interactive behavior runs in the browser.

There are no jobs, admin, login, database, provider sync, or server API features in this version. Contact uses a `mailto:` draft that the visitor sends manually. Optional third-party analytics and advertising require public build variables and visitor preferences.
