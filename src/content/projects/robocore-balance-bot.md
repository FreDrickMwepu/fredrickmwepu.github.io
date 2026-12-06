---
title: RoboCore balance bot
summary: A small, printable self-balancing robot designed to put the RoboCore V2 controller to the test.
year: '2026'
role: Mechanical design in Fusion 360
status: Designed, parts ready to print
group: robots
kind: Test rig
disciplines: [mechanical, electronics]
order: 6
cover: ../../assets/projects/balance-bot/iso.jpg
coverAlt: Render of the balance bot, with yellow wheels, red motors, three battery cells and the RoboCore V2 board on top
coverFit: contain
tools: [Fusion 360, Bambu Lab A1 mini]
facts:
  - { label: Size, value: '146 × 92 × 126 mm' }
  - { label: Weight, value: 'About 390 g' }
  - { label: Brain, value: 'RoboCore V2 controller' }
  - { label: Screws, value: 'Only sizes we already buy' }
gallery:
  - src: ../../assets/projects/balance-bot/front.jpg
    alt: Front view of the balance bot, with the battery held low between the two motors
    caption: The battery sits low, between the motors
  - src: ../../assets/projects/balance-bot/battery-between-motors.jpg
    alt: The balance bot without its wheels, showing the three-cell battery holder under the board
    caption: Three cells right under the controller
story: true
draft: true
---

## The spark

### Does our controller really work?

I wanted a quick, honest test of the RoboCore V2 controller: a small self-balancing robot we could design in Fusion 360 and print. Balancing is a hard job for a board, so if it can do this, it can do most things.

## The turn

### Keep moving the weight down.

As I built it, the design kept changing in one direction. I switched to the red SparkFun gearmotors, moved to a three-cell battery pack, then put the battery right under the controller, between the motors, sitting flat on its base. The result is short and compact, with the heavy parts low and centred.

## How it works

### A small frame with everything on the axle.

The motors sit upright with their shafts on the axle, driving 80 mm printed wheels with TPU tyres. A printed frame with side plates holds the battery tray and a deck for the V2 board, and little legs let it park when it's switched off. Every screw comes from the packs we already buy for the RoboCore robot.

## What broke

### Two things to fix before it can drive.

The three cells have to be wired side by side, with a protection board, because three in series would be far too much for the board's battery input. And the first V2 boards had their motor sockets wired back to front, so driving waited on the reversed cable.

## Where it is now

### Ready to print, and the start of something bigger.

The parts are ready for my printer. The balance bot also led straight to the [wheel-leg robot](../wheel-leg-robot/), which kept balancing and added legs.
