---
title: "3D reconstruction and object identification with a stereo camera"
shortTitle: "3D map and lab objects with a ZED 2 camera"
period: "2026"
context: "LabFabEx, UNAL — Master’s, “Visión de Máquina” course"
category: research
order: 21
problem: "Detect, segment, locate and measure the objects in a lab with a ZED 2 stereo camera, and turn 2D detections into a 3D map where each physical object is identified."
approach: "A YOLO11 segmentation model trained on our own images, combined with depth and the camera’s positional tracking: each 2D detection crops the point cloud, which is cleaned and fitted with an oriented 3D box; repeated observations of the same object are then consolidated across all views."
role: "3D reconstruction and overall integration."
tools:
  - "ZED 2 / ZED SDK"
  - "Python"
  - "YOLO11 (Ultralytics)"
  - "ONNX"
result: "Segmentation over 9 classes (mAP50 of 0.94 for boxes and 0.88 for masks). On the reference recording, 2,164 detections were merged into 37 physical objects."
cover:
  src: /projects/zed-3d-reconstruction/yolo-mapa-3d.webp
  alt: "Left, ZED camera image with YOLO detections (window, chair, light bulb); right, 3D point cloud of the lab with boxes for the consolidated objects (tables, chairs)"
media:
  type: image
  src: /projects/zed-3d-reconstruction/deteccion-3d.webp
  alt: "Left, camera image with YOLO detections; right, 3D map of the lab with oriented boxes for the consolidated objects, numbered by class"
gallery:
  - type: image
    src: /projects/zed-3d-reconstruction/mapa-cenital.webp
    alt: "Top view of the lab point cloud with oriented boxes for chairs, tables, a board and a door"
    caption: "Top view of the map and oriented boxes"
  - type: image
    src: /projects/zed-3d-reconstruction/segmentacion-yolo.webp
    alt: "Grid of validation images with YOLO11 segmentation masks and their confidence scores"
    caption: "YOLO11 segmentation on validation images"
links:
  - kind: code
    label: "antorresca/Proyecto_VM_261"
    href: https://github.com/antorresca/Proyecto_VM_261
---

## Context

A three-person project for the Master’s computer vision course. The input is a recording of the lab made with the ZED 2 camera; the goal, a 3D inventory of the objects in it.

## Pipeline

| Stage | Input | Output |
|---|---|---|
| Training | Annotated ZED images | Segmentation model (PyTorch and ONNX) |
| 2D inference | RGB image | Masks, classes and confidence |
| 3D geometry | Mask + depth | Position, dimensions and oriented box |
| Mapping | Point cloud + pose | Fused 3D map |
| Consolidation | Detections from many frames | Inventory of physical objects |

## Design choices

- **Custom 3D map** — the SDK’s mapping module crashed on the available hardware, so the map is built by accumulating each frame’s point cloud, transformed with the tracked pose, then downsampled.
- **Floor as origin** — the floor plane is the origin (z = 0), whatever height the camera started at.
- **Custom 2D → 3D step** — each YOLO box crops the frame’s point cloud; the crop is cleaned (voxels, outliers, RANSAC on the supporting plane, DBSCAN) before an oriented box is fitted.
- **Map cleaning** — filtering of floating points caused by windows and overexposure.
- **Multi-view consolidation** — each frame sees only one side of an object; the 90th percentile of the dimensions across all views comes close to the real size.

## Results

| Metric | Boxes | Masks |
|---|---|---|
| mAP50 | 0.94 | 0.88 |
| Precision | 0.91 | 0.86 |
| Recall | 0.92 | 0.88 |

YOLO11n-seg trained on 275 images (68 for validation) and 9 classes: table, chair, computer, 3D printer, board, light bulb, window, shelf and door. On the reference recording, the 2,164 detections were consolidated into 37 objects: 10 chairs, 18 tables, 3 shelves, 2 computers, 3 boards and 1 door.
