---
title: Kuramoto coupled oscillators — an interactive simulation app
period: "2025"
context: Course “Fundamentals of Nonlinear Systems” — Universidad Nacional de Colombia
order: 4
problem: Making the synchronisation phenomena that emerge in networks of coupled oscillators visible and intuitive.
approach: A MATLAB application that simulates the Kuramoto model (basic and generalised forms, with time delays), assesses stability with a Lyapunov function and represents each oscillator as an equivalent electrical circuit.
tools:
  - MATLAB
  - App Designer
  - Kuramoto model
  - Lyapunov functions
result: Simulations from the literature reproduced with less than 2% deviation, plus quantitative tracking of how the order parameter r(t) converges.
media:
  type: image
  src: /projects/coupled-oscillators/app.webp
  alt: "Interface of the MATLAB app: parameters on the left (number of oscillators, coupling factor, frequencies, initial conditions, delays), plots of the capacitor current and the order parameter r(t) on the right, and the oscillators' equivalent circuit at the bottom"
demo: coupled-oscillators
links:
  - kind: code
    label: code repository link
---

## The app

Built with MATLAB App Designer, it lets the user set the number of oscillators, the coupling factor, the natural frequencies, the initial conditions and the delays, then watch the system evolve live along with the order parameter r(t), which measures how synchronised the network is.

## Validation

Simulations published in the literature were re-run in the app, for both the basic and the generalised form of the model. The deviation from the reference results stays under 2%, which confirms that the numerical implementation is sound.

## Stability analysis

A dedicated module tracks a Lyapunov candidate function V(t) and its derivative. This makes it possible to judge, with numbers, whether and under which conditions the network converges, depending on the chosen coupling, frequencies, initial state or delays.

## Electrical analogy

Each oscillator is modelled as a parallel circuit — an independent source, a dependent source and a capacitor — which gives a physical reading of the network's collective behaviour.

## Next steps

- Add random noise or heterogeneous coupling to test robustness to perturbations.
- Export the data for analysis in other tools.
- Port the tool to Python or the web to make it more accessible — which is what the interactive demo planned on this page is for.
