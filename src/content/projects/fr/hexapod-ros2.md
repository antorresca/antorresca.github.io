---
title: Hexapode autonome pour la collecte et le tri d'objets
period: "2025"
context: Latin American Congress on Automation and Robotics (LACAR) — publié chez Springer
featured: true
order: 1
problem: Collecter et trier de façon autonome des objets assimilables à des déchets, dans un environnement contrôlé, avec un robot hexapode à 18 degrés de liberté.
approach: Vision par caméra zénithale pour localiser le robot et les objets en temps réel, planification de trajectoire PRM en Python intégrée à ROS 2 Humble, locomotion par algorithme de décision et routines de marche, et pince souple fabriquée en impression 3D.
tools:
  - ROS 2 Humble
  - Python
  - PRM (Probabilistic Roadmap)
  - Vision par ordinateur
  - CoppeliaSim
  - Robotique souple
  - Fabrication additive
result: Système validé en simulation et en conditions réelles — détection des objets, génération de trajectoires, manipulation et transport jusqu'aux zones de dépôt — et publié chez Springer.
cover:
  src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
  alt: Vue de face du robot hexapode avec sa pince souple
media:
  type: youtube
  src: jONKMQObHlg
  alt: Vidéo de démonstration de l'hexapode présentée au congrès LACAR
gallery:
  - type: image
    src: https://github.com/user-attachments/assets/aeed0a47-6ca1-4d43-a6ca-496d6a386036
    alt: Vue de dessus du robot hexapode à 18 degrés de liberté, avec une flèche rose et un disque jaune collés sur le châssis
    caption: Vue de dessus du robot
  - type: image
    src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
    alt: Vue de face du robot hexapode, avec la pince souple à trois doigts montée à l'avant
    caption: Vue de face et pince souple
  - type: image
    alt: Graphe des nœuds ROS 2 du système
    caption: graphe des nœuds ROS 2 (version traduite ; l'actuelle est en espagnol)
  - type: image
    alt: Trajectoires PRM générées vers les objets
    caption: résultats de navigation (PRM)
links:
  - kind: paper
    label: Article (Springer)
    href: https://doi.org/10.1007/978-3-032-18982-0_29
  - kind: code
    label: labsir-un/Hexapodo_v2_0
    href: https://github.com/labsir-un/Hexapodo_v2_0
---

## Mon rôle

Développement de l'architecture logicielle sous ROS 2, intégration des algorithmes de détection d'objets et des routines de navigation autonome.

## Architecture du système

- **Perception** — une caméra zénithale haute résolution observe l'espace de travail ; le traitement d'image identifie en temps réel la position du robot et celle des objets.
- **Planification** — les trajectoires sont calculées avec l'algorithme *Probabilistic Roadmap* (PRM), développé en Python et intégré à ROS 2 Humble.
- **Locomotion** — un algorithme de décision, combiné à des routines de marche prédéfinies, conduit le robot vers les points cibles.
- **Manipulation** — une pince flexible conçue selon les principes de la robotique souple, réalisée en fabrication additive et optimisée pour s'adapter à des objets de géométries variées.

## Validation

Le système a été validé en simulation (CoppeliaSim) et lors d'expériences réelles : détection des objets, génération des trajectoires, manipulation et transport des objets jusqu'aux zones de dépôt désignées.

<span class="todo" data-todo="chiffres de validation">**TODO:** chiffres de validation (taux de réussite, temps de cycle, nombre d'essais…)</span>

## Contribution

Une architecture ROS 2 modulaire pour robots à pattes, qui combine navigation et manipulation souple, validée en simulation et sur le robot réel.
