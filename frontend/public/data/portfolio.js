/**
 * ============================================================================
 *  MES INFORMATIONS — seul fichier à modifier pour mettre le portfolio à jour
 * ============================================================================
 *
 * Ce fichier est chargé tel quel par le navigateur au démarrage du site
 * (il n'est pas compilé). Après modification : commit + push, Vercel redéploie.
 * Le contenu reprend le README de profil GitHub (github.com/LostedGhost).
 *
 * IMAGES
 *   Déposez vos fichiers dans `frontend/public/images/` puis indiquez leur chemin
 *   en commençant par « /images/… » (ex. '/images/photo.webp').
 *   Une adresse complète (https://…) fonctionne aussi.
 *   Laissé vide ('') : vos initiales ou une illustration s'affichent à la place.
 *
 * MOTS MIS EN VALEUR
 *   Dans les textes de `about.paragraphs`, entourez des mots d'astérisques
 *   pour les surligner : 'Je suis *développeur fullstack*.'
 *
 * ICÔNES DISPONIBLES (champ `icon`)
 *   code, db, api, chart, spark, palette, mail, send, ext, cap, brief, check,
 *   face, arrow, gh (GitHub), linkedin, telegram, whatsapp, gov (bâtiment),
 *   bot, layers, school, board, globe, folder, lock, terminal
 *
 * COULEURS D'ACCENT (champ `accent`)
 *   blue, cyan, violet, green, orange
 *
 * LIENS (projets, contact)
 *   { label, icon, href }  → lien externe (ou mailto:)
 *   { label, icon, ask }   → sans href : ouvre le formulaire de contact prérempli
 */
