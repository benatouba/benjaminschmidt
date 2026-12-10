# Localized URL prefixes for English, German, and Spanish

The site maintains full translations in English, German, and Spanish, but previously served all three on the same URLs while stripping `?lang=`, making German and Spanish pages unindexable. We will serve English at the root (`/`) and expose German and Spanish at `/de/...` and `/es/...` with mutual `hreflang` links and localized sitemaps. Route slugs remain consistent across locales (e.g., `/de/publications`, `/es/consulting`) so locale switching stays deterministic 1-to-1 while titles, headings, metadata, and structured data are fully localized.

## Considered Options

- **Drop Spanish or go English-only**: lowers ongoing translation maintenance, but sacrifices indexable German (BTU Cottbus-Senftenberg) and Spanish (Galápagos / GArua research) search visibility for content that is already translated.
- **Keep shared URLs with client-side locale state**: avoids routing changes, but prevents search engines from crawling and indexing non-English variants.
