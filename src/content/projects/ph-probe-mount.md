---
title: Adjustable pH probe mount
summary: A printed mount that holds a pH probe at a set depth in the water and locks with a knob, checked for fit in code before the first print.
year: '2026'
role: Mechanical design, fit checks and print
status: Designed and print-ready
group: boards
kind: Printed part
disciplines: [mechanical]
order: 12
cover: ../../assets/projects/ph-mount-assembled.jpg
coverAlt: Render of the pH probe mount holding a probe in water
coverFit: contain
tools: [build123d, Python, Bambu Lab A1 mini, PETG]
facts:
  - { label: Depth range, value: '12–66 mm' }
  - { label: Probe fit, value: '0.2–0.3 mm clearance' }
  - { label: Checked at, value: 'Minimum, middle and maximum depth' }
  - { label: Print, value: 'One plate on a Bambu A1 mini, PETG' }
gallery:
  - src: ../../assets/projects/ph-mount-exploded.jpg
    alt: Exploded render of the pH probe mount's carriage, knob and rim bracket
    caption: Carriage, knob and rim bracket, exploded
  - src: ../../assets/projects/ph-mount-section.jpg
    alt: Section view showing how the probe seats in the carriage
    caption: Section through the probe seat
story: true
draft: true
---

## The spark

### The pond monitor's probe needed somewhere to stand.

The pH probe for the [Biogreen pond monitor](../biogreen-pond-monitor/) has to sit at a set depth in the water, and stay there.

## The turn

### I modelled it in code, not by hand.

I wrote the parts with build123d, so every dimension and clearance is a number I can change, not something I redraw. Then I wrote checks: the probe's fit (0.2–0.3 mm around the head and body), collisions at the shallowest, middle and deepest settings, and a simulated insertion to make sure the probe lifts clear of the carriage on its way into its seat. All before the first print.

## How it works

### Clamp, slide, lock.

A rim bracket clamps to the edge of the tank or pond. A carriage slides up and down the bracket to set the depth, a printed scale shows how deep, and a knob locks it in place.

## Where it is now

### Print-ready.

All the parts fit on a single Bambu A1 mini plate in PETG, which copes with water and sun better than PLA.
