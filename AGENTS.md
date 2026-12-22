# Massilia-Green-House — Instructions agents IA

> Contexte global entreprise : [../../AGENTS.md](../../AGENTS.md).
> Registre doc & budgets : [docs/README.md](docs/README.md).

Site statique **Astro + TypeScript strict + CSS natif** (aucun framework JS, aucun cookie tiers, polices auto-hébergées).
Langue du site, du contenu et des commits : **français**.

## Commandes

- `npm run dev` : serveur local de développement
- `npm run check` : vérification TypeScript & Astro (rapide)
- `npm test` : calcul des séjours (nuits, total)
- `npm run build` : `astro check && astro build` dans `dist/` (= définition de « terminé »)
- `node ../../_Dev/tools/doc-check.mjs --root .` : vérification registre & budgets doc

## Où modifier quoi (lire avant de chercher dans le code)

| Besoin | Fichier |
| --- | --- |
| Coordonnées client, horaires, mentions légales, SEO de base | `src/data/site.ts` (source unique) |
| Scènes de l'accueil (ouverture, fresques, journée, plongée) | `src/components/{Hero,Skyline,Walls,Day,Dive}.astro` |
| Animations au défilement (`data-reveal`, `data-progress`, `data-track`) | `src/lib/motion.ts` + bloc « Mouvement » de `global.css` |
| Trait « à la plume » du dessin de Marseille | `src/lib/sketch.ts` (utilisé par `Skyline.astro`) |
| Profondeurs des sites de plongée | `src/data/dive.ts` |
| Types de chambres, prix, photos | `src/data/rooms.ts` |
| Prix et horaires des repas | `src/data/meals.ts` |
| Lien du moteur de réservation | `site.bookingUrl` dans `src/data/site.ts` |
| Calcul du séjour (nuits, total) | `src/lib/stay.ts` |
| Menu & liens du pied de page | `src/data/navigation.ts` |
| Palette, typographies, espacements | `src/styles/tokens.css` |
| Reset & utilitaires de layout | `src/styles/global.css` |
| Gabarit HTML global & `<head>` | `src/layouts/BaseLayout.astro` |
| Pages du site | `src/pages/*.astro` |
| Domaine & build | `astro.config.mjs` |
| En-têtes sécurité & cache Apache/OVH | `public/.htaccess` |

## Règles impératives

1. **Jamais d'info client en dur** dans une page : importer `site` depuis `src/data/site.ts`.
2. **Jamais de couleur/taille en dur** : utiliser uniquement `var(--…)` de `src/styles/tokens.css`.
3. **Zéro cookie & zéro script tiers** sans accord explicite : tout contenu externe (carte, vidéo) se charge uniquement au clic.
4. **Info client non confirmée** → marquer `TODO(client): …` dans le code + suivre dans `docs/CONTENT.md` ; ne jamais inventer un tarif, un téléphone ou une mention légale.
5. **SEO** : chaque page passe par `BaseLayout.astro` avec `title` + `description` uniques et un seul `<h1>`.
6. **Liens internes via `link()`** de `src/lib/paths.ts` (le site peut être servi sous un sous-chemin).
7. **Paiement** : aucune clé Stripe ni donnée bancaire dans ce dépôt ; le moteur de réservation s'en charge.
8. **Mouvement** : noms de `@keyframes` uniques sur tout le site (Astro ne les isole pas) ; pas de bibliothèque d'animation ; tout doit rester lisible sans JavaScript et avec `prefers-reduced-motion`.
9. **Changement minimal** : pas de refactoring voisin non demandé.

## Ne pas lire

`node_modules/`, `dist/`, `.astro/`, `package-lock.json`.
