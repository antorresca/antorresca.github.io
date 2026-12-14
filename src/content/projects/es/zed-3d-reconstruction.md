---
title: "Reconstrucción 3D e identificación de objetos con cámara estereoscópica"
shortTitle: "Mapa 3D y objetos del laboratorio con una cámara ZED 2"
period: "2026"
context: "LabFabEx, UNAL — Maestría, curso «Visión de Máquina»"
category: research
order: 21
problem: "Detectar, segmentar, localizar y medir los objetos de un laboratorio con una cámara estéreo ZED 2, y pasar de detecciones 2D a un mapa 3D donde cada objeto físico queda identificado."
approach: "Un modelo de segmentación YOLO11 entrenado con nuestras propias imágenes, combinado con la profundidad y el seguimiento de posición de la cámara: cada detección 2D recorta la nube de puntos, que se limpia y se encierra en una caja 3D orientada; luego las observaciones repetidas de un mismo objeto se consolidan entre todas las vistas."
role: "Reconstrucción 3D e integración general."
tools:
  - "ZED 2 / ZED SDK"
  - "Python"
  - "YOLO11 (Ultralytics)"
  - "ONNX"
result: "Segmentación de 9 clases (mAP50 de 0,94 en cajas y 0,88 en máscaras). En la grabación de referencia, 2.164 detecciones se agruparon en 37 objetos físicos."
cover:
  src: /projects/zed-3d-reconstruction/yolo-mapa-3d.webp
  alt: "A la izquierda, imagen de la cámara ZED con las detecciones de YOLO (ventana, silla, bombillo); a la derecha, nube de puntos 3D del laboratorio con las cajas de los objetos consolidados (mesas, sillas)"
media:
  type: image
  src: /projects/zed-3d-reconstruction/deteccion-3d.webp
  alt: "A la izquierda, imagen de la cámara con las detecciones de YOLO; a la derecha, mapa 3D del laboratorio con las cajas orientadas de los objetos consolidados, numerados por clase"
gallery:
  - type: image
    src: /projects/zed-3d-reconstruction/mapa-cenital.webp
    alt: "Vista cenital de la nube de puntos del laboratorio con las cajas orientadas de sillas, mesas, tablero y puerta"
    caption: "Vista cenital del mapa y cajas orientadas"
  - type: image
    src: /projects/zed-3d-reconstruction/segmentacion-yolo.webp
    alt: "Cuadrícula de imágenes de validación con las máscaras de segmentación de YOLO11 y su confianza"
    caption: "Segmentación YOLO11 en imágenes de validación"
links:
  - kind: code
    label: "antorresca/Proyecto_VM_261"
    href: https://github.com/antorresca/Proyecto_VM_261
---

## Contexto

Proyecto del curso de visión de máquina de la Maestría, hecho entre tres. El punto de partida es una grabación del laboratorio con la cámara ZED 2; el objetivo, un inventario en 3D de los objetos que hay en él.

## Pipeline

| Etapa | Entrada | Salida |
|---|---|---|
| Entrenamiento | Imágenes ZED anotadas | Modelo de segmentación (PyTorch y ONNX) |
| Inferencia 2D | Imagen RGB | Máscaras, clases y confianza |
| Geometría 3D | Máscara + profundidad | Posición, dimensiones y caja orientada |
| Mapeo | Nube de puntos + pose | Mapa 3D fusionado |
| Consolidación | Detecciones de varios frames | Inventario de objetos físicos |

## Decisiones de diseño

- **Mapa 3D propio** — el módulo de mapeo del SDK fallaba en el hardware disponible, así que el mapa se construye acumulando la nube de cada frame, transformada con la pose del seguimiento de posición, y luego se submuestrea.
- **Piso como origen** — el plano del piso es el origen (z = 0), sin importar a qué altura arrancó la cámara.
- **Paso 2D → 3D propio** — cada caja de YOLO recorta la nube del frame; el recorte se limpia (vóxeles, atípicos, RANSAC del plano de apoyo, DBSCAN) antes de ajustarle una caja orientada.
- **Limpieza del mapa** — filtrado de los puntos flotantes causados por las ventanas y la sobreexposición.
- **Consolidación multivista** — cada frame ve solo una cara del objeto; el percentil 90 de las dimensiones sobre todas las vistas se acerca al tamaño real.

## Resultados

| Métrica | Cajas | Máscaras |
|---|---|---|
| mAP50 | 0,94 | 0,88 |
| Precisión | 0,91 | 0,86 |
| Recall | 0,92 | 0,88 |

YOLO11n-seg entrenado con 275 imágenes (68 de validación) y 9 clases: mesa, silla, computador, impresora 3D, tablero, bombillo, ventana, estante y puerta. En la grabación de referencia, las 2.164 detecciones se consolidaron en 37 objetos: 10 sillas, 18 mesas, 3 estantes, 2 computadores, 3 tableros y 1 puerta.
