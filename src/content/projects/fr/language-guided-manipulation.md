---
title: "Mémoire de Master : exécution autonome de tâches par un robot manipulateur mobile à partir d'instructions en langage naturel et d'apprentissage par renforcement profond"
shortTitle: "Mémoire — du langage à l'action"
period: 2025 – 2026
context: Universidad Nacional de Colombia — M.Sc. en Automatisation Industrielle
status: ongoing
order: 3
home: true
problem: Permettre à un robot qui se déplace et saisit des objets de comprendre une consigne formulée librement par une personne, puis d'enchaîner seul les gestes nécessaires pour l'accomplir.
approach: Deux briques reliées par un planificateur de tâches — des modèles de langage Transformer qui dégagent de la phrase l'intention et les repères spatiaux, et des politiques apprises par renforcement profond, guidées par un objectif, qui pilotent en simulation une base Robotino 3 équipée d'un bras VXSA-300.
tools:
  - Python
  - PyBullet
  - Gymnasium
  - Stable-Baselines3
  - Deep RL (DQN, PPO, SAC)
  - Transformers (XLM-RoBERTa, mBERT)
  - Apprentissage conditionné par objectif
cover:
  src: /projects/language-guided-manipulation/scene.webp
  alt: Le robot manipulateur mobile dans la scène simulée, entre deux obstacles et une table
media:
  type: gif
  src: /projects/language-guided-manipulation/mission.gif
  alt: Animation d'une mission simulée — la base se rend jusqu'à la table puis le bras descend en position de saisie
sequence:
  caption: Déroulement d'une tâche dans la scène simulée PyBullet
  steps:
    - src: /projects/language-guided-manipulation/step-home.webp
      alt: Le robot à sa position de départ, bras replié
      label: Départ
    - src: /projects/language-guided-manipulation/step-navigate.webp
      alt: La base mobile franchit le passage entre les deux obstacles
      label: Navigation
    - src: /projects/language-guided-manipulation/step-pick.webp
      alt: Le bras du robot descend vers la table pour saisir
      label: Saisie
gallery:
  - type: image
    src: /projects/language-guided-manipulation/scene-zones.webp
    alt: Vue de dessus de la scène de navigation, découpée en zones de difficulté autour du passage entre deux obstacles et de la table cible
    caption: Scène de navigation et zones de difficulté utilisées pour l'évaluation (libellés en espagnol)
---

## Objectif

Construire la chaîne complète qui va de la phrase de l'utilisateur jusqu'au mouvement du robot : une demande exprimée en langage courant est comprise, transformée en une suite d'actions, puis réalisée sans intervention humaine par un manipulateur mobile, dans des scènes simulées susceptibles de changer en cours de route.

## Étapes du travail

1. **Commande par renforcement profond** — mettre en œuvre et comparer au moins deux algorithmes de Deep RL sur des tâches où le robot doit à la fois se déplacer et manipuler.
2. **Compréhension du langage** — évaluer au moins deux modèles Transformer préentraînés capables de reconnaître le type de demande (se rendre quelque part, prendre un objet, le déposer) et de repérer les lieux et objets cités.
3. **Intégration** — réunir ces deux briques dans l'architecture de planification, pour qu'une consigne devienne une séquence d'actions exécutables par le robot.
4. **Évaluation** — mesurer en simulation contrôlée la proportion de tâches menées à bien, la qualité des trajectoires, le nombre de collisions et la capacité à s'adapter lorsque la scène est modifiée.
