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
mediaTodo: vidéo de démonstration (cycle complet détection → collecte → dépôt)
gallery:
  - type: image
    alt: Graphe des nœuds ROS 2 du système
    caption: Architecture ROS 2 — graphe des nœuds
  - type: image
    alt: Trajectoires PRM générées vers les objets
    caption: Résultats de navigation (PRM)
  - type: image
    alt: Le robot hexapode avec sa pince souple
    caption: Le robot hexapode et sa pince souple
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
