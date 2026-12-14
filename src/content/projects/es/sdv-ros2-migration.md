---
title: "Migración de un robot móvil (SDV) de ROS a ROS 2"
shortTitle: "SDV — navegación autónoma con ROS 2"
period: "2025 – 2026"
context: "LabFabEx, UNAL — Maestría, «Curso Dirigido I: Algoritmos de Navegación y Localización»"
category: research
order: 20
home: true
problem: "El robot móvil SDV 1 del LabFabEx (4 ruedas, dos trenes diferenciales, computador embarcado NUC y LiDAR de 360°) funcionaba con ROS Melodic: había que migrarlo a ROS 2 Humble y devolverle la navegación autónoma con las librerías y estándares actuales."
approach: "Ingeniería inversa de la arquitectura existente, un nuevo nodo de comunicación serial con la tarjeta Tiva, nueva caracterización de los motores y nueva cinemática, y luego un pipeline de navegación en tres niveles: mapa global y localización AMCL (Nav2), más un planificador A* y un seguimiento de trayectoria Pure Pursuit desarrollados en el proyecto."
role: "Simulación (Gazebo), planificación, localización y control de alto nivel."
tools:
  - "ROS 2 Humble"
  - "Nav2 (AMCL)"
  - "C++"
  - "Python"
  - "Gazebo"
  - "RViz2"
  - "LiDAR SICK NAV350"
result: "Robot funcionando con ROS 2: se localiza, planifica su camino y lo sigue hasta el objetivo. Tras caracterizar de nuevo los motores, el error de velocidad lineal bajó de cerca del 40 % al 7 % (13 % en angular)."
cover:
  src: /projects/sdv-ros2-migration/robot.webp
  alt: "El robot SDV 1 del LabFabEx, de cuatro ruedas y con su LiDAR negro y azul, en el piso del laboratorio"
media:
  type: video
  src: /projects/sdv-ros2-migration/navigation.mp4
  poster: /projects/sdv-ros2-migration/navigation-poster.webp
  alt: "Video sin sonido de la navegación: a la izquierda RViz2 con el mapa del laboratorio, la pose estimada y el camino; a la derecha el robot real avanzando hacia el objetivo"
gallery:
  - type: image
    src: /projects/sdv-ros2-migration/pipeline.webp
    alt: "Pipeline en tres niveles: el usuario envía un objetivo; en el nivel medio, mapa global, localizador, planificador, controlador y cinemática; en el nivel bajo, LiDAR y motores"
    caption: "Pipeline de navegación en tres niveles"
    wide: true
  - type: image
    src: /projects/sdv-ros2-migration/rviz.webp
    alt: "Captura de RViz2: mapa de ocupación del laboratorio, pose estimada por AMCL (flecha roja) y camino calculado por A*"
    caption: "Localización AMCL y camino A* en RViz2"
  - type: image
    src: /projects/sdv-ros2-migration/gazebo.webp
    alt: "Modelo 3D del SDV con su LiDAR en el entorno simulado del laboratorio en Gazebo"
    caption: "Modelo del SDV en Gazebo"
links:
  - kind: code
    label: "antorresca/Curso_Dirigido_I_252"
    href: https://github.com/antorresca/Curso_Dirigido_I_252
---

## Contexto

El SDV 1 es un robot móvil del laboratorio LabFabEx cuya arquitectura original corría en ROS Melodic. Proyecto en pareja: estudiar algoritmos de navegación para robots móviles, implementarlos en un robot de arquitectura diferencial y migrar el SDV a ROS 2 Humble.

## Hardware

- **Cómputo** — Intel NUC (Core i7, 8 GB de RAM) conectada a la red del laboratorio.
- **Motores** — motores DC Maxon con reductor 57:1, drivers ESCON 50/5 y encoders de 1200 pulsos por vuelta.
- **Interfaz de bajo nivel** — tarjeta Tiva LaunchPad que recibe las consignas de la NUC por serial y las envía a los drivers.
- **Percepción** — LiDAR SICK NAV350 de 360°, conectado por Ethernet.

## Arquitectura ROS 2

- **Nivel alto** — el usuario fija un objetivo desde RViz2.
- **Nivel medio** — mapa global (map_server), localización AMCL (Nav2), planificador A* y seguimiento de trayectoria Pure Pursuit, con parada reactiva cuando aparece un obstáculo a 25 cm.
- **Nivel bajo** — cinemática inversa y odometría (sdv_controller), comunicación serial con la Tiva (sdv_serial) y driver del LiDAR (sick_scan_xd).

## Resultados

| Velocidad | Consigna | Medida | Error |
|---|---|---|---|
| Lineal | 0,1 m/s | 0,09 m/s | 7 % |
| Angular | 0,5 rad/s | 0,43 rad/s | 13 % |

Antes de la nueva caracterización, la cinemática original daba 0,06 m/s para una consigna de 0,1 m/s (cerca del 40 % de error). En el robot real, reducir la confianza en la odometría mejoró la concordancia entre la pose que muestra RViz2 y el movimiento real.

## Mejoras posibles

- Añadir una IMU y leer los encoders de los motores para mejorar la odometría.
- Usar la odometría nativa del LiDAR o Hector Mapping para una mejor localización.
- Integrar una cámara estereoscópica y planificación de tareas.
