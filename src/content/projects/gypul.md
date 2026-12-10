---
title: Gypul, my first balancing robot
summary: "My first self-balancing robot: hand-built, 3D printed, and the prototype RoboCore grew out of."
role: Design, build and code
status: Built and working
group: robots
kind: First build
loop: loops/gypul.mp4
disciplines: [robotics-ai, mechanical]
lab: true
order: 1
cover: ../../assets/projects/gypul.webp
coverAlt: Gypul, a small 3D-printed two-wheeled balancing robot
tools: [Fusion 360, 3D printing, Arduino]
gallery:
  - src: ../../assets/projects/gypul-render.webp
    alt: Render of Gypul from an angle
    caption: The CAD model, rendered
  - src: ../../assets/projects/gypul-cad-print.webp
    alt: Gypul's CAD model on screen beside its printed parts
    caption: From CAD to printed parts
story: true
---

## The spark

### Could I build the robot myself?

Since 2022 I've been part of programmes that put robotics in front of young people across Zambia, and the same wall kept coming up. Robot kits are expensive to import, when you can find them here at all.

Gypul began as a simple, slightly stubborn question: what if I just built one myself?

## How it works

### A robot that falls over unless it's thinking.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/activity"><b>Motion sensor</b><span>Feels which way the robot is leaning</span></li>
  <li data-icon="brand/espressif"><b>ESP32</b><span>Works out the correction, many times a second</span></li>
  <li data-icon="ui/zap"><b>Motor drivers</b><span>Turn that into power for the wheels</span></li>
  <li data-icon="ui/circle-dot"><b>Wheels</b><span>Roll back under the lean, and it stays up</span></li>
</ol>

Gypul stands on two wheels and, by rights, should fall flat on its face. It doesn't, because it never stops correcting. I designed and printed the body, wired the electronics by hand and wrote the code that keeps it upright.

## What broke

### Balance is mostly about where the weight sits.

No single part was the problem. Where the weight sits changes everything, and the motion sensor needed careful calibration before the robot could trust what it was feeling.

I wasn't an expert in any of it: 3D modelling, electronics, control or code. Gypul is where I learned all four at once, mostly by watching it fall over.

## Where it is now

### Built, working, and the reason RoboCore exists.

Gypul showed me how much a learner gets from a robot they can see inside. That's why [RoboCore](../robocore-robot/) exists, and why the RoboCore controller carries a motion sensor on board.

The family keeps growing. Its grandchild is the [wheel-leg robot](../wheel-leg-robot/), and its CAD went on to star in the [robot showcase animation](../robot-showcase-animation/).
