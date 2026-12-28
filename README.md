# ISLAHH
Requires Node 20+. `npm install`, `npm run dev`. `npm run build` validates data, then exports to `out/`.
## Vercel (free)
Push to GitHub, import in Vercel, keep the Next.js preset, deploy. You get a free *.vercel.app domain.
## Rename
Edit `lib/site.ts`; replace `public/icon*` for a new mark.
## Switches (see .env.example)
`NEXT_PUBLIC_TRANSLATIONS=1` shows Urdu (Jalandhry), English (Pickthall) and Arabic Tafsir al-Muyassar. `NEXT_PUBLIC_AUDIO=1` enables EveryAyah audio. Both are off until a qualified person has reviewed them.
Sources: translations/tafsir via fawazahmed0/quran-api (credits Tanzil; Tanzil translations are non-commercial use).
## Checks
`npm test` or `node scripts/validate.mjs <file downloaded from tanzil.net>` to compare with the official text. `npm run verify` rebuilds data (needs Python).
## Adding sections
Add a route under `app/` and a link in `app/layout.tsx`.
