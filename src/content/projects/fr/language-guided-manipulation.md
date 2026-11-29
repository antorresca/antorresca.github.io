---
title: "Mémoire de Master : du langage naturel à l'action pour un manipulateur mobile"
period: 2025 – 2026
context: Universidad Nacional de Colombia — M.Sc. en Automatisation Industrielle
status: ongoing
order: 3
problem: Permettre à un robot qui se déplace et saisit des objets de comprendre une consigne formulée librement par une personne, puis d'enchaîner seul les gestes nécessaires pour l'accomplir.
approach: Deux briques reliées par un planificateur de tâches — des modèles de langage Transformer qui dégagent de la phrase l'intention et les repères spatiaux, et des politiques apprises par renforcement profond, guidées par un objectif, qui exécutent l'action en simulation.
tools:
  - Deep RL
  - Apprentissage conditionné par objectif
  - NLP (Transformers)
  - Simulation
mediaTodo: capture ou vidéo de l'environnement simulé
links:
  - kind: code
    label: lien du dépôt de code
---

## Objectif

Construire la chaîne complète qui va de la phrase de l'utilisateur jusqu'au mouvement du robot : une demande exprimée en langage courant est comprise, transformée en une suite d'actions, puis réalisée sans intervention humaine par un manipulateur mobile, dans des scènes simulées susceptibles de changer en cours de route.

## Étapes du travail

1. **Commande par renforcement profond** — mettre en œuvre et comparer au moins deux algorithmes de Deep RL sur des tâches où le robot doit à la fois se déplacer et manipuler.
2. **Compréhension du langage** — évaluer au moins deux modèles Transformer préentraînés capables de reconnaître le type de demande (se rendre quelque part, prendre un objet, le déposer) et de repérer les lieux et objets cités.
3. **Intégration** — réunir ces deux briques dans l'architecture de planification, pour qu'une consigne devienne une séquence d'actions exécutables par le robot.
4. **Évaluation** — mesurer en simulation contrôlée la proportion de tâches menées à bien, la qualité des trajectoires, le nombre de collisions et la capacité à s'adapter lorsque la scène est modifiée.
