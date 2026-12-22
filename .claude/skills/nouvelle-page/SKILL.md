---
name: nouvelle-page
description: Crée une page fixe (.astro) conforme au design system du site et l'ajoute à la navigation.
---

1. Créer `src/pages/<slug>.astro` en utilisant `BaseLayout` avec `title` et `description` uniques et un seul `<h1>`.
2. Importer les coordonnées et infos client uniquement depuis `src/data/site.ts`.
3. Utiliser exclusivement les variables CSS `var(--…)` de `src/styles/tokens.css`.
4. Ajouter l'entrée dans `src/data/navigation.ts` si la page figure dans le menu ou le pied de page.
5. Si la page est légale/technique : ajouter `noindex` et l'exclure dans le filtre sitemap de `astro.config.mjs`.
6. Exécuter `npm run build` et cocher l'avancement dans `docs/PLAN.md`.
