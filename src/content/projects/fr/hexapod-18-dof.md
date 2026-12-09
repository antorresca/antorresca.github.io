---
title: "Robot hexapode à 18 DDL : simulation et matériel synchronisés sous ROS 2"
shortTitle: "Hexapode 18 DDL — simulation ↔ robot"
period: "2024 – 2025"
context: "LabSIR, UNAL — CIMM 2025 (Montería, Colombie), article en relecture"
featured: true
order: 2
problem: Valider en toute sécurité la locomotion d'un hexapode à 18 degrés de liberté, en garantissant un comportement cohérent entre la simulation et le robot réel.
approach: "Châssis open source adapté aux servomoteurs Dynamixel XC430, modélisation cinématique et dynamique sous MATLAB/Simscape, jumeau numérique dans CoppeliaSim et architecture ROS 2 modulaire qui pilote en même temps la simulation et le robot (Raspberry Pi 4B)."
role: "Simulation et architecture ROS — modélisation cinématique et dynamique sous MATLAB/Simscape, jumeau numérique CoppeliaSim et commande ROS 2 distribuée sur Raspberry Pi 4B."
tools:
  - ROS 2
  - MATLAB / Simscape
  - CoppeliaSim
  - Raspberry Pi 4B
  - Dynamixel XC430
result: Locomotion stable et coordonnée (avance, recul, virages, attente), avec un retard moyen d'environ 1 ms entre la simulation et le robot physique.
cover:
  src: /projects/hexapod-18-dof/robot-800.webp
  alt: Le prototype physique de l'hexapode, avec sa Raspberry Pi et ses servomoteurs Dynamixel
media:
  type: video
  src: /projects/hexapod-18-dof/gait-sync.mp4
  poster: /projects/hexapod-18-dof/gait-sync-poster.webp
  alt: Vidéo sans son de la marche synchronisée — le modèle CoppeliaSim (en haut à gauche) et le robot physique (en bas à droite) exécutent les mêmes mouvements en même temps
sequence:
  caption: Le même hexapode, en simulation puis en matériel, piloté par la même architecture ROS 2
  steps:
    - src: /projects/hexapod-18-dof/coppeliasim.webp
      alt: Modèle 3D gris de l'hexapode dans le simulateur CoppeliaSim
      label: Modèle CoppeliaSim
    - src: /projects/hexapod-18-dof/robot-800.webp
      alt: Prototype physique de l'hexapode posé sur un sol carrelé
      label: Prototype physique
gallery:
  - type: image
    src: /projects/hexapod-18-dof/ros2-nodes.webp
    alt: "Graphe ROS 2 du système : nœuds gui_client, cinematica_node, transformation_node, dynamixel_node et sim_ros2_interface, reliés par des topics, services et actions"
    caption: Architecture ROS 2 — nœuds, topics, services et actions
    wide: true
links:
  - kind: code
    label: labsir-un/Hexapod_Unal
    href: https://github.com/labsir-un/Hexapod_Unal
---

## Mon rôle

Simulation et architecture ROS — modélisation cinématique et dynamique sous MATLAB/Simscape, jumeau numérique CoppeliaSim et commande ROS 2 distribuée sur Raspberry Pi 4B.

## Architecture du système

- **Modélisation** — modèles cinématique et dynamique du robot sous MATLAB/Simscape.
- **Jumeau numérique** — modèle de l'hexapode dans CoppeliaSim, relié aux nœuds ROS 2 par le réseau et exécuté en synchronisation avec le prototype.
- **Commande** — architecture ROS 2 modulaire à nœuds distribués (interface utilisateur, cinématique, transformation, pilotage des moteurs, interface de simulation), communiquant par topics, services et actions.
- **Matériel** — châssis open source adapté aux servomoteurs Dynamixel XC430, piloté par une Raspberry Pi 4B.

## Résultats

- Le prototype exécute des routines d'avance, de recul, de virage et d'attente.
- La simulation reproduit fidèlement le robot physique, avec un retard moyen d'environ 1 ms : les algorithmes et paramètres sont ajustés d'abord en simulation, sans risque pour le matériel.
- La répartition en nœuds réduit la charge de calcul sur la Raspberry Pi 4B et évite sa surchauffe.
- Les essais confirment la stabilité de la commande et l'intégrité mécanique du robot en environnement structuré.

## Limites et pistes d'amélioration

- **Communication** — glissements et latences liés à la fréquence de publication des nœuds ; piloter 18 moteurs à haute fréquence finit par saturer le bus de données. Piste : optimiser la liaison série et passer à une commande adaptative.
- **Mécanique** — la rigidité de la structure limite la marche aux surfaces planes et complique les modifications.
- **Démarche** — les trajectoires paraboliques des pattes sont limitées sur terrain irrégulier ou dynamique.
- **Suite** — l'architecture ouverte permet d'ajouter des nœuds de navigation autonome, de perception ou d'apprentissage, avec des actionneurs plus puissants.

## Suite

Ce même robot a ensuite été amélioré dans le projet [hexapode autonome pour la collecte et le tri d'objets](/projets/hexapod-ros2/).
