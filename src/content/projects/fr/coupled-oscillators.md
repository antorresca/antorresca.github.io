---
title: Oscillateurs couplés de Kuramoto — application de simulation interactive
period: "2025"
context: Cours « Fondements des systèmes non linéaires » — Universidad Nacional de Colombia
order: 4
problem: Rendre visibles et intuitifs les phénomènes de synchronisation qui apparaissent dans un réseau d'oscillateurs couplés.
approach: Une application MATLAB qui simule le modèle de Kuramoto (forme de base et forme généralisée, avec retards), évalue la stabilité à l'aide d'une fonction de Lyapunov et représente chaque oscillateur par un circuit électrique équivalent.
tools:
  - MATLAB
  - App Designer
  - Modèle de Kuramoto
  - Fonctions de Lyapunov
result: Simulations de la littérature reproduites avec un écart inférieur à 2 %, et suivi quantitatif de la convergence du paramètre d'ordre r(t).
media:
  type: image
  src: /projects/coupled-oscillators/app.webp
  alt: "Interface de l'application MATLAB : à gauche les paramètres (nombre d'oscillateurs, facteur de couplage, fréquences, conditions initiales, retards), à droite les courbes du courant dans le condensateur et du paramètre d'ordre r(t), et en bas le circuit équivalent des oscillateurs"
demo: coupled-oscillators
links:
  - kind: code
    label: lien du dépôt de code
---

## L'application

Développée avec MATLAB App Designer, elle permet de choisir le nombre d'oscillateurs, le facteur de couplage, les fréquences propres, les conditions initiales et les retards, puis d'observer en direct l'évolution du système et du paramètre d'ordre r(t), qui mesure le degré de synchronisation.

## Validation

Des simulations publiées dans la littérature ont été rejouées dans l'application, pour la forme de base comme pour la forme généralisée du modèle. L'écart avec les résultats de référence reste sous 2 %, ce qui confirme la justesse de l'implémentation numérique.

## Analyse de stabilité

Un module dédié suit une fonction candidate de Lyapunov V(t) et sa dérivée. On peut ainsi juger, chiffres à l'appui, si le réseau converge et dans quelles conditions, selon le couplage, les fréquences, l'état initial ou les retards choisis.

## Analogie électrique

Chaque oscillateur est représenté par un circuit parallèle — une source indépendante, une source commandée et un condensateur — ce qui donne une lecture physique du comportement collectif du réseau.

## Pistes d'amélioration

- Ajouter du bruit aléatoire ou des couplages hétérogènes pour tester la robustesse aux perturbations.
- Exporter les données pour les analyser dans d'autres outils.
- Porter l'outil vers Python ou le web pour le rendre plus accessible — c'est l'objet de la démo interactive prévue sur cette page.
