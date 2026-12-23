// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  redirects: {
    '/services/analytics-data-consulting': '/services/digital-analytics',
    '/services/measurement-strategy': '/services/digital-analytics',
    '/services/solution-design': '/services/digital-strategy',
    '/services/digital-capability-iq': '/services/digital-strategy'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});