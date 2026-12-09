---
title: "Master's thesis: autonomous task execution on a mobile manipulator robot from natural-language instructions and deep reinforcement learning"
shortTitle: "Thesis — from language to action"
period: 2025 – 2026
context: Universidad Nacional de Colombia — M.Sc. in Industrial Automation
status: ongoing
order: 3
home: true
problem: Enabling a robot that both moves around and grasps objects to understand a request phrased freely by a person, and then carry out on its own the sequence of motions needed to fulfil it.
approach: Two building blocks joined by a task planner — Transformer language models that pull the intent and spatial cues out of the sentence, and goal-conditioned policies learned with deep reinforcement learning that drive, in simulation, a Robotino 3 base fitted with a VXSA-300 arm.
tools:
  - Python
  - PyBullet
  - Gymnasium
  - Stable-Baselines3
  - Deep RL (DQN, PPO, SAC)
  - Transformers (XLM-RoBERTa, mBERT)
  - Goal-conditioned learning
cover:
  src: /projects/language-guided-manipulation/scene.webp
  alt: The mobile manipulator robot in the simulated scene, between two obstacles and a table
media:
  type: gif
  src: /projects/language-guided-manipulation/mission.gif
  alt: Animation of a simulated mission — the base drives to the table, then the arm lowers into grasping position
sequence:
  caption: How a task unfolds in the PyBullet simulated scene
  steps:
    - src: /projects/language-guided-manipulation/step-home.webp
      alt: The robot at its starting position, arm folded
      label: Start
    - src: /projects/language-guided-manipulation/step-navigate.webp
      alt: The mobile base passes through the gap between the two obstacles
      label: Navigation
    - src: /projects/language-guided-manipulation/step-pick.webp
      alt: The robot arm lowers towards the table to grasp
      label: Grasping
gallery:
  - type: image
    src: /projects/language-guided-manipulation/scene-zones.webp
    alt: Top view of the navigation scene, split into difficulty zones around the gap between two obstacles and the target table
    caption: Navigation scene and difficulty zones used for evaluation (labels in Spanish)
---

## Aim

Build the whole pipeline that goes from the user's sentence to the robot's motion: a request in everyday language is understood, turned into a series of actions and then carried out without human help by a mobile manipulator, in simulated scenes that may change along the way.

## Work packages

1. **Deep-RL control** — implement and compare at least two deep reinforcement learning algorithms on tasks where the robot has to both move and manipulate.
2. **Language understanding** — assess at least two pre-trained Transformer models able to recognise the kind of request (go somewhere, pick something up, put it down) and to spot the places and objects it mentions.
3. **Integration** — bring both blocks together in the planning architecture, so that a request becomes a sequence of actions the robot can execute.
4. **Evaluation** — measure, in controlled simulation, the share of tasks completed, trajectory quality, the number of collisions and how well the system copes when the scene is changed.
