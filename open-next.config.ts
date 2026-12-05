import { defineCloudflareConfig } from '@opennextjs/cloudflare'

// Geen incremental cache: de site heeft geen ISR, alleen statische pagina's en
// de layout die de taal uit cookie of Accept-Language haalt.
export default defineCloudflareConfig()
