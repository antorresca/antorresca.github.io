---
title: Autonomous Hexapod for Object Collection and Sorting
period: "2025"
context: Latin American Congress on Automation and Robotics (LACAR) — published by Springer
featured: true
order: 1
problem: Autonomously collecting and sorting waste-like objects in a controlled environment with an 18-degree-of-freedom hexapod robot.
approach: Overhead-camera vision to locate the robot and objects in real time, PRM trajectory planning in Python integrated into ROS 2 Humble, locomotion driven by a decision algorithm and walking routines, and a 3D-printed soft gripper.
tools:
  - ROS 2 Humble
  - Python
  - PRM (Probabilistic Roadmap)
  - Computer vision
  - CoppeliaSim
  - Soft robotics
  - Additive manufacturing
result: System validated in simulation and in real-world experiments — object detection, trajectory generation, manipulation and transport to drop-off zones — and published by Springer.
cover:
  src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
  alt: Front view of the hexapod robot with its soft gripper
media:
  type: youtube
  src: jONKMQObHlg
  alt: Demo video of the hexapod presented at the LACAR congress
gallery:
  - type: image
    src: https://github.com/user-attachments/assets/aeed0a47-6ca1-4d43-a6ca-496d6a386036
    alt: Top view of the 18-DoF hexapod robot, with a pink arrow and a yellow dot stuck on the chassis
    caption: Top view of the robot
  - type: image
    src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
    alt: Front view of the hexapod robot, with the three-finger soft gripper mounted at the front
    caption: Front view and soft gripper
  - type: image
    alt: ROS 2 node graph of the system
    caption: ROS 2 node graph (translated version; the current one is in Spanish)
  - type: image
    alt: PRM trajectories generated towards the objects
    caption: navigation results (PRM)
links:
  - kind: paper
    label: Paper (Springer)
    href: https://doi.org/10.1007/978-3-032-18982-0_29
  - kind: code
    label: labsir-un/Hexapodo_v2_0
    href: https://github.com/labsir-un/Hexapodo_v2_0
---

## My role

Developed the ROS 2 software architecture and integrated the object detection algorithms and autonomous navigation routines.

## System architecture

- **Perception** — a high-resolution overhead camera observes the workspace; image processing identifies the robot's position and the location of the objects in real time.
- **Planning** — trajectories are computed with the *Probabilistic Roadmap* (PRM) algorithm, developed in Python and integrated into ROS 2 Humble.
- **Locomotion** — a decision-making algorithm, combined with predefined walking routines, drives the robot towards target points.
- **Manipulation** — a flexible gripper designed following soft-robotics principles, additively manufactured and optimised to adapt to objects of different shapes.

## Validation

The system was validated both in simulation (CoppeliaSim) and in real experiments: detecting objects, generating trajectories, manipulating them and transporting them to the designated drop-off zones.

<span class="todo" data-todo="validation figures">**TODO:** validation figures (success rate, cycle time, number of trials…)</span>

## Contribution

A modular ROS 2 architecture for legged robots that combines navigation and soft manipulation, validated in simulation and on the real robot.
