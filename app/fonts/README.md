# Fonts

Self-hosted so the build never calls Google.

`next/font/google` fetches from fonts.gstatic.com during every build. Under
Turbopack a returned URL carrying `&` parameters is split at those characters
and the build fails with `Module not found: Can't resolve
'@vercel/turbopack-next/internal/font/google/font'`, while the real fetch error
appears only as a warning. It is intermittent, so the same commit builds or
fails depending on what Google answers that minute. Fixed in Next 16.4.3, but a
build that makes no network call cannot fail this way at all.

These are the latin-subset variable files, as served by Google.

To refresh them, take the `src: url(...)` from the `@font-face` block whose
`unicode-range` includes `U+0000-00FF` in each of these, requested with a
browser user agent so you are served woff2:

    https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900
    https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700
    https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@100..900

Keep the weight ranges in `app/layout.tsx` in step with whatever you request.
