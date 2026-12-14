---
title: Hexapode autonome pour la collecte et le tri d'objets
shortTitle: "Hexapode autonome — collecte et tri"
period: "2025"
context: "LabSIR, UNAL — LACAR 2025 (Cusco, Pérou), publié chez Springer"
featured: true
order: 1
home: true
problem: "Améliorer l’hexapode v1 — carter de protection, pince souple TPU–PLA imprimée en 3D et caméra zénithale — pour collecter et trier des canettes par couleur dans un environnement contrôlé."
role: "Simulation et architecture logicielle ROS 2 Humble — intégration de la vision par caméra zénithale (traitement d’image réalisé par un coéquipier), planification de trajectoire PRM (Python), locomotion par algorithme de décision."
approach: Vision par caméra zénithale pour localiser le robot et les objets en temps réel, planification de trajectoire PRM en Python intégrée à ROS 2 Humble, locomotion par algorithme de décision et routines de marche, et pince souple fabriquée en impression 3D.
tools:
  - ROS 2 Humble
  - Python
  - PRM (Probabilistic Roadmap)
  - Vision par ordinateur
  - CoppeliaSim
  - Robotique souple
  - Fabrication additive
result: Validé en simulation et sur le robot réel — l'hexapode atteint de façon répétée les zones de dépôt et trie des canettes par couleur, avec une prise stable grâce à la pince souple. Publié chez Springer (premier auteur).
cover:
  src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
  alt: Vue de face du robot hexapode avec sa pince souple
  fit: contain
media:
  type: youtube
  src: jONKMQObHlg
  alt: Vidéo de démonstration de l'hexapode présentée au congrès LACAR
sequence:
  caption: Un cycle complet sur le robot réel (images extraites de la vidéo de démonstration)
  steps:
    - src: /projects/hexapod-ros2/step-approach.webp
      alt: L’hexapode avance vers un cylindre vert posé sur la zone de travail
      label: Approche
    - src: /projects/hexapod-ros2/step-pick.webp
      alt: La pince souple de l’hexapode saisit le cylindre vert
      label: Saisie
    - src: /projects/hexapod-ros2/step-place.webp
      alt: L’hexapode dépose le cylindre vert dans la zone de dépôt verte
      label: Dépôt
gallery:
  - type: image
    src: /projects/hexapod-ros2/ros2-nodes.webp
    alt: "Graphe ROS 2 du système : nœuds control_node, gui_client, vision_node, planner_node, transformation_node, cinematica_node, dynamixel_node, gripper_node et sim_ros2_interface, reliés par des topics, services et actions, avec le lieu d’exécution de chaque nœud (PC, CoppeliaSim ou robot)"
    caption: Architecture ROS 2 — nœuds, topics, services et actions, et lieu d’exécution de chaque nœud (PC, CoppeliaSim, robot)
    wide: true
  - type: image
    src: https://github.com/user-attachments/assets/aeed0a47-6ca1-4d43-a6ca-496d6a386036
    alt: Vue de dessus du robot hexapode à 18 degrés de liberté, avec une flèche rose et un disque jaune collés sur le châssis
    caption: Vue de dessus du robot
  - type: image
    src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
    alt: Vue de face du robot hexapode, avec la pince souple à trois doigts montée à l'avant
    caption: Vue de face et pince souple
links:
  - kind: paper
    label: Article (Springer)
    href: https://doi.org/10.1007/978-3-032-18982-0_29
  - kind: code
    label: labsir-un/Hexapodo_v2_0
    href: https://github.com/labsir-un/Hexapodo_v2_0
---

Ce projet est la version 2 du [robot hexapode à 18 DDL](/projets/hexapod-18-dof/) : un carter de protection, une pince souple imprimée en 3D et une caméra zénithale en font un robot autonome de collecte et de tri.

## Mon rôle

Simulation et architecture logicielle ROS 2 Humble — intégration de la vision par caméra zénithale (traitement d’image réalisé par un coéquipier), planification de trajectoire PRM (Python), locomotion par algorithme de décision.

## Architecture du système

- **Perception** — une caméra zénithale haute résolution observe l'espace de travail ; le traitement d'image identifie en temps réel la position du robot et celle des objets.
- **Planification** — les trajectoires sont calculées avec l'algorithme *Probabilistic Roadmap* (PRM), développé en Python et intégré à ROS 2 Humble.
- **Locomotion** — un algorithme de décision, combiné à des routines de marche prédéfinies, conduit le robot vers les points cibles.
- **Manipulation** — une pince flexible conçue selon les principes de la robotique souple : structure hybride TPU–PLA réalisée en fabrication additive, avec des inserts en silicone.

## Validation et résultats

Le système a été validé en simulation (CoppeliaSim) puis lors d'expériences réelles. La vision détecte en temps réel la pose du robot et les objets, le planificateur PRM génère la trajectoire, et l'algorithme de décision l'exécute par petits pas successifs — rotation vers la cible, puis avancée — ce qui corrige progressivement l'orientation et la position du robot.

Lors des essais, l'hexapode a atteint de façon répétée les zones de dépôt et trié les canettes par couleur ; la pince souple a assuré une prise et un relâchement stables.

## Limites et pistes d'amélioration

- **Locomotion** — les routines à pas fixes et la vision externe limitent le passage à l'échelle ; le frottement patte–sol et la latence de transmission vidéo ont pesé sur le temps réel. Piste : pas adaptatifs et commande en boucle fermée.
- **Préhension** — efficace sur les objets cylindriques, moins adaptée aux géométries irrégulières.
- **Vision** — limitée à un petit nombre de classes de couleur.
- **Suite** — capteurs embarqués, locomotion adaptative et stratégies de manipulation plus polyvalentes pour gagner en autonomie en environnement dynamique.

## Contribution

Une architecture ROS 2 modulaire pour robots à pattes, qui combine navigation et manipulation souple, validée en simulation et sur le robot réel.
