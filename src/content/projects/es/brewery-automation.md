---
title: "Automatización de una cervecería artesanal"
period: "2026"
context: "UNAL — Maestría, curso «Automatización de Procesos Industriales»"
category: automation
academic: true
order: 31
problem: "Ingeniería de automatización, entre tres, de una microcervecería de 400 hL/año con 8 etapas (del agua a la maduración): instrumentación, control y supervisión."
approach: "P&ID según ISA S5.1, 10 lazos PID de temperatura y lógica secuencial en GRAFCET traducida a Ladder, selección del PLC y pantallas HMI/SCADA."
tools:
  - "PLC S7-1200"
  - "Ladder / GRAFCET"
  - "PID"
  - "P&ID (ISA S5.1)"
  - "Simulink"
  - "HMI/SCADA"
result: "95 instrumentos especificados, PLC S7-1200 dimensionado (25 DI, 26 DO, 11 AI, 10 AO); lazo de maceración simulado en Simulink con sobreimpulso menor a 1 °C; inversión estimada de 78.930 USD y 11 a 12 semanas de implementación."
note: "Estudio de ingeniería, sin implementación física."
cover:
  src: /projects/brewery-automation/scada-overview.webp
  alt: "Pantalla HMI/SCADA de vista general de la cervecería: tanques de agua, maceración, cocción y fermentación, batería de seis tanques de maduración, bombas y válvulas con su estado y consignas de temperatura"
---
