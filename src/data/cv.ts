/**
 * Datos del CV que no son proyectos ni publicaciones.
 * Fuente: CV_Bucket.pdf. El francés es literal del CV; el inglés es traducción.
 * Privacidad: el número de teléfono NO se publica a propósito.
 */
import type { Lang } from '../i18n/ui';

export const person = {
  name: 'Andres Torres-Cajamarca',
  email: 'andres.torres-cajamarca@imt-atlantique.net',
  linkedin: 'https://www.linkedin.com/in/antorresca/',
  linkedinLabel: 'linkedin.com/in/antorresca',
  github: 'https://github.com/antorresca',
  githubLabel: 'github.com/antorresca',
  location: 'Nantes, France',
  /** Imagen Open Graph en /public (1200×630). TODO: añadirla y poner aquí la ruta, p. ej. '/og.png'. */
  ogImage: undefined as string | undefined,
};

interface Experience {
  role: string;
  org: string;
  period: string;
  roles?: string;
  context: string;
  action: string;
  result: string;
}

interface Education {
  school: string;
  degree: string;
  period: string;
  place: string;
  /** current = formation actuelle (IMT) ; ongoing = en cours ; completed = obtenu */
  status: 'current' | 'ongoing' | 'completed';
  /** Logo en /public. mono: logo negro que se invierte en modo oscuro. */
  /** onWhite: logo a color con texto negro; lleva fondo blanco en modo oscuro. */
  logo?: { src: string; mono?: boolean; onWhite?: boolean };
}

interface Certification {
  title: string;
  translation?: string;
  issuer: string;
  date: string;
  skills: string;
}

interface SkillGroup {
  domain: string;
  skills: string[];
  usedIn?: string;
}

