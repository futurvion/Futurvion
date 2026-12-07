# Security

The site is a static React/Vite build with no application API or database. The contact form creates a `mailto:` draft and does not submit private data to Futurvion servers. Browser-only tools process inputs locally; the regex worker has bounded execution in the UI. Hosting still receives ordinary request metadata and needs HTTPS, sensible security headers, and correct 404 handling.

Only public configuration belongs in `VITE_*` or legacy `NEXT_PUBLIC_*` variables. Vite embeds these values in client JavaScript. Keep database credentials, email API keys, and other secrets out of the build and hosting public files. Optional Google Analytics and Microsoft Clarity follow the browser's analytics preference. Configured AdSense loads on eligible blog articles without a site advertising preference; review the privacy policy and regional consent setup before enabling it.
