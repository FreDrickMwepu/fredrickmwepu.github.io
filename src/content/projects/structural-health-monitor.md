---
title: Embedded structural health monitor
summary: A low-cost system that watches a structure's vibration, strain and surroundings to catch early signs of damage, designed for Zambian conditions.
year: '2026'
role: Group member, system design, embedded hardware and CAD
team: Computer Engineering group project, The Copperbelt University
status: University group project
partners: [cbu]
group: boards
kind: Coursework
loop: loops/structural-health-monitor.mp4
disciplines: [electronics, software]
order: 9
cover: ../../assets/projects/cad/rc-frame.webp
coverAlt: Render of the RC frame on a wooden base, with four columns, a deck and the monitor's enclosure
coverFit: contain
tools: [ESP32, Sensors, Embedded C++, IoT, Fusion 360]
facts:
  - { label: Watches, value: 'Vibration, strain, temperature, humidity, pressure' }
  - { label: Approach, value: 'Real-time, local processing' }
  - { label: Built for, value: 'Unreliable networks and low budgets' }
  - { label: Team, value: 'Four Computer Engineering students' }
gallery:
  - src: ../../assets/projects/shm-block-diagram.jpg
    alt: Hand-drawn block diagram of the structural health monitor, with sensors connected to a central controller
    caption: The first block diagram, drawn by hand
story: true
---

## The spark

### Bridges are mostly checked by eye.

Bridges and buildings are mostly checked by eye, every so often. Damage found late is expensive and dangerous.

## What I was up against

### Most monitoring assumes internet and a big budget.

Most structural monitoring systems assume constant internet and a big budget, which doesn't fit many Zambian sites. So ours had to be cheap, modular, and able to keep working when the network doesn't.

## How it works

### Sensing and thinking on the spot.

<ol class="flow" style="--steps: 3">
  <li data-icon="ui/radar"><b>Sensors</b><span>Vibration, strain, temperature, humidity and pressure</span></li>
  <li data-icon="brand/espressif"><b>ESP32</b><span>Processes the readings on the device itself</span></li>
  <li data-icon="ui/triangle-alert"><b>Early warning</b><span>Flags signs of stress or deterioration as they appear</span></li>
</ol>

As a team of four, we reviewed existing systems to set the requirements, designed the architecture and the hardware, and planned the enclosure, the electronics and the embedded logic. I also modelled the RC frame and the monitor's enclosure in Fusion 360.

## Where it is now

### Designed as a university group project.

Continuous, low-cost monitoring means maintenance can be planned before something fails, not after.
