---
title: "Master's thesis: from natural language to action for a mobile manipulator"
period: 2025 – 2026
context: Universidad Nacional de Colombia — M.Sc. in Industrial Automation
status: ongoing
order: 3
problem: Enabling a robot that both moves around and grasps objects to understand a request phrased freely by a person, and then carry out on its own the sequence of motions needed to fulfil it.
approach: Two building blocks joined by a task planner — Transformer language models that pull the intent and spatial cues out of the sentence, and goal-conditioned policies learned with deep reinforcement learning that perform the action in simulation.
tools:
  - Deep RL
  - Goal-conditioned learning
  - NLP (Transformers)
  - Simulation
mediaTodo: screenshot or video of the simulated environment
links:
  - kind: code
    label: code repository link
---

## Aim

Build the whole pipeline that goes from the user's sentence to the robot's motion: a request in everyday language is understood, turned into a series of actions and then carried out without human help by a mobile manipulator, in simulated scenes that may change along the way.

## Work packages

1. **Deep-RL control** — implement and compare at least two deep reinforcement learning algorithms on tasks where the robot has to both move and manipulate.
2. **Language understanding** — assess at least two pre-trained Transformer models able to recognise the kind of request (go somewhere, pick something up, put it down) and to spot the places and objects it mentions.
3. **Integration** — bring both blocks together in the planning architecture, so that a request becomes a sequence of actions the robot can execute.
4. **Evaluation** — measure, in controlled simulation, the share of tasks completed, trajectory quality, the number of collisions and how well the system copes when the scene is changed.
