---
title: Osciladores acoplados de Kuramoto — aplicación de simulación interactiva
period: "2025"
context: "Maestría, curso «Fundamentos de Sistemas No Lineales» — artículo en preparación"
order: 4
problem: Hacer visibles e intuitivos los fenómenos de sincronización que aparecen en una red de osciladores acoplados.
approach: Una aplicación en MATLAB que simula el modelo de Kuramoto (forma básica y generalizada, con retardos), evalúa la estabilidad con una función de Lyapunov y representa cada oscilador como un circuito eléctrico equivalente.
role: "Diseño de la interfaz e integración."
tools:
  - MATLAB
  - App Designer
  - Simulink
  - Modelo de Kuramoto
  - Funciones de Lyapunov
result: Simulaciones de la literatura reproducidas con menos de un 2 % de desviación, y seguimiento cuantitativo de cómo converge el parámetro de orden r(t).
media:
  type: image
  src: /projects/coupled-oscillators/app.webp
  alt: "Interfaz de la aplicación en MATLAB: a la izquierda los parámetros (cantidad de osciladores, factor de acoplamiento, frecuencias, condiciones iniciales, retardos), a la derecha las gráficas de la corriente en el condensador y del parámetro de orden r(t), y abajo el circuito equivalente de los osciladores"
---

## La aplicación

Hecha con MATLAB App Designer y Simulink, permite fijar la cantidad de osciladores, el factor de acoplamiento, las frecuencias naturales, las condiciones iniciales y los retardos, y ver en vivo cómo evoluciona el sistema junto con el parámetro de orden r(t), que mide qué tan sincronizada está la red.

## Validación

Se repitieron en la aplicación simulaciones publicadas en la literatura, tanto para la forma básica como para la generalizada del modelo. La diferencia con los resultados de referencia queda por debajo del 2 %, lo que confirma que la implementación numérica es correcta.

## Análisis de estabilidad

Un módulo dedicado sigue una función candidata de Lyapunov V(t) y su derivada. Así se puede juzgar, con números, si la red converge y en qué condiciones, según el acoplamiento, las frecuencias, el estado inicial o los retardos elegidos.

## Analogía eléctrica

Cada oscilador se representa como un circuito en paralelo — una fuente independiente, una fuente dependiente y un condensador —, lo que da una lectura física del comportamiento colectivo de la red.

## Mejoras posibles

- Añadir ruido aleatorio o acoplamientos heterogéneos para probar la robustez ante perturbaciones.
- Exportar los datos para analizarlos en otras herramientas.
- Llevar la herramienta a Python o a la web para hacerla más accesible.
