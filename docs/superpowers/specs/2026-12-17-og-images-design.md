# OG images aux couleurs du portfolio — design

## Intention

Quand un lien du portfolio est partagé (LinkedIn, Discord, X…), l'aperçu doit
porter l'identité du site et parler de la page partagée, au lieu du modèle
générique `Saas` hérité du template ou d'une capture brute.

## Objectifs

- `/projects/<slug>` : carte générée automatiquement au build, avec titre,
  description, badge, langages, rôle, dates et capture d'écran si elle existe.
- Parcours, formation, changelog, liste des projets : carte « page » au même
  style (titre + description).
- L'accueil garde `public/main_image.png` (« Welcome to my portfolio! »).

## Non-objectifs

- Pas d'outil manuel ni de téléchargement d'images.
- Pas de nettoyage de `login.vue` / `signup.vue` (restes du template).

## Anti-objectifs

- Une carte qui ne ressemble pas au site (mauvaise police, mauvaises couleurs).
- Un nouveau projet qui demande une action manuelle pour avoir son image.

## Approches

- **A. Moteur Takumi (retenue).** Lit `woff2` et `otf`, donc Acorn et
  Oak Sans fonctionnent sans conversion ; meilleur support CSS ; recommandé par
  nuxt-og-image.
- B. Garder Satori : obligerait à convertir Oak Sans en `.ttf` et à doubler la
  police dans le repo.
- C. Script générant des PNG dans `public/` : à relancer à la main, contraire
  à l'objectif.

## Design

- Remplacer `satori` + `@resvg/resvg-js` par `@takumi-rs/core`.
- Supprimer `app/components/OgImage/Saas.satori.vue`.
- `app/components/OgImage/Project.takumi.vue` : 1200×600, fond beige
  (`beige-300`), texte vert foncé (`green-500`) ; en haut « Arnaud Michel » et
  le badge ; titre en Acorn ; description en Oak Sans ; capture à droite si
  `image` est fournie ; ligne d'infos « langages · rôle · dates » ; domaine en
  bas à droite.
- `app/components/OgImage/Page.takumi.vue` : même charte, sans capture ni infos.
- Polices déclarées via `@nuxt/fonts` (`global: true`) en provider local à partir
  de `public/fonts/` ; Public Sans n'est plus nécessaire pour les OG.
- `projects/[slug].vue` : toujours `defineOgImage('Project', {...})` avec les
  données du frontmatter ; l'image du projet devient la capture dans la carte.
- Les autres pages : `defineOgImage('Page', { title, description })`.

## Laissé au builder

- Tailles exactes, marges, troncature des descriptions longues.
- Format des dates (« 2025 – 2026 » ou « 2025 – Ongoing »).
- Vérifier que les captures distantes (GitHub raw) se chargent au build.
