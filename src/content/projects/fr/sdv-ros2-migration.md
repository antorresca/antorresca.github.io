---
title: "Migration d’un robot mobile (SDV) de ROS vers ROS 2"
shortTitle: "SDV — navigation autonome sous ROS 2"
period: "2025 – 2026"
context: "LabFabEx, UNAL — Master, « Curso Dirigido I : Algoritmos de Navegación y Localización »"
category: research
order: 20
home: true
problem: "Le robot mobile SDV 1 du LabFabEx (4 roues, deux trains différentiels, ordinateur embarqué NUC et LiDAR 360°) fonctionnait sous ROS Melodic : il fallait le migrer vers ROS 2 Humble et lui redonner une navigation autonome avec les bibliothèques et standards actuels."
approach: "Rétro-ingénierie de l’architecture existante, nouveau nœud de communication série avec la carte Tiva, re-caractérisation des moteurs et nouvelle cinématique, puis un pipeline de navigation en trois niveaux : carte globale et localisation AMCL (Nav2), planificateur A* et suivi de trajectoire Pure Pursuit développés dans le projet."
role: "Simulation (Gazebo), planification, localisation et commande de haut niveau."
tools:
  - "ROS 2 Humble"
  - "Nav2 (AMCL)"
  - "C++"
  - "Python"
  - "Gazebo"
  - "RViz2"
  - "LiDAR SICK NAV350"
result: "Robot opérationnel sous ROS 2 : il se localise, planifie son chemin et le suit jusqu’à l’objectif. Après la re-caractérisation des moteurs, l’erreur de vitesse linéaire est passée d’environ 40 % à 7 % (13 % en angulaire)."
cover:
  src: /projects/sdv-ros2-migration/robot.webp
  alt: "Le robot SDV 1 du LabFabEx, à quatre roues avec son LiDAR noir et bleu, sur le sol du laboratoire"
media:
  type: video
  src: /projects/sdv-ros2-migration/navigation.mp4
  poster: /projects/sdv-ros2-migration/navigation-poster.webp
  alt: "Vidéo sans son de la navigation : à gauche RViz2 avec la carte du laboratoire, la pose estimée et le chemin ; à droite le robot réel qui se déplace vers l’objectif"
gallery:
  - type: image
    src: /projects/sdv-ros2-migration/pipeline.webp
    alt: "Pipeline en trois niveaux : l’utilisateur envoie un objectif ; au niveau intermédiaire, carte globale, localisateur, planificateur, contrôleur et cinématique ; au niveau bas, LiDAR et moteurs"
    caption: "Pipeline de navigation en trois niveaux (libellés en espagnol)"
    wide: true
  - type: image
    src: /projects/sdv-ros2-migration/rviz.webp
    alt: "Capture de RViz2 : carte d’occupation du laboratoire, pose estimée par AMCL (flèche rouge) et chemin calculé par A*"
    caption: "Localisation AMCL et chemin A* dans RViz2"
  - type: image
    src: /projects/sdv-ros2-migration/gazebo.webp
    alt: "Modèle 3D du SDV avec son LiDAR dans l’environnement simulé du laboratoire sous Gazebo"
    caption: "Modèle du SDV dans Gazebo"
links:
  - kind: code
    label: "antorresca/Curso_Dirigido_I_252"
    href: https://github.com/antorresca/Curso_Dirigido_I_252
---

## Contexte

Le SDV 1 est un robot mobile du laboratoire LabFabEx dont l’architecture d’origine tournait sous ROS Melodic. Projet mené en binôme : étudier les algorithmes de navigation pour robots mobiles, les implémenter sur un robot à architecture différentielle et migrer le SDV vers ROS 2 Humble.

## Matériel

- **Calcul** — Intel NUC (Core i7, 8 Go de RAM) reliée au réseau du laboratoire.
- **Moteurs** — moteurs DC Maxon avec réducteur 57:1, drivers ESCON 50/5 et codeurs de 1200 impulsions par tour.
- **Interface bas niveau** — carte Tiva LaunchPad qui reçoit les consignes de la NUC par liaison série et les transmet aux drivers.
- **Perception** — LiDAR SICK NAV350 à 360°, connecté en Ethernet.

## Architecture ROS 2

- **Niveau haut** — l’utilisateur fixe un objectif depuis RViz2.
- **Niveau intermédiaire** — carte globale (map_server), localisation AMCL (Nav2), planificateur A* et suivi de trajectoire Pure Pursuit, avec un arrêt réactif lorsqu’un obstacle apparaît à 25 cm.
- **Niveau bas** — cinématique inverse et odométrie (sdv_controller), communication série avec la Tiva (sdv_serial) et pilote du LiDAR (sick_scan_xd).

## Résultats

| Vitesse | Consigne | Mesurée | Erreur |
|---|---|---|---|
| Linéaire | 0,1 m/s | 0,09 m/s | 7 % |
| Angulaire | 0,5 rad/s | 0,43 rad/s | 13 % |

Avant la re-caractérisation, la cinématique d’origine donnait 0,06 m/s pour une consigne de 0,1 m/s (environ 40 % d’erreur). Sur le robot réel, réduire la confiance accordée à l’odométrie a amélioré la concordance entre la pose affichée dans RViz2 et le déplacement réel.

## Pistes d’amélioration

- Ajouter une IMU et lire les codeurs des moteurs pour améliorer l’odométrie.
- Utiliser l’odométrie native du LiDAR ou Hector Mapping pour une meilleure localisation.
- Intégrer une caméra stéréoscopique et de la planification de tâches.
