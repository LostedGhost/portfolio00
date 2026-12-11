# Portfolio — Ludel Topanou

Site **100 % statique** (aucun backend) : React 19 + Vite + Tailwind 4 + GSAP/ScrollTrigger + Lenis.
`npm run build` produit `dist/`, servi tel quel par Vercel.

## Mettre le contenu à jour

Toutes mes informations sont dans **`public/data/portfolio.js`** ; le contenu reprend mon README de profil GitHub
(`github.com/LostedGhost`) : identité, lignes tapées de l'accueil, « Qui suis-je ? », « En ce moment »,
stack par domaine, projets phares, statistiques GitHub, méthode, contact.
C'est un fichier JS brut (`window.PORTFOLIO = { … }`) chargé par `index.html` avant l'application,
sans compilation. Les commentaires en tête du fichier listent les icônes et couleurs d'accent possibles.

- **Images** : déposez-les dans `public/images/` et indiquez `'/images/mon-fichier.webp'` (ou une URL https).
- **Photo** : `site.photo` remplace la fenêtre `whoami` de la section « Qui suis-je ? ».
- **Projet** : `metrics` (chiffres animés), `notes` (mentions ✓), `tags`, `links` (le premier est le bouton principal),
  `image` (capture facultative), `accent` (blue, cyan, violet, green, orange).
- **Lien sans `href`** : `{ label, ask }` ouvre le formulaire de contact prérempli.
- **Mots surlignés** dans `about.paragraphs` : entourez-les d'astérisques, `*spécifier avant de coder.*`
- **Sections facultatives** : `now.past`, `moreProjects`, `stats` se masquent si vidés
  (la carte de stats se masque aussi si l'image ne se charge pas).

`src/config/portfolio.ts` vérifie et type ces données. Si le fichier est absent ou mal formé,
le site affiche un message qui indique le champ en cause au lieu d'une page blanche.

## Architecture

```
src/
├── config/portfolio.ts   # lecture + validation de public/data/portfolio.js
├── lib/
│   ├── motion.ts         # GSAP + ScrollTrigger + Lenis, mouvement réduit, scrollToId, revealTitle
│   └── utils.ts          # cn()
├── components/           # icon, brand, waves (vagues de l'en-tête), typing (lignes tapées),
│                         #   section-title, roll-link, scroll-text-reveal, progress-rail
├── sections/             # un fichier par chapitre, dans l'ordre de App.tsx
│   ├── hero.tsx          # bandeau « nuit » : nom, accroche, lignes tapées, liens
│   ├── about.tsx         # Qui suis-je ? (texte révélé au scroll + fenêtre whoami / photo)
│   ├── now.tsx           # En ce moment
│   ├── stack.tsx         # stack par domaine + bandeau défilant
│   ├── projects.tsx      # projets phares en grille, chiffres qui comptent
│   ├── method.tsx        # méthode spec-first en pipeline
│   ├── stats.tsx         # carte de statistiques GitHub
│   └── contact-footer.tsx# formulaire mailto + pied de page « nuit »
├── App.tsx
└── index.css             # charte « nuit & code » (clair + sombre automatique)
```

## Formulaire de contact

Sans backend : il ouvre la messagerie du visiteur avec un e-mail prêt à envoyer à `site.email`.

## Commandes

```bash
npm install
npm run dev      # développement
npm run build    # vérification TypeScript + build de production
npm run lint     # oxlint
```

## Déploiement Vercel

`vercel.json` (dans `frontend/`) fixe le framework Vite, la sortie `dist/` et le cache long des assets.
Le projet Vercel doit avoir **Root Directory = `frontend`** (comme avant).
