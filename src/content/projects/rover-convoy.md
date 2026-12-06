---
title: Rover convoy
summary: Two ESP32 cars that agree on a safe overtake over ESP-NOW, with a live dashboard served by the cars themselves.
year: '2026'
role: Firmware, dashboard and chassis CAD
status: Prototype
group: robots
kind: Client
disciplines: [electronics, software, robotics-ai]
order: 7
cover: ../../assets/projects/rover-iso.jpg
coverAlt: CAD model of a rover with yellow wheels, an ultrasonic sensor and a prototyping board on top
tools: [ESP32, ESP-NOW, Arduino, JavaScript, Fusion 360, HC-SR04]
facts:
  - { label: Link, value: 'ESP-NOW, about 3 ms' }
  - { label: Rule, value: 'Ask at 8 cm, safe at 18 cm or more' }
  - { label: Safety, value: 'Two independent stops that latch' }
  - { label: Needs, value: 'No router, laptop or server' }
gallery:
  - src: ../../assets/projects/rover-front.jpg
    alt: Front view of the rover CAD model showing its twin ultrasonic sensor
    caption: Front view
  - src: ../../assets/projects/rover-side.jpg
    alt: Side view of the rover CAD model
    caption: Side view
story: true
draft: true
---

## The spark

### Two cars, one question: is it safe to overtake?

Car A drives up behind car B. At 8 cm it asks: safe to overtake? Car B checks its own ultrasonic sensor and answers SAFE if it has at least 18 cm of clearance, UNSAFE otherwise.

## The turn

### Silence counts as danger.

Two cars that can move need rules about stopping before they need rules about driving. If car B doesn't answer within 800 ms, car A treats it as UNSAFE. A board the firmware doesn't recognise is never allowed to drive. And there are two separate emergency stops: the BOOT button on either car, which reaches both in about 3 ms, and ALL STOP on the dashboard. Both latch, and only a 2-second hold on a car clears them, so restarting always needs someone standing next to the cars.

## How it works

### No router, no laptop, no server.

<ol class="flow" style="--steps: 4">
  <li><b>Car A</b><span>Closes in and asks at 8 cm</span></li>
  <li><b>ESP-NOW</b><span>Board to board in about 3 ms</span></li>
  <li><b>Car B</b><span>Checks its own sonar: 18 cm or more is SAFE</span></li>
  <li data-icon="ui/layout-dashboard"><b>Dashboard</b><span>Served by the cars over their own Wi-Fi, so any phone can watch</span></li>
</ol>

Both cars run the same firmware and work out their role from their MAC address. The exchange shows on both cars' OLED screens as well as the dashboard. I also modelled the chassis, sensors and boards in Fusion 360.

## What broke

### A working band of about 3 cm.

An 8 cm request distance and a 5 cm reflex stop leave about 3 cm to work with, which is very little at walking pace. So every threshold lives in one file, ready to tune on the floor.

## Where it is now

### A prototype, ready for the floor.

The firmware, the dashboard and the chassis CAD are done. Next is tuning those thresholds on real cars.
