/**
 * Datos del CV que no son proyectos ni publicaciones.
 * Fuente: CV_bucket.tex (CV maestro). El francés es la referencia; el inglés y el español son traducciones fieles.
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
  /** Cours ou parcours principaux. */
  courses?: string;
  /** Précision (admission, etc.). */
  note?: string;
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
  /** Aparece en la portada (el resto solo en la página de competencias). */
  home?: boolean;
  /** Herramientas vistas solo en cursos: última línea « Notions : ». */
  notions?: string[];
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
      'Élève-ingénieur en 2e année à IMT Atlantique (TAF ROBIN – Robotique et Interaction), ingénieur en mécatronique de l’Universidad Nacional de Colombia et en fin de Master en Automatisation Industrielle. Compétences en contrôle-commande, automatisme industriel, conception mécatronique, robotique (ROS 2) et intelligence artificielle. Expérience d’un projet mené pour un industriel, de la conception au montage en usine, et de coordination d’équipes (chapitre étudiant IEEE RAS). Premier auteur d’un article publié chez Springer. Membre du groupe de recherche UN-Robot depuis 2024.',
    languagesLine: 'Français B1 · Anglais B2 · Espagnol natif',
    highlights: [
      { value: 'Springer 2026', label: 'Article publié — premier auteur' },
      { value: 'Hexapode 18 DDL', label: 'Conçu, simulé puis amélioré sous ROS 2' },
      { value: 'Projet industriel', label: 'Machine conçue pour un client et montée en usine' },
      { value: 'FR · EN · ES', label: 'Français B1, anglais B2, espagnol natif' },
    ],
    experience: [
      {
        role: 'Analyste Data & Développement',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'nov. 2025 – sept. 2026',
        context:
          'Données opérationnelles dispersées et besoin d’optimisation des flux d’information internes.',
        action:
          'Administration de l’ERP Odoo 18 et développement de modules sur mesure en Python et SQL (PostgreSQL), avec un peu de XML pour les vues.',
        result:
          'Module de gestion des échantillons commerciaux (inventaire par projet et par région, réservations par lot, notifications automatiques, historique) ; module de marges pour 3 sociétés, actualisé toutes les heures ; automatisations n8n en production (Odoo vers Postgres pour Grafana, export quotidien vers Google Sheets) ; intégration Odoo–n8n par webhook, sans écriture directe en base.',
      },
      {
        role: 'Assistant étudiant — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'mai – déc. 2024 ; juil. – sept. 2025',
        context:
          'Projet 58848 du laboratoire (robotique collaborative, laboratoires à distance et appui inter-sites), dont fait partie le volet R&D PRIA-UN.',
        action:
          'Conception de prototypes robotiques, rédaction de guides pour la recherche en laboratoire (salle « Sala CAM »), documentation technique, appui inter-sites aux laboratoires à distance et gestion de la plateforme web du volet PRIA-UN.',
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
        degree: 'Diplôme d’ingénieur (grade de Master), FISE A2',
        period: 'août 2026 – août 2028 (prévu)',
        place: 'Nantes, France',
        status: 'current',
        courses: 'TAF ROBIN (Robotique et Interaction), automatique et ingénierie des systèmes. Cours suivis : fondements de la robotique (cinématique, dynamique).',
        note: 'Boursier COLFUTURO.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Master (M.Sc.) en Automatisation Industrielle — Robotique et systèmes autonomes',
        period: 'mars 2025 – févr. 2027 (prévu)',
        place: 'Bogotá, Colombie',
        status: 'ongoing',
        courses: 'Robotique mobile, systèmes non linéaires, algèbre linéaire et systèmes linéaires, vision par ordinateur, réseaux de neurones, traitement automatique du langage, automatisation des procédés industriels.',
        note: 'Admission anticipée au Master comme option de fin d’études du diplôme d’ingénieur.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Diplôme d’ingénieur colombien en mécatronique (Ingeniero Mecatrónico, cursus de 10 semestres)',
        period: 'mars 2020 – nov. 2025',
        place: 'Bogotá, Colombie',
        status: 'completed',
        courses: 'Commande et techniques de commande, servomécanismes, capteurs et actionneurs, robotique, automatisation des procédés de fabrication, conception mécatronique, éléments finis, résistance des matériaux, procédés de fabrication, électronique analogique et numérique, microcontrôleurs, circuits électriques, signaux et systèmes, réseaux informatiques, ingénierie économique, finance.',
        note: 'Major de promotion (premier de sa cohorte), moyenne générale 4,4/5,0.',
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
        title: 'NX Student Day 2024',
        issuer: 'Siemens Software',
        date: '2024',
        skills: 'Siemens NX, CAO',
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
        domain: 'Automatisme industriel',
        home: true,
        skills: [
          'Automates programmables (PLC Siemens S7-1200)',
          'GRAFCET et Ladder',
          'P&ID (ISA S5.1)',
          'Plant Simulation (SimTalk)',
          'OPC UA',
          'FluidSIM et CADe SIMU',
          'Notions de SCADA',
        ],
      },
      {
        domain: 'Contrôle-commande',
        home: true,
        skills: [
          'MATLAB / Simulink / Simscape (avancé)',
          'Régulation PID (réglages IMC et SIMC)',
          'Commande linéaire et non linéaire (modes glissants, H∞)',
          'Estimation d’état (filtres de Kalman, observateurs non linéaires)',
          'Traitement du signal',
        ],
      },
      {
        domain: 'CAO, calcul et fabrication',
        skills: [
          'Autodesk Inventor',
          'Impression 3D',
          'Découpe laser',
        ],
        notions: ['AutoCAD', 'Fusion 360', 'Siemens NX', 'ANSYS', 'Mastercam'],
      },
      {
        domain: 'Robotique',
        home: true,
        skills: [
          'ROS 2',
          'CoppeliaSim',
          'Gazebo',
          'PyBullet',
          'Navigation autonome',
          'Localisation AMCL (Nav2)',
          'Planification de trajectoire (PRM, A*)',
          'Suivi de trajectoire (Pure Pursuit)',
          'Contrôle de démarche',
        ],
        notions: ['Modélisation cinématique et dynamique', 'ROS (1)', 'RoboDK', 'RobotStudio'],
      },
      {
        domain: 'Vision et intelligence artificielle',
        skills: [
          'Vision par ordinateur (caméra stéréo ZED, nuages de points)',
          'Détection d’objets',
          'Réseaux convolutifs',
          'Deep Reinforcement Learning (Stable-Baselines3, Gymnasium)',
          'NLP (Transformers)',
        ],
      },
      {
        domain: 'Électronique et embarqué',
        skills: [
          'Arduino (intermédiaire)',
          'Raspberry Pi',
          'Microcontrôleurs PIC',
          'FPGA',
          'Servomoteurs Dynamixel',
          'Intégration de capteurs (LiDAR, caméras, couleur RGB)',
        ],
      },
      {
        domain: 'Programmation',
        home: true,
        skills: [
          'Python (avancé)',
          'MATLAB (avancé)',
          'C++ (intermédiaire)',
          'Java',
          'SQL',
          'Git / GitHub',
          'Linux / Ubuntu',
          'Docker',
        ],
      },
      {
        domain: 'Data, réseaux et outils métier',
        skills: [
          'ERP Odoo 18 (développement de modules en Python)',
          'PostgreSQL',
          'n8n',
          'Grafana',
          'Google Cloud',
        ],
        notions: ['Cisco Packet Tracer'],
      },
      {
        domain: 'Compétences transversales',
        skills: [
          'Gestion et coordination de projet',
          'Relation avec un client industriel',
          'Analyse économique de projet',
          'Travail en équipe',
          'Communication',
          'Leadership',
          'Documentation technique',
          'Animation d’ateliers',
        ],
      },
    ],
    languages: [
      { name: 'Français', level: 'B1 · DELF' },
      { name: 'Anglais', level: 'B2 · EF SET' },
      { name: 'Espagnol', level: 'Langue maternelle' },
      { name: 'Allemand', level: 'A1' },
    ],
    interests:
      'Robotique mobile et manipulatrice, systèmes de commande, intelligence artificielle, intégration logiciel-matériel, mathématiques, physique, vulgarisation scientifique.',
  },

  en: {
    subtitle: 'Engineering student at IMT Atlantique · Robotics & automation',
    seeking: 'Robotics and industrial automation, in France.',
    profile:
      'Second-year engineering student at IMT Atlantique (TAF ROBIN – Robotics and Interaction), mechatronics engineer from Universidad Nacional de Colombia, finishing a Master’s in Industrial Automation. Skills in control engineering, industrial automation, mechatronic design, robotics (ROS 2) and artificial intelligence. Experience of a project for an industrial client, from design to installation in the factory, and of team coordination (IEEE RAS student chapter). First author of a paper published by Springer. Member of the UN-Robot research group since 2024.',
    languagesLine: 'French B1 · English B2 · Spanish native',
    highlights: [
      { value: 'Springer 2026', label: 'Published paper — first author' },
      { value: '18-DoF hexapod', label: 'Designed, simulated, then upgraded with ROS 2' },
      { value: 'Industrial project', label: 'Machine designed for a client and installed in the factory' },
      { value: 'FR · EN · ES', label: 'French B1, English B2, Spanish native' },
    ],
    experience: [
      {
        role: 'Data Analyst & Developer',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'Nov 2025 – Sep 2026',
        context:
          'Scattered operational data and a need to streamline internal information flows.',
        action:
          'Administered the Odoo 18 ERP and developed custom modules in Python and SQL (PostgreSQL), with some XML for the views.',
        result:
          'Commercial samples management module (inventory by project and region, batch reservations, automatic notifications, history); margins module for 3 companies, updated every hour; n8n automations in production (Odoo to Postgres for Grafana, daily export to Google Sheets); Odoo–n8n integration via webhook, without writing directly to the database.',
      },
      {
        role: 'Student Assistant — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'May – Dec 2024; Jul – Sep 2025',
        context:
          'The lab’s project 58848 (collaborative robotics, remote laboratories and inter-campus support), which includes the PRIA-UN R&D strand.',
        action:
          'Designed robotic prototypes, wrote research guides for the lab (“Sala CAM” room), produced technical documentation, provided inter-campus support to remote labs and managed the web platform of the PRIA-UN strand.',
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
        degree: 'Diplôme d’ingénieur (Master’s level), FISE A2',
        period: 'Aug 2026 – Aug 2028 (expected)',
        place: 'Nantes, France',
        status: 'current',
        courses: 'TAF ROBIN (Robotics and Interaction), control engineering and systems engineering. Courses taken: foundations of robotics (kinematics, dynamics).',
        note: 'COLFUTURO scholarship holder.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Master’s (M.Sc.) in Industrial Automation — Robotics and autonomous systems',
        period: 'Mar 2025 – Feb 2027 (expected)',
        place: 'Bogotá, Colombia',
        status: 'ongoing',
        courses: 'Mobile robotics, nonlinear systems, linear algebra and linear systems, computer vision, neural networks, natural language processing, industrial process automation.',
        note: 'Early admission to the Master’s as the final-year option of the engineering degree.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Colombian engineering degree in mechatronics (Ingeniero Mecatrónico, 10-semester programme)',
        period: 'Mar 2020 – Nov 2025',
        place: 'Bogotá, Colombia',
        status: 'completed',
        courses: 'Control and control techniques, servomechanisms, sensors and actuators, robotics, manufacturing process automation, mechatronic design, finite elements, strength of materials, manufacturing processes, analogue and digital electronics, microcontrollers, electric circuits, signals and systems, computer networks, engineering economics, finance.',
        note: 'Top of the class (first in the cohort), overall GPA 4.4/5.0.',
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
        title: 'NX Student Day 2024',
        issuer: 'Siemens Software',
        date: '2024',
        skills: 'Siemens NX, CAD',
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
        domain: 'Industrial automation',
        home: true,
        skills: [
          'Programmable logic controllers (Siemens S7-1200 PLC)',
          'GRAFCET and Ladder',
          'P&ID (ISA S5.1)',
          'Plant Simulation (SimTalk)',
          'OPC UA',
          'FluidSIM and CADe SIMU',
          'SCADA basics',
        ],
      },
      {
        domain: 'Control engineering',
        home: true,
        skills: [
          'MATLAB / Simulink / Simscape (advanced)',
          'PID control (IMC and SIMC tuning)',
          'Linear and nonlinear control (sliding modes, H∞)',
          'State estimation (Kalman filters, nonlinear observers)',
          'Signal processing',
        ],
      },
      {
        domain: 'CAD, analysis and manufacturing',
        skills: [
          'Autodesk Inventor',
          '3D printing',
          'Laser cutting',
        ],
        notions: ['AutoCAD', 'Fusion 360', 'Siemens NX', 'ANSYS', 'Mastercam'],
      },
      {
        domain: 'Robotics',
        home: true,
        skills: [
          'ROS 2',
          'CoppeliaSim',
          'Gazebo',
          'PyBullet',
          'Autonomous navigation',
          'AMCL localisation (Nav2)',
          'Trajectory planning (PRM, A*)',
          'Path tracking (Pure Pursuit)',
          'Gait control',
        ],
        notions: ['Kinematic and dynamic modelling', 'ROS (1)', 'RoboDK', 'RobotStudio'],
      },
      {
        domain: 'Vision and artificial intelligence',
        skills: [
          'Computer vision (ZED stereo camera, point clouds)',
          'Object detection',
          'Convolutional networks',
          'Deep Reinforcement Learning (Stable-Baselines3, Gymnasium)',
          'NLP (Transformers)',
        ],
      },
      {
        domain: 'Electronics and embedded',
        skills: [
          'Arduino (intermediate)',
          'Raspberry Pi',
          'PIC microcontrollers',
          'FPGA',
          'Dynamixel servomotors',
          'Sensor integration (LiDAR, cameras, RGB colour)',
        ],
      },
      {
        domain: 'Programming',
        home: true,
        skills: [
          'Python (advanced)',
          'MATLAB (advanced)',
          'C++ (intermediate)',
          'Java',
          'SQL',
          'Git / GitHub',
          'Linux / Ubuntu',
          'Docker',
        ],
      },
      {
        domain: 'Data, networks and business tools',
        skills: [
          'Odoo 18 ERP (module development in Python)',
          'PostgreSQL',
          'n8n',
          'Grafana',
          'Google Cloud',
        ],
        notions: ['Cisco Packet Tracer'],
      },
      {
        domain: 'Transferable skills',
        skills: [
          'Project management and coordination',
          'Working with an industrial client',
          'Project economic analysis',
          'Teamwork',
          'Communication',
          'Leadership',
          'Technical documentation',
          'Workshop facilitation',
        ],
      },
    ],
    languages: [
      { name: 'French', level: 'B1 · DELF' },
      { name: 'English', level: 'B2 · EF SET' },
      { name: 'Spanish', level: 'Native' },
      { name: 'German', level: 'A1' },
    ],
    interests:
      'Mobile and manipulator robotics, control systems, artificial intelligence, hardware-software integration, mathematics, physics, science outreach.',
  },
  es: {
    subtitle: 'Estudiante de ingeniería en IMT Atlantique · Robótica y automatización',
    seeking: 'Robótica y automatización industrial, en Francia.',
    profile:
      'Estudiante de segundo año de ingeniería en IMT Atlantique (TAF ROBIN – Robótica e Interacción), ingeniero mecatrónico de la Universidad Nacional de Colombia y terminando la Maestría en Automatización Industrial. Competencias en control, automatización industrial, diseño mecatrónico, robótica (ROS 2) e inteligencia artificial. Experiencia en un proyecto para un cliente industrial, del diseño al montaje en planta, y en coordinación de equipos (capítulo estudiantil IEEE RAS). Primer autor de un artículo publicado por Springer. Miembro del grupo de investigación UN-Robot desde 2024.',
    languagesLine: 'Francés B1 · Inglés B2 · Español nativo',
    highlights: [
      { value: 'Springer 2026', label: 'Artículo publicado — primer autor' },
      { value: 'Hexápodo 18 GDL', label: 'Diseñado, simulado y luego mejorado con ROS 2' },
      { value: 'Proyecto industrial', label: 'Máquina diseñada para un cliente y montada en planta' },
      { value: 'FR · EN · ES', label: 'Francés B1, inglés B2, español nativo' },
    ],
    experience: [
      {
        role: 'Analista de datos y desarrollo',
        org: 'Equation Coffee – The Coffee Hub, Bogotá',
        period: 'nov. 2025 – sept. 2026',
        context:
          'Datos operativos dispersos y necesidad de optimizar los flujos de información internos.',
        action:
          'Administración del ERP Odoo 18 y desarrollo de módulos a la medida en Python y SQL (PostgreSQL), con algo de XML para las vistas.',
        result:
          'Módulo de gestión de muestras comerciales (inventario por proyecto y por región, reservas por lote, notificaciones automáticas, historial); módulo de márgenes para 3 sociedades, actualizado cada hora; automatizaciones n8n en producción (de Odoo a Postgres para Grafana, exportación diaria a Google Sheets); integración Odoo–n8n por webhook, sin escribir directamente en la base de datos.',
      },
      {
        role: 'Estudiante auxiliar — LabFabEx',
        org: 'Experimental Factory Lab (LabFabEx UN), Universidad Nacional de Colombia, Bogotá',
        period: 'may. – dic. 2024; jul. – sept. 2025',
        context:
          'Proyecto 58848 del laboratorio (robótica colaborativa, laboratorios remotos y apoyo entre sedes), del que forma parte el componente de I+D PRIA-UN.',
        action:
          'Diseño de prototipos robóticos, redacción de guías para la investigación en el laboratorio (sala «Sala CAM»), documentación técnica, apoyo entre sedes a los laboratorios remotos y gestión de la plataforma web del componente PRIA-UN.',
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
        degree: 'Diplôme d’ingénieur (nivel máster), FISE A2',
        period: 'ago. 2026 – ago. 2028 (previsto)',
        place: 'Nantes, Francia',
        status: 'current',
        courses: 'TAF ROBIN (Robótica e Interacción), control automático e ingeniería de sistemas. Cursos vistos: fundamentos de robótica (cinemática, dinámica).',
        note: 'Becario COLFUTURO.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Maestría (M.Sc.) en Automatización Industrial — Robótica y sistemas autónomos',
        period: 'mar. 2025 – feb. 2027 (previsto)',
        place: 'Bogotá, Colombia',
        status: 'ongoing',
        courses: 'Robótica móvil, sistemas no lineales, álgebra lineal y sistemas lineales, visión por computador, redes neuronales, procesamiento de lenguaje natural, automatización de procesos industriales.',
        note: 'Admisión anticipada a la maestría como opción de grado del pregrado.',
      },
      {
        school: 'Universidad Nacional de Colombia',
        logo: { src: '/img/logos/unal.webp', mono: true },
        degree: 'Ingeniería Mecatrónica (pregrado de 10 semestres)',
        period: 'mar. 2020 – nov. 2025',
        place: 'Bogotá, Colombia',
        status: 'completed',
        courses: 'Control y técnicas de control, servomecanismos, sensores y actuadores, robótica, automatización de procesos de manufactura, diseño mecatrónico, elementos finitos, resistencia de materiales, procesos de manufactura, electrónica análoga y digital, microcontroladores, circuitos eléctricos, señales y sistemas, redes de computadores, ingeniería económica, finanzas.',
        note: 'Primer puesto de la promoción (primero de su cohorte), promedio general 4,4/5,0.',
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
        title: 'NX Student Day 2024',
        issuer: 'Siemens Software',
        date: '2024',
        skills: 'Siemens NX, CAD',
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
        domain: 'Automatización industrial',
        home: true,
        skills: [
          'Autómatas programables (PLC Siemens S7-1200)',
          'GRAFCET y Ladder',
          'P&ID (ISA S5.1)',
          'Plant Simulation (SimTalk)',
          'OPC UA',
          'FluidSIM y CADe SIMU',
          'Nociones de SCADA',
        ],
      },
      {
        domain: 'Control',
        home: true,
        skills: [
          'MATLAB / Simulink / Simscape (avanzado)',
          'Regulación PID (sintonía IMC y SIMC)',
          'Control lineal y no lineal (modos deslizantes, H∞)',
          'Estimación de estado (filtros de Kalman, observadores no lineales)',
          'Procesamiento de señales',
        ],
      },
      {
        domain: 'CAD, cálculo y fabricación',
        skills: [
          'Autodesk Inventor',
          'Impresión 3D',
          'Corte láser',
        ],
        notions: ['AutoCAD', 'Fusion 360', 'Siemens NX', 'ANSYS', 'Mastercam'],
      },
      {
        domain: 'Robótica',
        home: true,
        skills: [
          'ROS 2',
          'CoppeliaSim',
          'Gazebo',
          'PyBullet',
          'Navegación autónoma',
          'Localización AMCL (Nav2)',
          'Planificación de trayectorias (PRM, A*)',
          'Seguimiento de trayectoria (Pure Pursuit)',
          'Control de marcha',
        ],
        notions: ['Modelado cinemático y dinámico', 'ROS (1)', 'RoboDK', 'RobotStudio'],
      },
      {
        domain: 'Visión e inteligencia artificial',
        skills: [
          'Visión por computador (cámara estéreo ZED, nubes de puntos)',
          'Detección de objetos',
          'Redes convolucionales',
          'Deep Reinforcement Learning (Stable-Baselines3, Gymnasium)',
          'PLN (Transformers)',
        ],
      },
      {
        domain: 'Electrónica y sistemas embebidos',
        skills: [
          'Arduino (intermedio)',
          'Raspberry Pi',
          'Microcontroladores PIC',
          'FPGA',
          'Servomotores Dynamixel',
          'Integración de sensores (LiDAR, cámaras, color RGB)',
        ],
      },
      {
        domain: 'Programación',
        home: true,
        skills: [
          'Python (avanzado)',
          'MATLAB (avanzado)',
          'C++ (intermedio)',
          'Java',
          'SQL',
          'Git / GitHub',
          'Linux / Ubuntu',
          'Docker',
        ],
      },
      {
        domain: 'Datos, redes y herramientas de negocio',
        skills: [
          'ERP Odoo 18 (desarrollo de módulos en Python)',
          'PostgreSQL',
          'n8n',
          'Grafana',
          'Google Cloud',
        ],
        notions: ['Cisco Packet Tracer'],
      },
      {
        domain: 'Transversales',
        skills: [
          'Gestión y coordinación de proyectos',
          'Relación con un cliente industrial',
          'Análisis económico de proyectos',
          'Trabajo en equipo',
          'Comunicación',
          'Liderazgo',
          'Documentación técnica',
          'Facilitación de talleres',
        ],
      },
    ],
    languages: [
      { name: 'Francés', level: 'B1 · DELF' },
      { name: 'Inglés', level: 'B2 · EF SET' },
      { name: 'Español', level: 'Nativo' },
      { name: 'Alemán', level: 'A1' },
    ],
    interests:
      'Robótica móvil y manipuladora, sistemas de control, inteligencia artificial, integración hardware-software, matemáticas, física y divulgación científica.',
  },
};