window.PORTFOLIO = {
  site: {
    firstName: 'Ludel',
    lastName: 'Topanou',
    nickname: 'Lucio',
    initials: 'LT',
    role: 'Développeur fullstack, data analyst et designer',
    // Ligne courte sous le nom (séparée par des points médians)
    tagline: 'Fullstack · Data · Design · IA',
    country: 'Bénin',
    email: 'topanoulucio@gmail.com',
    logo: '', // ex. '/images/logo.webp'
    photo: '', // ex. '/images/photo.webp' (portrait 4:5 conseillé)
    year: 2026,
    // Phrases qui se tapent l'une après l'autre dans l'accueil
    typing: [
      'Des APIs REST propres et testées',
      'Des interfaces qui donnent envie de cliquer',
      'Des agents IA qui travaillent pour vous',
      'Basé au Bénin',
    ],
    // Liens affichés dans l'accueil, le contact et le pied de page
    links: [
      { label: 'GitHub', href: 'https://github.com/LostedGhost', icon: 'gh' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ludel-topanou-6365a3240/', icon: 'linkedin' },
    ],
  },

  about: {
    title: 'Qui suis-je ?',
    paragraphs: [
      'Développeur *fullstack,* *data analyst* et *designer,* basé au Bénin. Je conçois des produits numériques de bout en bout : le cahier des charges, l’architecture, l’API, l’interface et la mise en production.',
      'Ma façon de travailler tient en une règle : *spécifier avant de coder.* Cas d’utilisation validés, puis modèle de données, contrat d’API, backend testé endpoint par endpoint et enfin frontend. L’IA accélère l’exécution, mais les règles métier et l’architecture restent des décisions humaines.',
      'Autodidacte, j’aime apprendre une nouvelle technologie dès qu’elle résout un vrai problème. Mon objectif reste le même depuis le début : que mes clients soient *fiers d’avoir travaillé avec moi.*',
    ],
  },

  now: {
    title: 'En ce moment',
    items: [
      { icon: 'gov', title: 'Ministère de la transformation digitale et de l’innovation', text: 'Je contribue à la modernisation des services numériques de l’État.' },
      { icon: 'cap', title: 'Enseignant', text: 'Cycle de vie des projets IT et développement d’APIs REST, pour des étudiants débutants.' },
      { icon: 'bot', title: 'IA appliquée', text: 'Agents de code, pipelines LLM, automatisation.' },
      { icon: 'layers', title: 'Exploration', text: 'Clean architecture et méthodes de travail spec-first.' },
    ],
    // Mention discrète sous la liste (facultatif : laisser label vide pour la masquer)
    past: { text: 'Auparavant stagiaire chez', label: 'SolDigit', href: 'https://soldigit.tech' },
  },

  stack: {
    title: 'Stack',
    domains: [
      { icon: 'api', domain: 'Backend', items: ['Python', 'FastAPI', 'Django / DRF', 'SQLAlchemy + Alembic', 'PostgreSQL'] },
      { icon: 'code', domain: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { icon: 'board', domain: 'Mobile', items: ['Flutter', 'Dart'] },
      { icon: 'spark', domain: 'IA', items: ['Prompt engineering', 'Pipelines LLM', 'Agents', 'RAG avec pgvector', 'APIs compatibles OpenAI', 'Ollama'] },
      { icon: 'chart', domain: 'Data', items: ['Python', 'Analyse de données', 'Visualisation'] },
      { icon: 'check', domain: 'Qualité & déploiement', items: ['pytest', 'GitHub Actions', 'Cloudflare Workers', 'Render', 'Vercel'] },
      { icon: 'palette', domain: 'Design', items: ['Identités visuelles', 'Interfaces claires et attractives'] },
    ],
  },

  projectsTitle: 'Projets phares',
  /**
   * metrics : chiffres mis en avant ({ value, label })
   * notes   : mentions courtes (licence, statut, conformité…)
   * tags    : technologies
   * links   : boutons (href externe, ou ask pour le formulaire prérempli)
   * image   : capture facultative affichée en tête de carte
   */
  projects: [
    {
      id: 'luluschools',
      title: 'LuluSchools',
      icon: 'school',
      accent: 'blue',
      text: 'Plateforme éducative nationale sous mandat ministériel, de la maternelle au supérieur. Inscriptions, pédagogie, évaluations, paiements et assistant IA pour élèves, enseignants et familles.',
      metrics: [
        { value: '58', label: 'cas d’utilisation' },
        { value: '239', label: 'tests backend' },
      ],
      notes: ['Conformité loi n° 2017-20'],
      tags: ['FastAPI', 'React', 'PostgreSQL'],
      links: [
        { label: 'Voir la démo', icon: 'ext', href: 'https://lulu-schools.vercel.app' },
        { label: 'Dépôt', icon: 'gh', href: 'https://github.com/LostedGhost/LuluSchools' },
      ],
      image: '',
    },
    {
      id: 'lulucode',
      title: 'LuluCode',
      icon: 'terminal',
      accent: 'cyan',
      text: 'Agent de code open source qui tourne chez vous, avec le modèle de votre choix. Un seul moteur, deux interfaces : le terminal et le web. Compatible Ollama et toute API au format OpenAI.',
      metrics: [],
      notes: ['Licence Apache 2.0', 'En développement actif'],
      tags: ['Python', 'Ollama', 'OpenAI API'],
      links: [
        { label: 'Voir le dépôt', icon: 'gh', href: 'https://github.com/LostedGhost/LuluCode' },
      ],
      image: '',
    },
    {
      id: 'luluboard',
      title: 'LuluBoard',
      icon: 'board',
      accent: 'violet',
      text: 'Application Flutter web, mobile et desktop qui réunit presse-papier, post-it, tâches, snippets, rappels et partage de fichiers entre appareils. Tout est chiffré de bout en bout et fonctionne hors ligne.',
      metrics: [
        { value: '68', label: 'cas d’utilisation' },
        { value: '165', label: 'tests backend' },
      ],
      notes: ['Chiffrement libsodium'],
      tags: ['Flutter', 'Django', 'libsodium'],
      links: [
        { label: 'Voir le dépôt', icon: 'gh', href: 'https://github.com/LostedGhost/Board' },
      ],
      image: '',
    },
    {
      id: 'drea',
      title: 'Dréa',
      icon: 'spark',
      accent: 'green',
      text: 'Mon assistante IA personnelle, joignable par messagerie et par une interface web, avec le même contexte sur tous les canaux. Elle comprend les notes vocales, gère rappels, notes et mémoire long terme, et gagne peu à peu des capacités d’action : mails, recherche web, MCP, code GitHub.',
      metrics: [],
      notes: ['Mémoire vectorielle pgvector', 'Connexion par passkeys', 'Conçue en spec-first', 'Dépôt privé'],
      tags: ['Cloudflare Workers', 'TypeScript', 'PostgreSQL', 'Telegram'],
      links: [
        { label: 'Discuter sur Telegram', icon: 'telegram', href: 'https://t.me/luludreaBot' },
        { label: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/22964035963' },
      ],
      image: '',
    },
  ],
  // Dernière tuile de la grille des projets (facultatif : laisser href vide pour la masquer)
  moreProjects: {
    title: 'Et le reste',
    text: 'Applications web, backends, mobile Flutter, data science et projets de formation.',
    label: 'Voir tous mes dépôts',
    href: 'https://github.com/LostedGhost?tab=repositories',
  },

  // Carte de statistiques GitHub (image SVG générée). Laisser image vide pour masquer la section.
  stats: {
    title: 'Mes stats GitHub',
    image: 'https://raw.githubusercontent.com/LostedGhost/LostedGhost/main/metrics/general.svg',
    alt: 'Statistiques GitHub et langages les plus utilisés',
  },

  method: {
    title: 'Spécifier avant de coder',
    lead: 'Chaque étape produit quelque chose qu’on peut vérifier. L’IA accélère l’exécution, mais les règles métier et l’architecture restent des décisions humaines.',
    steps: [
      { title: 'Cas d’utilisation validés', text: 'On écrit ce que les utilisateurs doivent pouvoir faire, et on le fait approuver.' },
      { title: 'Modèle de données', text: 'Les entités et les parcours sont dessinés avant le premier fichier de code.' },
      { title: 'Contrat d’API', text: 'Le front et le back se mettent d’accord sur les échanges, noir sur blanc.' },
      { title: 'Backend, endpoint par endpoint', text: 'Chaque route arrive avec ses tests et sa documentation.' },
      { title: 'Frontend', text: 'L’interface se branche sur un backend déjà vérifié, puis on teste de bout en bout et on met en ligne.' },
    ],
  },

  contact: {
    title: 'Travaillons ensemble',
    text: 'Un site, une application, une API, un tableau de bord de données ou une identité visuelle ? Écrivez-moi : je réponds avec plaisir et on en discute.',
    subjects: ['Site ou application', 'API / backend', 'Tableau de bord de données', 'Identité visuelle', 'Enseignement', 'Autre'],
  },
}
