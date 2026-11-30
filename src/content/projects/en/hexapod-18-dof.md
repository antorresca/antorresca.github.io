---
title: "18-DoF hexapod robot: simulation and hardware in sync with ROS 2"
shortTitle: "18-DoF hexapod — simulation ↔ robot"
period: "2025"
context: XII Congreso Internacional de Ingeniería Mecánica, Mecatrónica y Automatización (CIMM) — paper under review
featured: true
order: 2
problem: Safely validating the locomotion of an 18-degree-of-freedom hexapod while keeping the simulation and the real robot consistent with each other.
approach: Kinematic and dynamic modelling in MATLAB/Simscape, a digital twin in CoppeliaSim and a modular ROS 2 architecture that drives the simulation and the robot at the same time (Raspberry Pi 4B, Dynamixel XC430 servomotors).
tools:
  - ROS 2
  - MATLAB / Simscape
  - CoppeliaSim
  - Raspberry Pi 4B
  - Dynamixel XC430
  - Mechanical design
result: Stable, coordinated locomotion (forward, backward, turning, standby), with an average delay of about 1 ms between the simulation and the physical robot.
cover:
  src: /projects/hexapod-18-dof/robot-800.webp
  alt: The physical hexapod prototype, with its Raspberry Pi and Dynamixel servomotors
media:
  type: video
  src: /projects/hexapod-18-dof/gait-sync.mp4
  poster: /projects/hexapod-18-dof/gait-sync-poster.webp
  alt: Silent video of the synchronised gait — the CoppeliaSim model (top left) and the physical robot (bottom right) perform the same movements at the same time
sequence:
  caption: The same hexapod, in simulation and then in hardware, driven by the same ROS 2 architecture
  steps:
    - src: /projects/hexapod-18-dof/coppeliasim.webp
      alt: Grey 3D model of the hexapod in the CoppeliaSim simulator
      label: CoppeliaSim model
    - src: /projects/hexapod-18-dof/robot-800.webp
      alt: Physical hexapod prototype standing on a tiled floor
      label: Physical prototype
gallery:
  - type: image
    src: /projects/hexapod-18-dof/ros2-nodes.webp
    alt: "ROS 2 graph of the system: gui_client, cinematica_node, transformation_node, dynamixel_node and sim_ros2_interface nodes, connected by topics, services and actions"
    caption: ROS 2 architecture — nodes, topics, services and actions
    wide: true
links:
  - kind: code
    label: labsir-un/Hexapod_Unal
    href: https://github.com/labsir-un/Hexapod_Unal
---

## My role

Mechanical design, simulation in CoppeliaSim and implementation of gait control in ROS 2.

## System architecture

- **Modelling** — kinematic and dynamic models of the robot in MATLAB/Simscape.
- **Digital twin** — a model of the hexapod in CoppeliaSim, connected to the ROS 2 nodes over the network and running in sync with the prototype.
- **Control** — a modular ROS 2 architecture of distributed nodes (user interface, kinematics, transformation, motor driver, simulation interface) communicating through topics, services and actions.
- **Hardware** — a Raspberry Pi 4B and Dynamixel XC430 servomotors.

## Results

- The prototype performs forward, backward, turning and standby routines.
- The simulation faithfully reproduces the physical robot, with an average delay of about 1 ms, so algorithms and parameters are tuned in simulation first, without risk to the hardware.
- Splitting the system into nodes reduces the computing load on the Raspberry Pi 4B and prevents overheating.
- The tests confirm stable control and the mechanical integrity of the robot in structured environments.

## Limitations and next steps

- **Communication** — slips and latency linked to the nodes' publishing rate; driving 18 motors at high frequency eventually saturates the data bus. Next step: optimise the serial link and move to adaptive control.
- **Mechanics** — the rigid structure limits walking to flat surfaces and makes modifications harder.
- **Gait** — parabolic leg trajectories are limited on irregular or dynamic terrain.
- **Going further** — the open architecture makes it easy to add nodes for autonomous navigation, perception or learning, along with more powerful actuators.

## What came next

The same robot was later upgraded in the [autonomous hexapod for object collection and sorting](/en/projects/hexapod-ros2/) project.
