---
title: RoboCore board twin
summary: "A browser page that talks to the RoboCore board over USB or Wi-Fi and mirrors it in 3D, with tests for every motor, encoder and the sonar, and a tilt game visitors played at a tech fair."
year: '2026'
role: Web app and test firmware
status: Driving real motors; the sonar test is demo-checked only
partners: [robocore]
group: software
kind: Test tool
loop: loops/board-twin.mp4
loopFit: contain
disciplines: [software, electronics]
lab: true
order: 6
cover: ../../assets/projects/twin/page.jpg
coverAlt: The board test page in demo mode, with the 3D RoboCore board on the left and live readings on the right
tools: [Web Serial, three.js, ESP32, JavaScript, Blender]
facts:
  - { label: Talks over, value: 'USB (Web Serial) or Wi-Fi' }
  - { label: Updates, value: '50 times a second' }
  - { label: On screen, value: 'The board, a plane or the robot' }
  - { label: Tests, value: 'Motors, encoders, sonar, tilt' }
story: true
links:
  - { label: Try it in your browser, url: '/play/board-twin/' }
---

## The spark

### A test checklist is boring. A board that moves on screen isn't.

Bringing up a new board means working through a long list of tests, ticking boxes one by one. I wanted something better: a page where the board on screen follows the real one in my hand, with the tests built right in. Testing should feel like playing.

## How it works

### Plug in, open a page, tilt the board.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/circuit-board"><b>The board</b><span>Streams its motion, buttons, battery and sensors</span></li>
  <li data-icon="ui/usb"><b>Web Serial</b><span>Chrome talks to it over USB, or over Wi-Fi, with nothing to install</span></li>
  <li data-icon="ui/rotate-3d"><b>3D twin</b><span>A model made from the board's own KiCad design tilts with it</span></li>
  <li data-icon="ui/clipboard-check"><b>Tests</b><span>Each motor and its encoder, the sonar, and a tilt game</span></li>
</ol>

![The board test page in demo mode, with the 3D RoboCore board on the left and live readings on the right](../../assets/projects/twin/page.jpg)
*The test page running the built-in demo board: the twin on the left, live readings on the right.*

Every part on the model sits where it really is, because it comes from the KiCad files. The board can also stand in as a plane, or as the RoboCore robot: hold the board's USER button and the robot's gripper closes, hold BOOT and its lift rises.

![The RoboCore robot stand-in with its gripper closed and its lift raised](../../assets/projects/twin/robot.jpg) ![Ring Run, a plane flying towards a ring over contour lines](../../assets/projects/twin/ring-run.jpg)
*The robot stand-in with its gripper closed and its lift up, and Ring Run, flown by tilting the board.*

Ring Run is the motion sensor test people actually want to try: tilt the real board to fly a plane through rings, over the contour lines of the Copperbelt.

## What broke

### The motor test had to learn to check the plug first.

The first V2 boards had their motor sockets wired back to front, so at first the twin's motor buttons were simply locked. A locked button doesn't tell you much. Now each motor unlocks only after you turn its wheel by hand and its encoder counts. A plug that's back to front leaves the encoder without power, so it can never pass.

![The motor test, with motor 1's plug checked by turning the wheel by hand](../../assets/projects/twin/motors.jpg) ![The sonar test, with the beam, a distance reading and a ten-second trace](../../assets/projects/twin/sonar.jpg)
*The motor test, with motor 1's plug checked by hand, and the sonar test reading a hand in front of the sensor. Both on the demo board.*

The Mac threw in one more surprise: opening the USB port restarts the board, so the page's first commands vanished. Now it keeps asking until the board answers, and says so if a different program is running on it.

## Where it is now

### Played at a tech fair, and driving real motors.

At the ICTAZ Tech Fair, visitors played Ring Run on a real V2 board. A week later, both motors ran from the twin's buttons and speed slider on a real board, from a bench supply and then from a battery cell, and the encoders streamed over Wi-Fi too, with a noticeable lag.

Driving the motors over Wi-Fi is written into the next test firmware, which isn't on the board yet. The sonar test has only been checked against the demo board so far.
