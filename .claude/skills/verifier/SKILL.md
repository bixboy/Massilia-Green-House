---
name: verifier
description: Contrôle qualité avant livraison ou commit (build, couleurs/données en dur, TODO restants, SEO).
---

1. Lancer `npm run build` : doit passer avec 0 erreur et 0 warning.
2. Vérifier par Grep ciblé dans `src/` :
   - couleurs hexadécimales en dur hors `src/styles/tokens.css` ;
   - restes `TODO(` ou `BROUILLON` ;
   - aucun script tiers ni cookie ajouté sans accord.
3. Vérifier `node ../../_Dev/tools/doc-check.mjs --root .`.
4. Rendre un rapport court (✅ / ❌ par point + liste des `TODO(client)` restants).
