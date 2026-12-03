# Instructions pour l'agent — Portfolio de Nathan Marquis

Site vitrine personnel statique (Angular 20, pré-rendu FR/EN, Tailwind CSS 4 + DaisyUI 5) déployé sur GitHub Pages.
Pour le détail complet, consulter [README.md](README.md) et [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) plutôt que de dupliquer leur contenu.

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm start` | Serveur de développement (`http://localhost:4200`) |
| `npm run build` | Build de production + pré-rendu statique (`dist/SiteWeb/browser`) |
| `npm run test:ci` | Tests Karma + Jasmine en une passe (ChromeHeadless) |
| `npm run deploy` | Build `--base-href /SiteWeb/` + publication sur `gh-pages` |

> **Piège Windows / Git Bash** : un `ng build --base-href /SiteWeb/` manuel est réécrit par MSYS en chemin Windows (page blanche). Préfixer par `MSYS_NO_PATHCONV=1` (`npm run deploy` n'est pas concerné).

## Workflow et validation

- **Tests et build** : ne pas lancer `npm run test:ci` ni `npm run build` automatiquement après chaque modification, sauf demande explicite de l'utilisateur.
- **Déploiement et Git** : ne jamais exécuter `npm run deploy` ni `git push` sans accord explicite.
- **Dépendances** : ne jamais ajouter de dépendance npm (`package.json`) sans accord préalable.
- **Documentation** : mettre à jour [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) et/ou [README.md](README.md) si un invariant, une route ou un piège technique change.

## Architecture et invariants critiques

- **Angular 20 moderne** : composants standalone, signals, zoneless, `ChangeDetectionStrategy.OnPush` partout.
- **Style et formatage** : respecter `.editorconfig` (indentation 2 espaces, fin de ligne LF, guillemets simples `'` dans les fichiers `.ts`).
- **i18n par dictionnaires** :
  - Tout texte visible passe par `src/app/i18n/fr.ts` **et** `src/app/i18n/en.ts` (typés par `Translations` dans `src/app/i18n/translations.ts`).
  - Les données structurelles (ordre, liens, logos, chiffres) vivent dans `*.data.ts` et sont indexées par identifiant dans les dictionnaires.
- **Routage, URL et SEO** :
  - 3 pages × 2 langues pré-rendues (`/`, `/en`, `/nutriscope`, `/en/nutriscope`, `/keepsous`, `/en/keepsous`).
  - Utiliser des `<a href>` ordinaires (jamais `routerLink`).
  - Passer toute ancre interne par `LanguageService.lien()` (indispensable à cause du `<base href="/SiteWeb/">`).
  - Maintenir `SITE_URL` (`src/app/shared/liens.ts`) synchronisée avec `public/robots.txt` et `public/sitemap.xml` (vérifié par `fichiers-indexation.spec.ts`).
- **Confidentialité KeepSous** : KeepSous est un projet à code privé — ne jamais ajouter de lien vers un dépôt pour KeepSous.

## Design et accessibilité

- **Tailwind 4 + DaisyUI 5** : thème personnalisé `nathan` dans `src/styles.css` (pas de SCSS).
- **Sobriété stricte** : pas d'emojis, pas de dégradés, pas d'animations ni d'icônes décoratives.
- **Piège DaisyUI** : `.card-body p` a `flex-grow: 1` par défaut ; ajouter `grow-0` sur les sur-titres et descriptions de cartes si nécessaire.
- **Accessibilité** : un seul `<h1>` par page, un `<h2>` par section sans saut de niveau, contraste ≥ 4,5:1 (utiliser `/70` plutôt que `/60` sur le texte secondaire), `aria-label` sur les boutons icône, `aria-hidden` sur les SVG décoratifs.
