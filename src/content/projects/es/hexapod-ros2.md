---
title: Hexápodo autónomo para recoger y clasificar objetos
shortTitle: "Hexápodo autónomo — recoger y clasificar"
period: "2025"
context: "LabSIR, UNAL — LACAR 2025 (Cusco, Perú), publicado por Springer"
featured: true
order: 1
home: true
problem: "Mejorar el hexápodo v1 — carcasa de protección, pinza blanda TPU–PLA impresa en 3D y cámara cenital — para recoger y clasificar latas por color en un entorno controlado."
role: "Simulación y arquitectura de software en ROS 2 Humble — integración de la visión con cámara cenital (procesamiento de imagen hecho por un compañero), planificación de trayectorias PRM (Python), locomoción con algoritmo de decisión."
approach: Visión con una cámara cenital para ubicar al robot y los objetos en tiempo real, planificación de trayectorias PRM en Python integrada en ROS 2 Humble, locomoción guiada por un algoritmo de decisión y rutinas de marcha, y una pinza blanda impresa en 3D.
tools:
  - ROS 2 Humble
  - Python
  - PRM (Probabilistic Roadmap)
  - Visión por computador
  - CoppeliaSim
  - Robótica blanda
  - Manufactura aditiva
result: Validado en simulación y en el robot real — el hexápodo llegó una y otra vez a las zonas de depósito y clasificó las latas por color, con un agarre estable gracias a la pinza blanda. Publicado por Springer (primer autor).
cover:
  src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
  alt: Vista frontal del robot hexápodo con su pinza blanda
  fit: contain
media:
  type: youtube
  src: jONKMQObHlg
  alt: Video de demostración del hexápodo presentado en el congreso LACAR
sequence:
  caption: Un ciclo completo en el robot real (fotogramas tomados del video de demostración)
  steps:
    - src: /projects/hexapod-ros2/step-approach.webp
      alt: El hexápodo camina hacia un cilindro verde en el área de trabajo
      label: Aproximación
    - src: /projects/hexapod-ros2/step-pick.webp
      alt: La pinza blanda del hexápodo agarra el cilindro verde
      label: Agarre
    - src: /projects/hexapod-ros2/step-place.webp
      alt: El hexápodo deja el cilindro verde en la zona de depósito verde
      label: Depósito
gallery:
  - type: image
    src: /projects/hexapod-ros2/ros2-nodes.webp
    alt: "Grafo ROS 2 del sistema: nodos control_node, gui_client, vision_node, planner_node, transformation_node, cinematica_node, dynamixel_node, gripper_node y sim_ros2_interface, conectados por tópicos, servicios y acciones, con el lugar donde se ejecuta cada nodo (PC, CoppeliaSim o robot)"
    caption: Arquitectura ROS 2 — nodos, tópicos, servicios y acciones, y dónde se ejecuta cada nodo (PC, CoppeliaSim, robot)
    wide: true
  - type: image
    src: https://github.com/user-attachments/assets/aeed0a47-6ca1-4d43-a6ca-496d6a386036
    alt: Vista superior del robot hexápodo de 18 grados de libertad, con una flecha rosada y un punto amarillo pegados en el chasis
    caption: Vista superior del robot
  - type: image
    src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
    alt: Vista frontal del robot hexápodo, con la pinza blanda de tres dedos montada adelante
    caption: Vista frontal y pinza blanda
links:
  - kind: paper
    label: Artículo (Springer)
    href: https://doi.org/10.1007/978-3-032-18982-0_29
  - kind: code
    label: labsir-un/Hexapodo_v2_0
    href: https://github.com/labsir-un/Hexapodo_v2_0
---

Este proyecto es la versión 2 del [robot hexápodo de 18 GDL](/es/proyectos/hexapod-18-dof/): una carcasa de protección, una pinza blanda impresa en 3D y una cámara cenital lo convierten en un robot autónomo de recolección y clasificación.

## Mi rol

Simulación y arquitectura de software en ROS 2 Humble — integración de la visión con cámara cenital (procesamiento de imagen hecho por un compañero), planificación de trayectorias PRM (Python), locomoción con algoritmo de decisión.

## Arquitectura del sistema

- **Percepción** — una cámara cenital de alta resolución observa el área de trabajo; el procesamiento de imagen identifica en tiempo real la posición del robot y la de los objetos.
- **Planificación** — las trayectorias se calculan con el algoritmo *Probabilistic Roadmap* (PRM), escrito en Python e integrado en ROS 2 Humble.
- **Locomoción** — un algoritmo de decisión, combinado con rutinas de marcha predefinidas, lleva al robot hasta los puntos objetivo.
- **Manipulación** — una pinza flexible diseñada con principios de robótica blanda: estructura híbrida TPU–PLA hecha por manufactura aditiva, con insertos de silicona.

## Validación y resultados

El sistema se probó primero en simulación (CoppeliaSim) y luego en experimentos reales. La visión detecta en tiempo real la pose del robot y los objetos, el planificador PRM genera la trayectoria y el algoritmo de decisión la ejecuta en pequeños pasos sucesivos — girar hacia el objetivo y luego avanzar —, lo que corrige poco a poco la orientación y la posición del robot.

En las pruebas, el hexápodo llegó una y otra vez a las zonas de depósito y clasificó las latas por color, mientras la pinza blanda aseguraba un agarre y una liberación estables.

## Limitaciones y siguientes pasos

- **Locomoción** — las rutinas de paso fijo y la visión externa limitan la escalabilidad; la fricción pata–suelo y la latencia del video afectaron el desempeño en tiempo real. Siguiente paso: pasos adaptativos y control en lazo cerrado.
- **Agarre** — eficaz con objetos cilíndricos, menos adecuado para formas irregulares.
- **Visión** — limitada a pocas clases de color.
- **A futuro** — sensores a bordo, locomoción adaptativa y estrategias de manipulación más versátiles para ganar autonomía en entornos dinámicos.

## Aporte

Una arquitectura ROS 2 modular para robots con patas que combina navegación y manipulación blanda, validada en simulación y en el robot real.
