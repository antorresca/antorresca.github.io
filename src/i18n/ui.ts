export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Anclas de las secciones de la página principal, por idioma. */
export const sectionIds = {
  fr: {
    projects: 'projets',
    publications: 'publications',
    experience: 'experience',
    education: 'formation',
    skills: 'competences',
    contact: 'contact',
  },
  en: {
    projects: 'projects',
    publications: 'publications',
    experience: 'experience',
    education: 'education',
    skills: 'skills',
    contact: 'contact',
  },
} as const;

export type SectionKey = keyof (typeof sectionIds)['fr'];

export const ui = {
  fr: {
    'meta.title': 'Andres Torres-Cajamarca — Élève-ingénieur en robotique & automatisation',
    'meta.description':
      'Portfolio d’Andres Torres-Cajamarca, élève-ingénieur à IMT Atlantique. Recherche un stage de 4 mois en robotique et automatisation industrielle en France à partir d’avril 2027.',
    'a11y.skip': 'Aller au contenu',
    'a11y.mainNav': 'Navigation principale',
    'a11y.langNav': 'Langue',
    'theme.toDark': 'Activer le mode sombre',
    'theme.toLight': 'Activer le mode clair',
    'nav.projects': 'Projets',
    'nav.publications': 'Publications',
    'nav.experience': 'Expérience',
    'nav.education': 'Formation',
    'nav.skills': 'Compétences',
    'nav.contact': 'Contact',
    'hero.email': 'E-mail',
    'hero.availability': 'Stage · 4 mois · dès avril 2027',
    'projects.intro':
      'Une sélection de projets en robotique et automatisation. La page de chaque projet détaille le problème, l’approche, les outils et le résultat.',
    'projects.featured': 'Projets principaux',
    'projects.other': 'Autres projets',
    'projects.academic': 'Projets académiques',
    'highlights.title': 'En bref',
    'highlights.projects': 'Projets phares',
    'highlights.all': 'Tous les projets',
    'project.problem': 'Problème',
    'project.approach': 'Approche',
    'project.tools': 'Outils',
    'project.result': 'Résultat',
    'project.details': 'Voir le projet',
    'project.back': 'Retour aux projets',
    'project.ongoing': 'En cours',
    'project.relatedPubs': 'Publications liées',
    'project.notes': 'Description détaillée',
    'project.gallery': 'Galerie',
    'media.watch': 'Voir la vidéo sur YouTube',
    'project.links': 'Liens',
    'link.code': 'Code',
    'link.paper': 'Article',
    'link.video': 'Vidéo',
    'link.demo': 'Démo',
    'link.other': 'Lien',
    'pub.status.published': 'Publié',
    'pub.status.review': 'En relecture',
    'pub.status.preparation': 'En préparation',
    'pub.role.first': 'Premier auteur',
    'pub.role.author': 'Auteur',
    'pub.role.coauthor': 'Co-auteur',
    'pub.authors': 'liste des auteurs',
    'pub.project': 'Projet lié',
    'exp.context': 'Contexte',
    'exp.action': 'Action',
    'exp.result': 'Résultat',
    'exp.roles': 'Rôles',
    'exp.more': 'Contexte et résultat',
    'edu.degrees': 'Diplômes',
    'edu.certifications': 'Certifications',
    'edu.status.current': 'Formation actuelle',
    'edu.status.ongoing': 'En cours',
    'edu.status.completed': 'Diplômé',
    'skills.usedIn': 'Mis en œuvre dans',
    'skills.languages': 'Langues',
    'skills.interests': 'Centres d’intérêt',
    'contact.text':
      'Pour une proposition de stage ou toute question, le plus simple est de m’écrire par e-mail ou sur LinkedIn.',
    'contact.location': 'Localisation',
    'demo.title': 'Démo interactive',
    'demo.todo': 'démo interactive « oscillateurs couplés » dans le navigateur (emplacement réservé)',
    'footer.built': 'Site statique construit avec Astro.',
    'footer.source': 'Code source',
    todo: 'TODO',
  },
  en: {
    'meta.title': 'Andres Torres-Cajamarca — Engineering student in robotics & automation',
    'meta.description':
      'Portfolio of Andres Torres-Cajamarca, engineering student at IMT Atlantique. Looking for a 4-month internship in robotics and industrial automation in France starting April 2027.',
    'a11y.skip': 'Skip to content',
    'a11y.mainNav': 'Main navigation',
    'a11y.langNav': 'Language',
    'theme.toDark': 'Switch to dark mode',
    'theme.toLight': 'Switch to light mode',
    'nav.projects': 'Projects',
    'nav.publications': 'Publications',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'hero.email': 'Email',
    'hero.availability': 'Internship · 4 months · from April 2027',
    'projects.intro':
      'A selection of robotics and automation projects. Each project page details the problem, approach, tools and result.',
    'projects.featured': 'Main projects',
    'projects.other': 'Other projects',
    'projects.academic': 'Academic projects',
    'highlights.title': 'At a glance',
    'highlights.projects': 'Featured projects',
    'highlights.all': 'All projects',
    'project.problem': 'Problem',
    'project.approach': 'Approach',
    'project.tools': 'Tools',
    'project.result': 'Result',
    'project.details': 'View project',
    'project.back': 'Back to projects',
    'project.ongoing': 'Ongoing',
    'project.relatedPubs': 'Related publications',
    'project.notes': 'Detailed description',
    'project.gallery': 'Gallery',
    'media.watch': 'Watch the video on YouTube',
    'project.links': 'Links',
    'link.code': 'Code',
    'link.paper': 'Paper',
    'link.video': 'Video',
    'link.demo': 'Demo',
    'link.other': 'Link',
    'pub.status.published': 'Published',
    'pub.status.review': 'Under review',
    'pub.status.preparation': 'In preparation',
    'pub.role.first': 'First author',
    'pub.role.author': 'Author',
    'pub.role.coauthor': 'Co-author',
    'pub.authors': 'author list',
    'pub.project': 'Related project',
    'exp.context': 'Context',
    'exp.action': 'Action',
    'exp.result': 'Result',
    'exp.roles': 'Roles',
    'exp.more': 'Context and result',
    'edu.degrees': 'Degrees',
    'edu.certifications': 'Certifications',
    'edu.status.current': 'Current programme',
    'edu.status.ongoing': 'In progress',
    'edu.status.completed': 'Graduated',
    'skills.usedIn': 'Applied in',
    'skills.languages': 'Languages',
    'skills.interests': 'Interests',
    'contact.text':
      'For an internship offer or any question, the easiest way to reach me is by email or on LinkedIn.',
    'contact.location': 'Location',
    'demo.title': 'Interactive demo',
    'demo.todo': 'in-browser “coupled oscillators” interactive demo (reserved slot)',
    'footer.built': 'Static site built with Astro.',
    'footer.source': 'Source code',
    todo: 'TODO',
  },
} as const;

export type UiKey = keyof (typeof ui)['fr'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key];
}

export const homePath = (lang: Lang) => (lang === 'fr' ? '/' : '/en/');

export const projectPath = (lang: Lang, slug: string) =>
  lang === 'fr' ? `/projets/${slug}/` : `/en/projects/${slug}/`;

/** `fr/hexapod-ros2` → `hexapod-ros2` */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

/** Dos puntos con la tipografía de cada idioma ("Outils :" / "Tools:"). */
export const colon = (lang: Lang) => (lang === 'fr' ? ' :' : ':');

export const otherLang =(lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');
