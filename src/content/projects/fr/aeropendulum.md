---
title: "Commande d’un aéropendule (bras pendulaire à hélice), versions 1 et 2"
period: "2023 – 2024"
context: "Cours « Control » et « Técnicas de Control »"
category: automation
academic: true
order: 32
problem: "Version 1 (à trois) : conception et fabrication (découpe laser) d’un balancier actionné par un moteur de drone, modèle non linéaire linéarisé et régulateur PID (méthode IMC) discrétisé sur Arduino pour tenir le bras à 90°. Version 2 (à quatre) : nouvelle caractérisation de la plante (essais de poussée, de frottement et d’échelons) et comparaison de trois commandes : PID, H∞ (sensibilité mixte) et modes glissants avec observateur."
tools:
  - "MATLAB / Simulink"
  - "Arduino"
  - "Découpe laser"
result: "V1 : bras maintenu entre 88° et 92°, robustesse limitée. V2 : bras amené jusqu’à 178° avec robustesse limitée, ou plage de 88° à 110° avec forte robustesse aux perturbations."
cover:
  src: /projects/aeropendulum/montaje.webp
  alt: "Le balancier en acrylique découpé au laser avec son hélice, à côté du driver de moteur et de l’Arduino"
  fit: contain
---
