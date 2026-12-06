---
title: RoboCore controller V2
summary: A 4-layer ESP32-S3 robot controller that a classroom robot, a balancing robot and a wheel-leg robot can all share.
year: '2026'
role: Schematic, PCB layout, 3D renders and bring-up
team: RoboCore team, Plastal-Bot Builders
status: V2 boards running; the fixed V2.1 is ready to order
partners: [robocore, plastal]
group: boards
kind: Flagship
loop: loops/robocore-controller-v2.mp4
disciplines: [electronics]
featured: true
story: true
order: 1
cover: ../../assets/projects/controller-v2-front.webp
coverAlt: Render of the RoboCore V2 controller board seen from the front
tools: [KiCad, Blender, Python, PCBWay]
facts:
  - { label: Board, value: '68 × 60 mm, 4 layers' }
  - { label: Brain, value: 'ESP32-S3, 8 MB flash, 2 MB PSRAM' }
  - { label: Wireless, value: 'Wi-Fi and Bluetooth LE' }
  - { label: Connects to, value: '4 servos, Qwiic, expansion headers' }
gallery:
  - src: ../../assets/projects/controller-v2-esp32.webp
    alt: Close-up render of the ESP32-S3 module on the RoboCore board
    caption: The ESP32-S3 module up close
  - src: ../../assets/projects/controller-v2-bottom.webp
    alt: Render of the underside of the RoboCore V2 board
    caption: The underside of the board
links:
  - { label: RoboCore hardware page, url: 'https://www.plastalbotbuilders.com/robocore/hardware' }
---

## The spark

### I wanted a robot brain we could open up and explain.

Schools in Zambia that want to teach robotics mostly depend on imported kits. They work, but they cost a lot, a broken part can take weeks to replace, and the most interesting piece, the board that makes the robot think, stays a sealed box.

RoboCore grew out of [Gypul](../gypul/), the balancing robot I built by hand, and one simple idea: what if that board came from us? Designed here, explained here, and one day made here too.

![The first RoboCore controller, an ESP32-C3 board, rendered in KiCad](../../assets/projects/stories/controller-v1.webp)
*The first RoboCore board, built around an ESP32-C3. It was designed but never made.*

## What I was up against

### A board for a classroom has to forgive a lot.

It has to run two motors, four servos and a handful of sensors from a single battery cell. It has to charge over the same USB-C cable learners use to upload their code. And it has to survive being plugged in by someone holding a connector for the first time.

It also had to be something a small team could design and order. Nobody in Zambia can make four-layer boards with parts this small yet, so the first boards are fabricated by PCBWay in China.

## The turn

### Stop reinventing the controller. Stand on a good one.

The first board was still sitting in PCBWay's queue when the cracks showed. Its motion sensor was an old part going out of production, a motor driver was out of stock, and the quote kept growing. So I cancelled that order and started again.

V2 moved to the ESP32-S3 and borrowed the thinking behind SparkFun's open XRP controller: their choice of parts, our own circuit, drawn from scratch. And this time it was a board meant for production, not a one-off.

Here is V2 coming together, from the first schematic sheet to the finished board turning in 3D. It's rebuilt from the KiCad files rather than screen-recorded, so every frame is the real design.

<figure class="story-video">
  <video muted loop playsinline controls preload="none" poster="../../video/controller-v2-timelapse.webp" aria-label="Timelapse of the RoboCore V2 board: the schematic sheets fill in, the layout is routed, the parts drop onto the board and it turns in 3D">
    <source src="../../video/controller-v2-timelapse.mp4" type="video/mp4" />
  </video>
  <figcaption>Schematic, layout, then every part dropping onto the board. About 45 seconds, no sound.</figcaption>
</figure>

## How it works

### One cell in, everything a robot needs out.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/battery-charging"><b>One battery cell</b><span>Charged over USB-C, protected from the wrong pack</span></li>
  <li data-icon="ui/plug-zap"><b>Power</b><span>A charger, a switch, and a boost that gives the motors their own supply</span></li>
  <li data-icon="brand/espressif"><b>ESP32-S3</b><span>The brain, with Wi-Fi, Bluetooth and a motion sensor beside it</span></li>
  <li data-icon="ui/bot"><b>The robot</b><span>Two motors with encoders, four servos, sonar, line sensor, Qwiic</span></li>
</ol>

All the parts sit on the top side. That left the back free for our artwork and the pin names, so a learner who flips the board over can read what each pin is for.

![Close-up render of the ESP32-S3 module on the RoboCore board](../../assets/projects/controller-v2-esp32.webp) ![Render of the underside of the RoboCore V2 board](../../assets/projects/controller-v2-bottom.webp)
*The ESP32-S3 up close, and the back, kept for artwork and pin names.*

## What broke

### My motor sockets were wired back to front.

When the first V2 boards arrived, the motors wouldn't turn and the encoders counted nothing. The pins on my sockets matched SparkFun's motors exactly, but the socket numbered them from the other end, so every wire landed in its mirror-image spot. A reversed cable got both motors running, and the next revision fixes the socket itself.

That wasn't the only lesson. I printed no pin numbers beside the parts, so when I sat down to program the buzzer I couldn't find its pin. And a last check before ordering the next revision found all the battery current squeezing through one thin track between two transistors.

Now every connector that meets a bought part gets checked against that part's own drawing, not just a list of pins.

## Where it is now

### Boards running on my desk, and a fixed one ready to order.

The V2 boards are up: motors, encoders, servos, the light and the buzzer all answer, and the board streams its motion sensor to a test page over USB and Wi-Fi. At the ICTAZ Tech Fair in November, visitors played a tilt game on a real board.

V2.1 is drawn and checked, with sturdier JST PH motor connectors, battery protection on the board itself, and the socket and battery-track fixes. The bigger goal hasn't changed: making the boards in Zambia too.

![Render of the RoboCore V2 controller board from the rear corner, with its battery plug and headers](../../assets/projects/stories/controller-v2-rear.webp)
*RoboCore V2, the board the robots on this site share.*
