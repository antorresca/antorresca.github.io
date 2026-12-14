---
title: Autonomous Hexapod for Object Collection and Sorting
shortTitle: "Autonomous hexapod — collect & sort"
period: "2025"
context: "LabSIR, UNAL — LACAR 2025 (Cusco, Peru), published by Springer"
featured: true
order: 1
home: true
problem: "Upgrading hexapod v1 — a protective shell, a 3D-printed TPU–PLA soft gripper and an overhead camera — to collect and sort cans by colour in a controlled environment."
role: "Simulation and ROS 2 Humble software architecture — integration of overhead-camera vision (image processing done by a teammate), PRM trajectory planning (Python), decision-based locomotion."
approach: Overhead-camera vision to locate the robot and objects in real time, PRM trajectory planning in Python integrated into ROS 2 Humble, locomotion driven by a decision algorithm and walking routines, and a 3D-printed soft gripper.
tools:
  - ROS 2 Humble
  - Python
  - PRM (Probabilistic Roadmap)
  - Computer vision
  - CoppeliaSim
  - Soft robotics
  - Additive manufacturing
result: Validated in simulation and on the real robot — the hexapod consistently reached the drop-off zones and sorted cans by colour, with a stable grasp thanks to the soft gripper. Published by Springer (first author).
cover:
  src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
  alt: Front view of the hexapod robot with its soft gripper
  fit: contain
media:
  type: youtube
  src: jONKMQObHlg
  alt: Demo video of the hexapod presented at the LACAR congress
sequence:
  caption: A full cycle on the real robot (frames taken from the demo video)
  steps:
    - src: /projects/hexapod-ros2/step-approach.webp
      alt: The hexapod walks towards a green cylinder in the workspace
      label: Approaching
    - src: /projects/hexapod-ros2/step-pick.webp
      alt: The hexapod soft gripper grasps the green cylinder
      label: Picking
    - src: /projects/hexapod-ros2/step-place.webp
      alt: The hexapod drops the green cylinder in the green drop-off zone
      label: Placing
gallery:
  - type: image
    src: /projects/hexapod-ros2/ros2-nodes.webp
    alt: "ROS 2 graph of the system: control_node, gui_client, vision_node, planner_node, transformation_node, cinematica_node, dynamixel_node, gripper_node and sim_ros2_interface nodes, connected by topics, services and actions, showing where each node runs (PC, CoppeliaSim or robot)"
    caption: ROS 2 architecture — nodes, topics, services and actions, and where each node runs (PC, CoppeliaSim, robot)
    wide: true
  - type: image
    src: https://github.com/user-attachments/assets/aeed0a47-6ca1-4d43-a6ca-496d6a386036
    alt: Top view of the 18-DoF hexapod robot, with a pink arrow and a yellow dot stuck on the chassis
    caption: Top view of the robot
  - type: image
    src: https://github.com/user-attachments/assets/54f73173-ddf9-4020-8434-8e5a4d574110
    alt: Front view of the hexapod robot, with the three-finger soft gripper mounted at the front
    caption: Front view and soft gripper
links:
  - kind: paper
    label: Paper (Springer)
    href: https://doi.org/10.1007/978-3-032-18982-0_29
  - kind: code
    label: labsir-un/Hexapodo_v2_0
    href: https://github.com/labsir-un/Hexapodo_v2_0
---

This project is version 2 of the [18-DoF hexapod robot](/en/projects/hexapod-18-dof/): a protective shell, a 3D-printed soft gripper and an overhead camera turn it into an autonomous collecting and sorting robot.

## My role

Simulation and ROS 2 Humble software architecture — integration of overhead-camera vision (image processing done by a teammate), PRM trajectory planning (Python), decision-based locomotion.

## System architecture

- **Perception** — a high-resolution overhead camera observes the workspace; image processing identifies the robot's position and the location of the objects in real time.
- **Planning** — trajectories are computed with the *Probabilistic Roadmap* (PRM) algorithm, developed in Python and integrated into ROS 2 Humble.
- **Locomotion** — a decision-making algorithm, combined with predefined walking routines, drives the robot towards target points.
- **Manipulation** — a flexible gripper designed following soft-robotics principles: a hybrid TPU–PLA structure, additively manufactured, with silicone inserts.

## Validation and results

The system was validated in simulation (CoppeliaSim) and then in real experiments. The vision system detects the robot's pose and the objects in real time, the PRM planner generates the trajectory, and the decision-making algorithm executes it in small successive steps — turning towards the target, then moving forward — which progressively corrects the robot's orientation and position.

In the trials, the hexapod consistently reached the drop-off zones and sorted the cans by colour, while the soft gripper ensured a stable grasp and release.

## Limitations and next steps

- **Locomotion** — fixed-step routines and external vision limit scalability; leg–ground friction and video transmission latency affected real-time performance. Next step: adaptive step sizes and closed-loop control.
- **Grasping** — effective on cylindrical objects, less suited to irregular shapes.
- **Vision** — limited to a small set of colour classes.
- **Going further** — onboard sensing, adaptive locomotion and more versatile manipulation strategies to increase autonomy in dynamic environments.

## Contribution

A modular ROS 2 architecture for legged robots that combines navigation and soft manipulation, validated in simulation and on the real robot.
