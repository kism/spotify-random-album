import { defineConfig } from 'cf/config'

// No entry point or assets: the Cloudflare Vite plugin builds an assets-only Worker
export default defineConfig({
  worker: {
    name: 'spotify-random-album',
    compatibilityDate: '2026-10-16',
    // Deploys replace every custom domain on the Worker with this list, so the Preview domain must live here too or a
    // deploy removes it. Previews are served at *.<hostname>
    domains: ['rsa.autist.network', { hostname: 'rsa-preview.autist.network', production: false, previews: true }],
    // Per-version preview links (<version>-spotify-random-album.<subdomain>.workers.dev) for non-production
    // branches; the bare workers.dev URL stays off
    workersDev: false,
    previewUrls: true,
  },
})
