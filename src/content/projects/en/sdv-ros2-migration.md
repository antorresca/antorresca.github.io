---
title: "Migrating a mobile robot (SDV) from ROS to ROS 2"
shortTitle: "SDV — autonomous navigation with ROS 2"
period: "2025 – 2026"
context: "LabFabEx, UNAL — Master’s, “Curso Dirigido I: Algoritmos de Navegación y Localización”"
category: research
order: 20
home: true
problem: "LabFabEx’s SDV 1 mobile robot (4 wheels, two differential drives, onboard NUC computer and 360° LiDAR) ran on ROS Melodic: it had to be migrated to ROS 2 Humble and given autonomous navigation again, with current libraries and standards."
approach: "Reverse-engineering of the existing architecture, a new serial communication node for the Tiva board, motor re-characterisation and new kinematics, then a three-level navigation pipeline: global map and AMCL localisation (Nav2), plus an A* planner and Pure Pursuit path tracking developed in the project."
role: "Simulation (Gazebo), planning, localisation and high-level control."
tools:
  - "ROS 2 Humble"
  - "Nav2 (AMCL)"
  - "C++"
  - "Python"
  - "Gazebo"
  - "RViz2"
  - "SICK NAV350 LiDAR"
result: "The robot runs on ROS 2: it localises itself, plans its path and follows it to the goal. After motor re-characterisation, the linear speed error dropped from about 40% to 7% (13% angular)."
cover:
  src: /projects/sdv-ros2-migration/robot.webp
  alt: "LabFabEx’s SDV 1 robot, with four wheels and its black-and-blue LiDAR, on the lab floor"
media:
  type: video
  src: /projects/sdv-ros2-migration/navigation.mp4
  poster: /projects/sdv-ros2-migration/navigation-poster.webp
  alt: "Silent navigation video: RViz2 on the left with the lab map, the estimated pose and the path; the real robot on the right moving towards the goal"
gallery:
  - type: image
    src: /projects/sdv-ros2-migration/pipeline.webp
    alt: "Three-level pipeline: the user sends a goal; at the middle level, global map, localiser, planner, controller and kinematics; at the low level, LiDAR and motors"
    caption: "Three-level navigation pipeline (labels in Spanish)"
    wide: true
  - type: image
    src: /projects/sdv-ros2-migration/rviz.webp
    alt: "RViz2 screenshot: occupancy map of the lab, pose estimated by AMCL (red arrow) and path computed by A*"
    caption: "AMCL localisation and A* path in RViz2"
  - type: image
    src: /projects/sdv-ros2-migration/gazebo.webp
    alt: "3D model of the SDV with its LiDAR in the simulated lab environment in Gazebo"
    caption: "SDV model in Gazebo"
links:
  - kind: code
    label: "antorresca/Curso_Dirigido_I_252"
    href: https://github.com/antorresca/Curso_Dirigido_I_252
---

## Context

SDV 1 is a mobile robot from the LabFabEx lab whose original architecture ran on ROS Melodic. A two-person project: study navigation algorithms for mobile robots, implement them on a differential-drive robot and migrate the SDV to ROS 2 Humble.

## Hardware

- **Computing** — Intel NUC (Core i7, 8 GB RAM) connected to the lab network.
- **Motors** — Maxon DC motors with a 57:1 gearbox, ESCON 50/5 drivers and 1200-pulse-per-revolution encoders.
- **Low-level interface** — a Tiva LaunchPad board that receives commands from the NUC over a serial link and passes them to the drivers.
- **Perception** — a 360° SICK NAV350 LiDAR, connected over Ethernet.

## ROS 2 architecture

- **High level** — the user sets a goal from RViz2.
- **Middle level** — global map (map_server), AMCL localisation (Nav2), A* planner and Pure Pursuit path tracking, with a reactive stop when an obstacle appears within 25 cm.
- **Low level** — inverse kinematics and odometry (sdv_controller), serial communication with the Tiva (sdv_serial) and the LiDAR driver (sick_scan_xd).

## Results

| Speed | Command | Measured | Error |
|---|---|---|---|
| Linear | 0.1 m/s | 0.09 m/s | 7% |
| Angular | 0.5 rad/s | 0.43 rad/s | 13% |

Before the re-characterisation, the original kinematics gave 0.06 m/s for a 0.1 m/s command (about 40% error). On the real robot, lowering the confidence given to odometry improved the match between the pose shown in RViz2 and the actual motion.

## Next steps

- Add an IMU and read the motor encoders to improve odometry.
- Use the LiDAR’s native odometry or Hector Mapping for better localisation.
- Add a stereo camera and task planning.
