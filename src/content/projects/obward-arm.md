---
title: Modular robot arms for Obward
summary: "A matching pair of printable arms for EO Robotics' Obward robot: NEMA 14 steppers driving printed planetary gearboxes, joint after joint, ending in a servo gripper."
year: '2026'
role: Mechanical design and joint electronics
team: EO Robotics
status: Both arms built in CAD on the robot; boards designed
partners: [eo-robotics]
group: robots
kind: Client
loop: loops/obward-arm.mp4
disciplines: [mechanical, electronics]
order: 8
cover: ../../assets/projects/eo/both-arms-front.webp
coverAlt: Front view of the Obward robot, its body see-through, with a dark grey arm on each side ending in a gripper
coverFit: contain
tools: [Fusion 360, KiCad, Python]
facts:
  - { label: Joints, value: 'NEMA 14 steppers, printed 5:1 planetary' }
  - { label: Shoulder, value: 'Its own 25:1 drive in the robot' }
  - { label: Hand, value: 'Servo gripper on a bearing pivot' }
  - { label: Sensing, value: 'MT6701 magnetic encoder per joint' }
gallery:
  - src: ../../assets/projects/eo/both-arms-quarter.webp
    alt: Three-quarter view of the Obward robot with both arms fitted
    caption: Both arms on the robot
  - src: ../../assets/projects/eo/right-arm.webp
    alt: The right arm on its own, from the shoulder drive down to the gripper
    caption: One arm, shoulder to gripper
  - src: ../../assets/projects/eo/parts-in-colour.jpg
    alt: The arm rendered with every part in a different colour to show how it splits into printable pieces
    caption: Every printed part in its own colour
  - src: ../../assets/projects/eo/shoulder-exploded.jpg
    alt: Exploded view of the shoulder joint with its 21 parts numbered
    caption: The shoulder joint, exploded
  - src: ../../assets/projects/eo/shoulder-drive-cut.jpg
    alt: Cut-away view of the shoulder drive inside the robot's shoulder bay, showing the motor and gear stages
    caption: The shoulder drive, cut open
story: true
---

## The spark

### A robot needed a pair of arms.

EO Robotics' robot, Obward, had a body and no arms. The brief was clear: make them printable, reuse one joint design all the way down the arm, and build a matching left and right pair.

## The turn

### Small servos weren't right. Steppers were.

My first arm ran on small hobby servos, and it didn't look or feel right. So it moved to stepper motors, then to NEMA 14 steppers, each driving its own printed planetary gearbox.

At one point I started again from scratch: slimmer, with a worm drive at the shoulder. Then I saw the arm on the real robot and went straight back to the stepper arm. The rule from that day on: improve it, don't redesign it.

## How it works

### One joint, built again and again.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/settings"><b>NEMA 14 stepper</b><span>A small stepper motor in every joint</span></li>
  <li data-icon="ui/cog"><b>Planetary gearbox</b><span>Printed, 5:1, reused at every joint</span></li>
  <li data-icon="ui/link"><b>The joint</b><span>Bearings, plus covers held by screws and threaded inserts</span></li>
  <li data-icon="ui/gauge"><b>Encoder</b><span>A 23 mm round board reads the joint angle</span></li>
</ol>

The shoulder swing gets its own drive, a NEMA 14 with a two-stage 25:1 gearbox, tucked into the robot's shoulder bay. At the far end, a servo gripper opens and closes on a small bearing at its pivot.

Every screw and threaded insert in the model is the real one it will be built with, all in EO's own dark grey. And the left arm is a true mirror of the right, so when one changes, both stay in step.

## What broke

### Strong isn't the same as good-looking, and boards like to grow.

The strengthened arm frame did its job but looked boxy. It became ribbed truss bays instead, putting material only where the load actually runs.

Each joint also needs its own small driver: an ESP32-C3, a TMC2209 stepper driver and CAN bus, so every joint can be controlled and read over a single cable. My first layout was 40 × 35 mm and stuck out of the arm. A 35 mm square matching the motor's back face still wasn't right. The final board is a 23 mm circle that drops into the encoder's pocket, so the electronics disappear inside the arm.

## Where it is now

### Both arms on the robot, in CAD.

Both arms are built in Fusion 360 and fitted to Obward's body, right and left, with every joint moving as it should. The encoder board is designed, and the joint driver is placed on its round board, with the routing still to do. Nothing is printed yet.
