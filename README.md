# Guides touristiques — Île-de-France

Site touristique professionnel sur l'Île-de-France, construit avec la pile choisie par Vihaan :

- **Astro** — le site web (`src/pages/index.astro`)
- **Supabase** — stockage des inscriptions à l'infolettre (`supabase/schema.sql`)
- **Resend** — envoi du courriel de bienvenue (`supabase/functions/send-welcome/`)
- **Photos** — jamais dans Supabase ; elles vivent dans `public/images/`

## Lancer le site

```bash
npm install
npm run dev
```

## Brancher Supabase et Resend

1. Créez un projet Supabase, puis exécutez `supabase/schema.sql` dans le SQL Editor.
2. Copiez `.env.example` en `.env` et remplissez `PUBLIC_SUPABASE_URL` et `PUBLIC_SUPABASE_ANON_KEY`.
3. Déployez la fonction d'envoi : `supabase functions deploy send-welcome`,
   puis `supabase secrets set RESEND_API_KEY=...`
4. Dans Supabase, créez un Database Webhook sur `INSERT` dans `email_subscribers`
   qui appelle la fonction `send-welcome`.

Sans clés, le site fonctionne quand même : le formulaire indique simplement que
l'inscription sera bientôt disponible.

## Source du contenu

[Alloprof — L'Île-de-France, région touristique](https://www.alloprof.qc.ca/fr/eleves/bv/geographie/l-ile-de-france-region-touristique-g1030)
