---
title: "Automatisation d’une brasserie artisanale"
period: "2026"
context: "UNAL — Master, cours « Automatización de Procesos Industriales »"
category: automation
academic: true
order: 31
problem: "Ingénierie d’automatisation, à trois, d’une microbrasserie de 400 hL/an en 8 étapes (de l’eau à la maturation) : instrumentation, contrôle-commande et supervision."
approach: "P&ID selon ISA S5.1, 10 boucles PID de température et logique séquentielle en GRAFCET traduite en Ladder, choix de l’automate et écrans HMI/SCADA."
role: "Bases de conception et volume par lot, architecture PLC centralisée, liste des boucles et des E/S, sélection des instruments et des vannes vapeur, choix de l’automate, diagrammes de boucle, participation partielle à la logique GRAFCET/Ladder, et modélisation, linéarisation et réglage PI (SIMC) de la boucle de brassage TIC-201 sous Simulink."
tools:
  - "Automate S7-1200"
  - "Ladder / GRAFCET"
  - "PID"
  - "P&ID (ISA S5.1)"
  - "Simulink"
  - "HMI/SCADA"
result: "95 instruments spécifiés, automate S7-1200 dimensionné (25 DI, 26 DO, 11 AI, 10 AO) ; boucle de brassage simulée sous Simulink avec un dépassement inférieur à 1 °C ; investissement estimé à 78 930 USD pour 11 à 12 semaines de mise en œuvre."
note: "Étude d’ingénierie, sans mise en œuvre physique."
cover:
  src: /projects/brewery-automation/scada-overview.webp
  alt: "Écran HMI/SCADA de vue d’ensemble de la brasserie : cuves d’eau, de brassage, d’ébullition et de fermentation, batterie de six cuves de maturation, pompes et vannes avec leur état et consignes de température"
---
