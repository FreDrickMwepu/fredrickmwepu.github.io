---
title: RoboCore robot
summary: The classroom robot built around the controller, with a flat-pack frame that learners put together, wire up and code.
year: '2026'
role: Mechanical design, cable plan and renders
team: RoboCore team, Plastal-Bot Builders
status: Designed; parts for the first build being sourced
partners: [robocore, plastal]
group: robots
kind: Flagship
loop: loops/robocore-robot.mp4
disciplines: [mechanical, design-media]
featured: true
story: true
order: 4
cover: ../../assets/projects/robocore-robot-hero.webp
coverAlt: Render of the RoboCore robot with its controller board on top
coverFit: contain
tools: [Fusion 360, Blender, Bambu Lab, Figma]
facts:
  - { label: Made where, value: 'Designed and built in Zambia' }
  - { label: Frame, value: 'Flat-pack, printed and metal parts' }
  - { label: Brain, value: 'RoboCore V2 controller' }
  - { label: Sensors, value: 'Ultrasonic sonar, line sensor' }
gallery:
  - src: ../../assets/projects/robocore-robot-arm.webp
    alt: The RoboCore robot raising and lowering its arm attachment
    caption: The arm attachment in motion
  - src: ../../assets/projects/robocore-robot-iso.webp
    alt: Three-quarter render of the RoboCore robot
    caption: Three-quarter view
  - src: ../../assets/projects/robocore-kit-box.webp
    alt: The planned RoboCore kit box opened to show the parts inside
    caption: The planned kit box, opened
---

## The spark

### A school robot should be built by the class, not handed to it.

When a robot arrives finished, the learning starts at the code. I wanted it to start earlier, with a screwdriver.

In a RoboCore class, two or three students share a robot. One builds it, one wires it, and one sets up the software and writes the code. Between them, they see the whole machine.

## What I was up against

### Every screw is either a lesson or a lost afternoon.

A kit for schools can't have mystery parts. Every printed piece has to fit the bed of a small printer like mine. Every screw has to come from packs we can actually buy, and our supplier only sells whole packs. And all of it has to go together with a student doing the work and a teacher checking.

## The turn

### I stopped hiding the robot inside a shell.

The V2 robot looked like a little yellow earth-mover: a printed body with wheel arches, a bumper and an arm. It looked good in renders, but the body covered up everything a learner should see.

Then I studied a flat-pack kit robot and saw another way. V3 is built from flat plates of one thickness that print flat and show their structure. Where that kit bolts its parts together, RoboCore snaps.

![The V2 RoboCore robot with a yellow printed body and an arm](../../assets/projects/stories/robot-v2-body.webp) ![The first flat-pack V3 skeleton with grey plates, red motors and the board on top](../../assets/projects/stories/robot-v3-skeleton.webp)
*Before and after: the V2 body, and the first flat-pack V3 skeleton.*

## How it works

### Flat parts, snap joints, one board on top.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/printer"><b>Print flat</b><span>Plates of one thickness, printed in PETG</span></li>
  <li data-icon="ui/puzzle"><b>Snap together</b><span>Tabs, pegs and a few screws join the floor, frames and motor plates</span></li>
  <li data-icon="ui/cable"><b>Wire it up</b><span>Motors, battery, sonar and line sensor plug into the controller</span></li>
  <li data-icon="ui/code-xml"><b>Code it</b><span>Blocks or C++ in the RoboCore IDE</span></li>
</ol>

The RoboCore controller sits on top, and an arm at the front lifts and grips. Every cable is modelled in Fusion 360 too, so the wiring is designed, not improvised.

![The RoboCore robot raising and lowering its arm attachment](../../assets/projects/robocore-robot-arm.webp)
*The lift and gripper.*

## What broke

### People loved the board and still asked what the robot was for.

We took RoboCore to the ICTAZ Tech Fair in Lusaka in November. Visitors liked the board we designed ourselves, but some couldn't see the whole project. The questions were blunt: what problem does this solve, and how does it do it?

Fair questions. I'd been showing parts, not what the robot does. So I made short animations of it on missions, delivering things and clearing up, so the design explains itself.

The robot went through more than twenty design stages in Fusion to get here, and along the way it outgrew the box I'd designed for it. The box is being redone.

## Where it is now

### Designed down to the last cable. Next, the first one gets built.

RoboCore is fully designed, rendered and costed against an imported kit, and the parts for the first build are being sourced. After that comes the build guide, written for the student holding the screwdriver, then testing, then pilots with schools and innovation hubs in Zambia.

![Three-quarter render of the RoboCore robot](../../assets/projects/robocore-robot-iso.webp) ![The planned RoboCore kit box opened to show the parts inside](../../assets/projects/robocore-kit-box.webp)
*The robot as designed, and the kit box it will ship in.*
