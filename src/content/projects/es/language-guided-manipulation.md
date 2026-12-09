---
title: "Tesis de maestría: Ejecución Autónoma de Tareas en un Robot Móvil Manipulador mediante Instrucciones en Lenguaje Natural y Aprendizaje por Refuerzo Profundo"
shortTitle: "Tesis — del lenguaje a la acción"
period: 2025 – 2026
context: Universidad Nacional de Colombia — Maestría en Automatización Industrial
status: ongoing
order: 3
home: true
problem: Que un robot que se desplaza y agarra cosas entienda un pedido dicho con palabras cotidianas y lo cumpla por su cuenta, encadenando los movimientos que hagan falta.
approach: Dos piezas unidas por un planificador — modelos de lenguaje tipo Transformer que sacan de la frase qué se pide y dónde, y políticas entrenadas con refuerzo profundo, guiadas por un objetivo, que mueven en simulación una base Robotino 3 con un brazo VXSA-300.
tools:
  - Python
  - PyBullet
  - Gymnasium
  - Stable-Baselines3
  - Deep RL (DQN, PPO, SAC)
  - Transformers (XLM-RoBERTa, mBERT)
  - Aprendizaje guiado por objetivos
cover:
  src: /projects/language-guided-manipulation/scene.webp
  alt: El robot en la escena simulada, entre dos obstáculos y una mesa
media:
  type: gif
  src: /projects/language-guided-manipulation/mission.gif
  alt: Animación de una misión simulada — la base va hasta la mesa y luego el brazo baja a la posición de agarre
sequence:
  caption: Cómo se desarrolla una tarea en la escena simulada en PyBullet
  steps:
    - src: /projects/language-guided-manipulation/step-home.webp
      alt: El robot en su posición inicial, con el brazo recogido
      label: Inicio
    - src: /projects/language-guided-manipulation/step-navigate.webp
      alt: La base pasa por el hueco entre los dos obstáculos
      label: Navegación
    - src: /projects/language-guided-manipulation/step-pick.webp
      alt: El brazo del robot baja hacia la mesa para agarrar
      label: Agarre
gallery:
  - type: image
    src: /projects/language-guided-manipulation/scene-zones.webp
    alt: Vista superior de la escena, dividida en zonas de dificultad alrededor del paso entre dos obstáculos y de la mesa
    caption: Escena de navegación y zonas de dificultad usadas en la evaluación
---

## Propósito

Armar la cadena completa que va de lo que dice el usuario a lo que hace el robot: el pedido, escrito en lenguaje corriente, se entiende, se traduce en una lista de pasos y el robot la cumple solo, en escenas de simulación que pueden cambiar sobre la marcha.

## Etapas del trabajo

1. **Control con refuerzo profundo** — poner a prueba y comparar dos o más algoritmos de Deep RL en tareas donde el robot debe desplazarse y manipular a la vez.
2. **Comprensión del lenguaje** — comparar dos o más modelos Transformer ya entrenados que reconozcan qué clase de pedido es (ir a un sitio, coger algo, soltarlo) y detecten los lugares y objetos que se nombran.
3. **Integración** — juntar ambas piezas en el planificador para que cada pedido se vuelva una secuencia de pasos que el robot pueda ejecutar.
4. **Evaluación** — medir en simulación controlada cuántas tareas se completan, qué tan buenas son las trayectorias, cuántos choques hay y cómo responde el sistema cuando se modifica la escena.
