---
title: "Reconstruction 3D et identification d’objets par caméra stéréoscopique"
shortTitle: "Carte 3D et objets du laboratoire avec une caméra ZED 2"
period: "2026"
context: "LabFabEx, UNAL — Master, cours « Visión de Máquina »"
category: research
order: 21
problem: "Détecter, segmenter, localiser et mesurer les objets d’un laboratoire avec une caméra stéréo ZED 2, et passer des détections 2D à une carte 3D où chaque objet physique est identifié."
approach: "Un modèle de segmentation YOLO11 entraîné sur nos propres images, combiné à la profondeur et au suivi de position de la caméra : chaque détection 2D découpe le nuage de points, qui est nettoyé puis encadré par une boîte 3D orientée ; les observations répétées d’un même objet sont ensuite consolidées sur toutes les vues."
role: "Reconstruction 3D et intégration générale."
tools:
  - "ZED 2 / ZED SDK"
  - "Python"
  - "YOLO11 (Ultralytics)"
  - "ONNX"
result: "Segmentation sur 9 classes (mAP50 de 0,94 en boîtes et 0,88 en masques). Sur l’enregistrement de référence, 2 164 détections ont été regroupées en 37 objets physiques."
cover:
  src: /projects/zed-3d-reconstruction/yolo-mapa-3d.webp
  alt: "À gauche, image de la caméra ZED avec les détections YOLO (fenêtre, chaise, ampoule) ; à droite, nuage de points 3D du laboratoire avec les boîtes des objets consolidés (tables, chaises)"
media:
  type: image
  src: /projects/zed-3d-reconstruction/deteccion-3d.webp
  alt: "À gauche, image de la caméra avec les détections YOLO ; à droite, carte 3D du laboratoire avec les boîtes orientées des objets consolidés, numérotés par classe"
gallery:
  - type: image
    src: /projects/zed-3d-reconstruction/mapa-cenital.webp
    alt: "Vue de dessus du nuage de points du laboratoire avec les boîtes orientées des chaises, tables, tableau et porte"
    caption: "Vue de dessus de la carte et boîtes orientées"
  - type: image
    src: /projects/zed-3d-reconstruction/segmentacion-yolo.webp
    alt: "Grille d’images de validation avec les masques de segmentation YOLO11 et leurs scores de confiance"
    caption: "Segmentation YOLO11 sur des images de validation"
links:
  - kind: code
    label: "antorresca/Proyecto_VM_261"
    href: https://github.com/antorresca/Proyecto_VM_261
---

## Contexte

Projet du cours de vision artificielle du Master, mené à trois. Le point de départ est un enregistrement du laboratoire fait avec la caméra ZED 2 ; l’objectif, un inventaire en 3D des objets qui s’y trouvent.

## Pipeline

| Étape | Entrée | Sortie |
|---|---|---|
| Entraînement | Images ZED annotées | Modèle de segmentation (PyTorch et ONNX) |
| Inférence 2D | Image RGB | Masques, classes et confiance |
| Géométrie 3D | Masque + profondeur | Position, dimensions et boîte orientée |
| Cartographie | Nuage de points + pose | Carte 3D fusionnée |
| Consolidation | Détections de plusieurs images | Inventaire des objets physiques |

## Choix de conception

- **Carte 3D maison** — le module de cartographie du SDK plantait sur le matériel disponible : la carte est construite en accumulant le nuage de chaque image, transformé avec la pose du suivi de position, puis sous-échantillonné.
- **Sol comme origine** — le plan du sol sert d’origine (z = 0) quelle que soit la hauteur de départ de la caméra.
- **Passage 2D → 3D maison** — chaque boîte YOLO découpe le nuage de l’image ; le découpage est nettoyé (voxels, points aberrants, RANSAC du plan d’appui, DBSCAN) avant d’y ajuster une boîte orientée.
- **Nettoyage de la carte** — filtrage des points flottants dus aux fenêtres et à la surexposition.
- **Consolidation multivue** — chaque image ne voit qu’une face de l’objet ; le 90ᵉ centile des dimensions sur toutes les vues se rapproche de la taille réelle.

## Résultats

| Métrique | Boîtes | Masques |
|---|---|---|
| mAP50 | 0,94 | 0,88 |
| Précision | 0,91 | 0,86 |
| Rappel | 0,92 | 0,88 |

YOLO11n-seg entraîné sur 275 images (68 en validation) et 9 classes : table, chaise, ordinateur, imprimante 3D, tableau, ampoule, fenêtre, étagère et porte. Sur l’enregistrement de référence, les 2 164 détections ont été consolidées en 37 objets : 10 chaises, 18 tables, 3 étagères, 2 ordinateurs, 3 tableaux et 1 porte.