interface CvContent {
  subtitle: string;
  seeking: string;
  profile: string;
  /** Línea corta de idiomas en el hero. */
  languagesLine: string;
  /** Cifras destacadas bajo la entrada. */
  highlights: { value: string; label: string }[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: SkillGroup[];
  languages: { name: string; level: string }[];
  interests: string;
}

export const cv: Record<Lang, CvContent> = {
  fr: {
    subtitle: 'Élève-ingénieur à IMT Atlantique · Robotique & automatisation',
    seeking: 'Robotique et automatisation industrielle, en France.',
    profile:
      'Élève-ingénieur à IMT Atlantique (diplôme d’ingénieur), diplômé en ingénierie mécatronique et candidat au Master en automatisation industrielle de l’Universidad Nacional de Colombia (UNAL). Je conçois des robots de la mécanique à la commande sous ROS 2 — dont un hexapode autonome présenté au LACAR et publié chez Springer (premier auteur). Membre du groupe de recherche UN-Robot.',
    languagesLine: 'Français B1 · Anglais B2 · Espagnol natif',
    highlights: [
      { value: 'Springer 2026', label: 'Article publié — premier auteur' },
      { value: 'Hexapode 18 DDL', label: 'Conçu, simulé puis amélioré sous ROS 2' },
      { value: 'M.Sc.', label: 'Automatisation industrielle (UNAL)' },
      { value: 'FR · EN · ES', label: 'Français B1, anglais B2, espagnol natif' },
    ],
    experience: [
      {
        role: 'Analyste Data & Développement',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'nov. 2025 – sept. 2026',
        context:
          'Gestion des données d’entreprise et besoin d’optimisation des flux d’information internes.',
        action:
          'Administration du système ERP (Odoo 18) et pilotage de projets de développement sur mesure centrés sur la structuration et l’analyse de données.',
        result:
          'Centralisation efficace des données opérationnelles et amélioration de la traçabilité des processus décisionnels.',
      },
      {
        role: 'Assistant étudiant — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'mai – déc. 2024 ; juil. – sept. 2025',
        context:
          'Projets de robotique collaborative du laboratoire, dont le projet 58848 (robotique collaborative, laboratoires à distance et appui inter-sites) et le projet R&D PRIA-UN.',
        action:
          'Conception de prototypes robotiques, rédaction de guides pour la recherche en laboratoire (salle « Sala CAM »), documentation technique, appui inter-sites aux laboratoires à distance et gestion de la plateforme web du projet PRIA-UN.',
        result:
          'Accélération des cycles de développement matériel et augmentation de la visibilité des projets auprès de la communauté universitaire.',
      },
      {
        role: 'Co-président, coordinateur de projets et animateur d’ateliers',
        org: 'CEIMTUN-RAS (Chapitre IEEE Robotics and Automation Society), Universidad Nacional de Colombia',
        period: 'févr. 2021 – oct. 2025',
        roles:
          'Co-président (janv. – août 2023) ; coordinateur de projets (janv. 2022 – janv. 2023, août 2023 – janv. 2024) ; animateur d’ateliers Arduino (août – déc. 2022, janv. – juil. 2023) ; membre des projets de robotique (2021 – 2025).',
        context:
          'Promotion de la robotique et vulgarisation scientifique auprès des étudiants de l’université.',
        action:
          'Direction exécutive du chapitre, planification stratégique, coordination des projets de robotique, animation d’ateliers Arduino et organisation de séminaires et compétitions.',
        result:
          'Renforcement de la communauté d’ingénierie, augmentation du taux de participation et formation technique accrue des membres.',
      },
    ],
    education: [
      {
        school: 'IMT Atlantique',
        logo: { src: '/img/logos/imt-atlantique.webp', onWhite: true },
        degree: 'Diplôme d’ingénieur (grade de Master) — parcours Robotique et Interaction',
        period: 'août 2026 – août 2028 (prévu)',
        place: 'Nantes, France',
        status: 'current',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Master (M.Sc.) en Automatisation Industrielle — Robotique et systèmes autonomes',
        period: 'mars 2025 – nov. 2026 (prévu)',
        place: 'Bogotá, Colombie',
        status: 'ongoing',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Licence (B.Sc.) en Ingénierie Mécatronique',
        period: 'mars 2020 – nov. 2025',
        place: 'Bogotá, Colombie',
        status: 'completed',
      },
    ],
    certifications: [
      {
        title: 'DELF B1 (Diplôme d’études en langue française)',
        issuer: 'France Éducation international',
        date: 'mars 2026',
        skills: 'Français',
      },
      {
        title: 'Automotive Mechatronics',
        issuer: 'Universidad Nacional de Colombia',
        date: 'févr. 2024',
        skills: 'Mécatronique, systèmes embarqués',
      },
      {
        title: 'Introducción al análisis de sistemas de control con MATLAB',
        translation: 'Introduction à l’analyse des systèmes de commande avec MATLAB',
        issuer: 'Universidad de los Andes (Colombie)',
        date: 'juil. 2023',
        skills: 'Automatique, MATLAB',
      },
      {
        title: 'Transpórtate a futuro con robótica disruptiva',
        translation: 'Robotique disruptive',
        issuer: 'CEIMTUN-RAS (Universidad Nacional de Colombia)',
        date: 'avr. 2023',
        skills: 'Robotique',
      },
      {
        title: 'Additive Manufacturing',
        issuer: 'University of Michigan',
        date: 'août 2022',
        skills: 'Fabrication additive, prototypage',
      },
    ],
    skills: [
      {
        domain: 'Programmation',
        skills: ['Python (avancé)', 'MATLAB (avancé)', 'C++ (intermédiaire)'],
        usedIn: 'Hexapode, mémoire, Equation Coffee',
      },
      {
        domain: 'Robotique',
        skills: ['ROS 2', 'CoppeliaSim', 'Navigation autonome', 'Détection d’objets'],
        usedIn: 'Hexapode, UN-Robot',
      },
      {
        domain: 'IA',
        skills: ['Machine Learning (intermédiaire)', 'Deep RL', 'NLP (Transformers)'],
        usedIn: 'Mémoire de Master',
      },
      {
        domain: 'Matériel et commande',
        skills: [
          'Arduino (intermédiaire)',
          'Automatique (systèmes de commande)',
          'Intégration de capteurs',
        ],
        usedIn: 'Hexapode 18 DDL, LabFabEx',
      },
      {
        domain: 'Data et outils métier',
        skills: ['ERP Odoo 18', 'Gestion et organisation des données'],
        usedIn: 'Equation Coffee',
      },
      {
        domain: 'Transversal',
        skills: [
          'Gestion de projet',
          'Esprit critique',
          'Travail en équipe',
          'Communication',
          'Leadership',
          'Documentation technique',
          'Animation d’ateliers',
        ],
        usedIn: 'CEIMTUN-RAS, LabFabEx',
      },
    ],
    languages: [
      { name: 'Français', level: 'B1 · DELF' },
      { name: 'Anglais', level: 'B2 · EF SET' },
      { name: 'Espagnol', level: 'Langue maternelle' },
      { name: 'Allemand', level: 'A1' },
    ],
    interests:
      'Robotique mobile et manipulatrice, systèmes de commande, machine learning, intégration logiciel-matériel, et vulgarisation scientifique.',
  },

  en: {
    subtitle: 'Engineering student at IMT Atlantique · Robotics & automation',
    seeking: 'Robotics and industrial automation, in France.',
    profile:
      'Engineering student at IMT Atlantique (Diplôme d’ingénieur), mechatronics engineering graduate and Master’s candidate in industrial automation at Universidad Nacional de Colombia (UNAL). I build robots from mechanics to ROS 2 control — including an autonomous hexapod presented at LACAR and published by Springer (first author). Member of the UN-Robot research group.',
    languagesLine: 'French B1 · English B2 · Spanish native',
    highlights: [
      { value: 'Springer 2026', label: 'Published paper — first author' },
      { value: '18-DoF hexapod', label: 'Designed, simulated, then upgraded with ROS 2' },
      { value: 'M.Sc.', label: 'Industrial automation (UNAL)' },
      { value: 'FR · EN · ES', label: 'French B1, English B2, Spanish native' },
    ],
    experience: [
      {
        role: 'Data Analyst & Developer',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'Nov 2025 – Sep 2026',
        context:
          'Managing company data, with a need to streamline internal information flows.',
        action:
          'Administered the ERP system (Odoo 18) and led custom development projects focused on structuring and analysing data.',
        result:
          'Effective centralisation of operational data and improved traceability of decision-making processes.',
      },
      {
        role: 'Student Assistant — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'May – Dec 2024; Jul – Sep 2025',
        context:
          'The lab’s collaborative robotics projects, including project 58848 (collaborative robotics, remote laboratories and inter-campus support) and the PRIA-UN R&D project.',
        action:
          'Designed robotic prototypes, wrote research guides for the lab (“Sala CAM” room), produced technical documentation, provided inter-campus support to remote labs and managed the PRIA-UN project website.',
        result:
          'Faster hardware development cycles and greater visibility of the projects within the university community.',
      },
      {
        role: 'Co-chair, Project Coordinator and Workshop Leader',
        org: 'CEIMTUN-RAS (IEEE Robotics and Automation Society Student Chapter), Universidad Nacional de Colombia',
        period: 'Feb 2021 – Oct 2025',
        roles:
          'Co-chair (Jan – Aug 2023); project coordinator (Jan 2022 – Jan 2023, Aug 2023 – Jan 2024); Arduino workshop leader (Aug – Dec 2022, Jan – Jul 2023); robotics project member (2021 – 2025).',
        context: 'Promoting robotics and science outreach among university students.',
        action:
          'Executive leadership of the chapter, strategic planning, coordination of robotics projects, Arduino workshops and organisation of seminars and competitions.',
        result:
          'A stronger engineering community, higher participation and improved technical training for members.',
      },
    ],
    education: [
      {
        school: 'IMT Atlantique',
        logo: { src: '/img/logos/imt-atlantique.webp', onWhite: true },
        degree: 'Diplôme d’ingénieur — Engineering degree (Master’s level), Robotics and Interaction track',
        period: 'Aug 2026 – Aug 2028 (expected)',
        place: 'Nantes, France',
        status: 'current',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Master’s (M.Sc.) in Industrial Automation — Robotics and autonomous systems',
        period: 'Mar 2025 – Nov 2026 (expected)',
        place: 'Bogotá, Colombia',
        status: 'ongoing',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Bachelor’s (B.Sc.) in Mechatronics Engineering',
        period: 'Mar 2020 – Nov 2025',
        place: 'Bogotá, Colombia',
        status: 'completed',
      },
    ],
    certifications: [
      {
        title: 'DELF B1 (Diplôme d’études en langue française)',
        issuer: 'France Éducation international',
        date: 'Mar 2026',
        skills: 'French',
      },
      {
        title: 'Automotive Mechatronics',
        issuer: 'Universidad Nacional de Colombia',
        date: 'Feb 2024',
        skills: 'Mechatronics, embedded systems',
      },
      {
        title: 'Introducción al análisis de sistemas de control con MATLAB',
        translation: 'Introduction to control systems analysis with MATLAB',
        issuer: 'Universidad de los Andes (Colombia)',
        date: 'Jul 2023',
        skills: 'Control engineering, MATLAB',
      },
      {
        title: 'Transpórtate a futuro con robótica disruptiva',
        translation: 'Disruptive robotics',
        issuer: 'CEIMTUN-RAS (Universidad Nacional de Colombia)',
        date: 'Apr 2023',
        skills: 'Robotics',
      },
      {
        title: 'Additive Manufacturing',
        issuer: 'University of Michigan',
        date: 'Aug 2022',
        skills: 'Additive manufacturing, prototyping',
      },
    ],
    skills: [
      {
        domain: 'Programming',
        skills: ['Python (advanced)', 'MATLAB (advanced)', 'C++ (intermediate)'],
        usedIn: 'Hexapod, Master’s thesis, Equation Coffee',
      },
      {
        domain: 'Robotics',
        skills: ['ROS 2', 'CoppeliaSim', 'Autonomous navigation', 'Object detection'],
        usedIn: 'Hexapod, UN-Robot',
      },
      {
        domain: 'AI',
        skills: ['Machine Learning (intermediate)', 'Deep RL', 'NLP (Transformers)'],
        usedIn: 'Master’s thesis',
      },
      {
        domain: 'Hardware & control',
        skills: [
          'Arduino (intermediate)',
          'Control engineering (control systems)',
          'Sensor integration',
        ],
        usedIn: '18-DoF hexapod, LabFabEx',
      },
      {
        domain: 'Data & business tools',
        skills: ['Odoo 18 ERP', 'Data management and organisation'],
        usedIn: 'Equation Coffee',
      },
      {
        domain: 'Transferable skills',
        skills: [
          'Project management',
          'Critical thinking',
          'Teamwork',
          'Communication',
          'Leadership',
          'Technical documentation',
          'Workshop facilitation',
        ],
        usedIn: 'CEIMTUN-RAS, LabFabEx',
      },
    ],
    languages: [
      { name: 'French', level: 'B1 · DELF' },
      { name: 'English', level: 'B2 · EF SET' },
      { name: 'Spanish', level: 'Native' },
      { name: 'German', level: 'A1' },
    ],
    interests:
      'Mobile and manipulator robotics, control systems, machine learning, hardware-software integration, and science outreach.',
  },
  es: {
    subtitle: 'Estudiante de ingeniería en IMT Atlantique · Robótica y automatización',
    seeking: 'Robótica y automatización industrial, en Francia.',
    profile:
      'Estudiante de ingeniería en IMT Atlantique (Diplôme d’ingénieur), ingeniero mecatrónico y candidato a magíster en Automatización Industrial de la Universidad Nacional de Colombia (UNAL). Diseño robots desde la mecánica hasta el control con ROS 2 — entre ellos un hexápodo autónomo presentado en el LACAR y publicado por Springer (primer autor). Miembro del grupo de investigación UN-Robot.',
    languagesLine: 'Francés B1 · Inglés B2 · Español nativo',
    highlights: [
      { value: 'Springer 2026', label: 'Artículo publicado — primer autor' },
      { value: 'Hexápodo 18 GDL', label: 'Diseñado, simulado y luego mejorado con ROS 2' },
      { value: 'M.Sc.', label: 'Automatización industrial (UNAL)' },
      { value: 'FR · EN · ES', label: 'Francés B1, inglés B2, español nativo' },
    ],
    experience: [
      {
        role: 'Analista de datos y desarrollo',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'nov. 2025 – sept. 2026',
        context:
          'Gestión de los datos de la empresa y necesidad de ordenar los flujos de información internos.',
        action:
          'Administración del ERP (Odoo 18) y dirección de desarrollos a la medida orientados a estructurar y analizar datos.',
        result:
          'Datos operativos centralizados y mejor trazabilidad de los procesos de toma de decisiones.',
      },
      {
        role: 'Estudiante auxiliar — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'may. – dic. 2024; jul. – sept. 2025',
        context:
          'Proyectos de robótica colaborativa del laboratorio, entre ellos el proyecto 58848 (robótica colaborativa, laboratorios remotos y apoyo entre sedes) y el proyecto de I+D PRIA-UN.',
        action:
          'Diseño de prototipos robóticos, redacción de guías para la investigación en el laboratorio (sala «Sala CAM»), documentación técnica, apoyo entre sedes a los laboratorios remotos y gestión del sitio web del proyecto PRIA-UN.',
        result:
          'Ciclos de desarrollo de hardware más rápidos y mayor visibilidad de los proyectos en la comunidad universitaria.',
      },
      {
        role: 'Copresidente, coordinador de proyectos y tallerista',
        org: 'CEIMTUN-RAS (Capítulo estudiantil IEEE Robotics and Automation Society), Universidad Nacional de Colombia',
        period: 'feb. 2021 – oct. 2025',
        roles:
          'Copresidente (ene. – ago. 2023); coordinador de proyectos (ene. 2022 – ene. 2023, ago. 2023 – ene. 2024); tallerista de Arduino (ago. – dic. 2022, ene. – jul. 2023); miembro de los proyectos de robótica (2021 – 2025).',
        context: 'Promoción de la robótica y divulgación científica entre los estudiantes de la universidad.',
        action:
          'Dirección del capítulo, planeación estratégica, coordinación de proyectos de robótica, talleres de Arduino y organización de seminarios y competencias.',
        result:
          'Una comunidad de ingeniería más fuerte, mayor participación y mejor formación técnica de los miembros.',
      },
    ],
    education: [
      {
        school: 'IMT Atlantique',
        logo: { src: '/img/logos/imt-atlantique.webp', onWhite: true },
        degree: 'Diplôme d’ingénieur (nivel máster) — énfasis en Robótica e Interacción',
        period: 'ago. 2026 – ago. 2028 (previsto)',
        place: 'Nantes, Francia',
        status: 'current',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Maestría (M.Sc.) en Automatización Industrial — Robótica y sistemas autónomos',
        period: 'mar. 2025 – nov. 2026 (previsto)',
        place: 'Bogotá, Colombia',
        status: 'ongoing',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Pregrado en Ingeniería Mecatrónica',
        period: 'mar. 2020 – nov. 2025',
        place: 'Bogotá, Colombia',
        status: 'completed',
      },
    ],
    certifications: [
      {
        title: 'DELF B1 (Diplôme d’études en langue française)',
        issuer: 'France Éducation international',
        date: 'mar. 2026',
        skills: 'Francés',
      },
      {
        title: 'Automotive Mechatronics',
        issuer: 'Universidad Nacional de Colombia',
        date: 'feb. 2024',
        skills: 'Mecatrónica, sistemas embebidos',
      },
      {
        title: 'Introducción al análisis de sistemas de control con MATLAB',
        issuer: 'Universidad de los Andes (Colombia)',
        date: 'jul. 2023',
        skills: 'Control automático, MATLAB',
      },
      {
        title: 'Transpórtate a futuro con robótica disruptiva',
        issuer: 'CEIMTUN-RAS (Universidad Nacional de Colombia)',
        date: 'abr. 2023',
        skills: 'Robótica',
      },
      {
        title: 'Additive Manufacturing',
        issuer: 'University of Michigan',
        date: 'ago. 2022',
        skills: 'Manufactura aditiva, prototipado',
      },
    ],
    skills: [
      {
        domain: 'Programación',
        skills: ['Python (avanzado)', 'MATLAB (avanzado)', 'C++ (intermedio)'],
        usedIn: 'Hexápodo, tesis de maestría, Equation Coffee',
      },
      {
        domain: 'Robótica',
        skills: ['ROS 2', 'CoppeliaSim', 'Navegación autónoma', 'Detección de objetos'],
        usedIn: 'Hexápodo, UN-Robot',
      },
      {
        domain: 'IA',
        skills: ['Machine Learning (intermedio)', 'Deep RL', 'PLN (Transformers)'],
        usedIn: 'Tesis de maestría',
      },
      {
        domain: 'Hardware y control',
        skills: [
          'Arduino (intermedio)',
          'Control automático (sistemas de control)',
          'Integración de sensores',
        ],
        usedIn: 'Hexápodo 18 GDL, LabFabEx',
      },
      {
        domain: 'Datos y herramientas de negocio',
        skills: ['ERP Odoo 18', 'Gestión y organización de datos'],
        usedIn: 'Equation Coffee',
      },
      {
        domain: 'Transversales',
        skills: [
          'Gestión de proyectos',
          'Pensamiento crítico',
          'Trabajo en equipo',
          'Comunicación',
          'Liderazgo',
          'Documentación técnica',
          'Facilitación de talleres',
        ],
        usedIn: 'CEIMTUN-RAS, LabFabEx',
      },
    ],
    languages: [
      { name: 'Francés', level: 'B1 · DELF' },
      { name: 'Inglés', level: 'B2 · EF SET' },
      { name: 'Español', level: 'Nativo' },
      { name: 'Alemán', level: 'A1' },
    ],
    interests:
      'Robótica móvil y manipuladora, sistemas de control, machine learning, integración hardware-software y divulgación científica.',
  },
};
