---
title: "Robot hexápodo de 18 GDL: simulación y hardware sincronizados con ROS 2"
shortTitle: "Hexápodo 18 GDL — simulación ↔ robot"
period: "2024 – 2025"
context: "LabSIR, UNAL — CIMM 2025 (Montería, Colombia), artículo en revisión"
featured: true
order: 2
problem: Validar sin riesgos la locomoción de un hexápodo de 18 grados de libertad, asegurando que la simulación y el robot real se comporten igual.
approach: "Chasis open source adaptado a servomotores Dynamixel XC430, modelos cinemático y dinámico en MATLAB/Simscape, un gemelo digital en CoppeliaSim y una arquitectura ROS 2 modular que maneja a la vez la simulación y el robot (Raspberry Pi 4B)."
role: "Simulación y arquitectura ROS — modelado cinemático y dinámico en MATLAB/Simscape, gemelo digital en CoppeliaSim y control ROS 2 distribuido en una Raspberry Pi 4B."
tools:
  - ROS 2
  - MATLAB / Simscape
  - CoppeliaSim
  - Raspberry Pi 4B
  - Dynamixel XC430
result: Locomoción estable y coordinada (avance, retroceso, giros y espera), con un retardo medio de cerca de 1 ms entre la simulación y el robot físico.
cover:
  src: /projects/hexapod-18-dof/robot-800.webp
  alt: El prototipo físico del hexápodo, con su Raspberry Pi y sus servomotores Dynamixel
media:
  type: video
  src: /projects/hexapod-18-dof/gait-sync.mp4
  poster: /projects/hexapod-18-dof/gait-sync-poster.webp
  alt: Video sin sonido de la marcha sincronizada — el modelo de CoppeliaSim (arriba a la izquierda) y el robot físico (abajo a la derecha) hacen los mismos movimientos al mismo tiempo
sequence:
  caption: El mismo hexápodo, en simulación y luego en hardware, controlado por la misma arquitectura ROS 2
  steps:
    - src: /projects/hexapod-18-dof/coppeliasim.webp
      alt: Modelo 3D gris del hexápodo en el simulador CoppeliaSim
      label: Modelo en CoppeliaSim
    - src: /projects/hexapod-18-dof/robot-800.webp
      alt: Prototipo físico del hexápodo sobre un piso de baldosas
      label: Prototipo físico
gallery:
  - type: image
    src: /projects/hexapod-18-dof/ros2-nodes.webp
    alt: "Grafo ROS 2 del sistema: nodos gui_client, cinematica_node, transformation_node, dynamixel_node y sim_ros2_interface, conectados por tópicos, servicios y acciones"
    caption: Arquitectura ROS 2 — nodos, tópicos, servicios y acciones
    wide: true
links:
  - kind: code
    label: labsir-un/Hexapod_Unal
    href: https://github.com/labsir-un/Hexapod_Unal
---

## Mi rol

Simulación y arquitectura ROS — modelado cinemático y dinámico en MATLAB/Simscape, gemelo digital en CoppeliaSim y control ROS 2 distribuido en una Raspberry Pi 4B.

## Arquitectura del sistema

- **Modelado** — modelos cinemático y dinámico del robot en MATLAB/Simscape.
- **Gemelo digital** — un modelo del hexápodo en CoppeliaSim, conectado a los nodos ROS 2 por red y funcionando en sincronía con el prototipo.
- **Control** — arquitectura ROS 2 modular de nodos distribuidos (interfaz de usuario, cinemática, transformación, manejo de motores, interfaz de simulación) que se comunican por tópicos, servicios y acciones.
- **Hardware** — chasis open source adaptado a servomotores Dynamixel XC430, controlado por una Raspberry Pi 4B.

## Resultados

- El prototipo ejecuta rutinas de avance, retroceso, giro y espera.
- La simulación reproduce fielmente al robot físico, con un retardo medio de cerca de 1 ms: los algoritmos y parámetros se ajustan primero en simulación, sin riesgo para el hardware.
- Repartir el sistema en nodos reduce la carga de cómputo de la Raspberry Pi 4B y evita que se sobrecaliente.
- Las pruebas confirman la estabilidad del control y la integridad mecánica del robot en entornos estructurados.

## Limitaciones y siguientes pasos

- **Comunicación** — deslizamientos y latencias ligados a la frecuencia de publicación de los nodos; manejar 18 motores a alta frecuencia termina saturando el bus de datos. Siguiente paso: optimizar el enlace serial y pasar a control adaptativo.
- **Mecánica** — la rigidez de la estructura limita la marcha a superficies planas y dificulta las modificaciones.
- **Marcha** — las trayectorias parabólicas de las patas se quedan cortas en terreno irregular o dinámico.
- **A futuro** — la arquitectura abierta permite sumar nodos de navegación autónoma, percepción o aprendizaje, junto con actuadores más potentes.

## Lo que siguió

Este mismo robot se mejoró después en el proyecto [hexápodo autónomo para recoger y clasificar objetos](/es/proyectos/hexapod-ros2/).
