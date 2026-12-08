---
title: Wheel-leg balancing robot
summary: A two-wheeled robot with legs that learns to balance in simulation before it ever touches the floor.
year: '2026'
role: Mechanical design, simulation and training
status: Trained in simulation, parts ready to print
partners: [robocore]
group: robots
kind: Side project
loop: loops/wheel-leg-robot.mp4
disciplines: [robotics-ai, mechanical]
featured: true
story: true
order: 3
cover: ../../assets/projects/wheel-leg-anatomy.webp
coverAlt: Labelled 3D model of the wheel-leg robot showing its controller, legs, motors and wheels
tools: [Fusion 360, MuJoCo, Stable-Baselines3, Python, Bambu Lab A1 mini]
facts:
  - { label: Brain, value: 'RoboCore V2 (ESP32-S3)' }
  - { label: Weight, value: 'About 540 g (from the CAD)' }
  - { label: Height, value: '139–197 mm to the board top' }
  - { label: Width, value: '181 mm across the wheels' }
  - { label: Battery, value: 'Three 18650 cells in parallel' }
  - { label: Leg travel, value: '−40° to +40°' }
  - { label: Speed, value: '0.3 m/s, in simulation' }
  - { label: Pushes, value: 'Takes 2 N, falls at 2.5 N (simulation)' }
gallery:
  - src: ../../assets/projects/wheel-leg-poses.webp
    alt: The wheel-leg robot in several poses from crouched to fully standing
    caption: Leg poses from crouched to standing
---

## The spark

### I wanted to see what our board could really do.

Before RoboCore there was [Gypul](../gypul/), a balancing robot I built by hand. So when the first RoboCore boards were on their way, a small balancing robot felt like the right test: to stay upright, the board has to read its motion sensor and correct the motors many times a second.

Then I came across a picture of a wheel-legged robot, a box on two wheels with a servo-driven leg on each side. A plain balancing robot suddenly looked too easy.

![A small self-balancing test robot with three battery cells between its motors](../../assets/projects/stories/balance-bot.webp)
*Where it started: a simple balancing robot to test the controller.*

## What I was up against

### A balancing robot falls over a lot. Mine had to do its falling in software.

Teaching a robot to balance by trial and error means a lot of errors, and every one ends on the floor. My hip servos are cheap MG90S servos that can't even report where they are. And the balance point is touchy: move the weight a few millimetres and the angle the robot has to hold shifts by several degrees.

So the robot would learn in a physics simulator first, on thousands of slightly different copies of itself, before a single part was printed.

## The turn

### I stopped borrowing other robots' legs and drew my own.

My first wheel-leg design followed the picture, and I wasn't impressed: the motors didn't even fit. The second borrowed a parallelogram leg from another robot, which keeps the motor upright as the body rises and falls. It worked, but it still wasn't mine.

So I sketched the robot I actually wanted and made a short animation of it: a tall body, long links back to the legs, and a skid at the back to lean on when it parks. From then on the brief was simple. Follow the video.

![The wheel-leg animation beside the Fusion 360 model built to match it](../../assets/projects/stories/wheel-leg-video-vs-cad.webp)
*My animation (left) and the Fusion 360 model built to match it.*

## How it works

### Design it, simulate it, train it, then build it.

<ol class="flow" style="--steps: 5">
  <li data-icon="brand/autodesk"><b>Fusion 360</b><span>The robot, every part with its real weight</span></li>
  <li data-icon="ui/file-code"><b>URDF</b><span>The model exported as links, joints and masses</span></li>
  <li data-icon="ui/atom"><b>MuJoCo</b><span>A physics simulator that drops it on the floor, a lot</span></li>
  <li data-icon="ui/brain"><b>PPO training</b><span>Balance, drive and recover from pushes, on randomised robots</span></li>
  <li data-icon="ui/brain-circuit"><b>A small brain</b><span>A network kept small enough for the RoboCore board</span></li>
</ol>

The training is built around the real hardware. The simulated robot only gets what the real one will have: a noisy motion sensor, wheel encoders, and the angle it last sent to its servos. Every robot it trains on is slightly different, heavier here and weaker there, so it can't lean on a perfect copy of itself.

![The simulated wheel-leg robot in MuJoCo being pushed sideways while it balances](../../assets/projects/stories/wheel-leg-sim-push.webp)
*In the simulator: a 2-newton push, and the robot catches itself.*

## What's in it

### Every part had to earn its place.

<dl class="parts">
  <div><dt>RoboCore V2 controller</dt><dd>Our own board, and the reason this robot exists: an ESP32-S3 with the motion sensor right on the board.</dd></div>
  <div><dt>Two MG90S servos at the hips</dt><dd>Cheap, light and already in my box. The catch: they can't tell the board where they are, so the robot only knows the angle it last asked for.</dd></div>
  <div><dt>Two DG01D-E gearmotors</dt><dd>Small gearmotors with encoders, so the board can measure how fast each wheel turns.</dd></div>
  <div><dt>683ZZ ball bearings</dt><dd>In every leg pivot. A printed pin wobbles; a bearing doesn't.</dd></div>
  <div><dt>Three 18650 cells</dt><dd>In parallel: one cell's voltage, three cells' runtime. The V2 board runs straight from a single cell.</dd></div>
  <div><dt>Bambu Lab A1 mini <small>my go-to</small></dt><dd>My own printer. Every printed part is laid out to fit its 180 mm bed.</dd></div>
</dl>

## What broke

### My first trained robot drove off backwards.

The first policy could balance, but it had habits. Its motor commands chattered, and with the legs low, a few millimetres of weight in the wrong place made a foot drag on the floor. When that happened, it simply drove away backwards.

The fixes came from both sides. In the design, the feet became a skid at the back with far more clearance. In the training, a filter smooths the motor commands, and I trained a new policy from scratch on the new body.

![The first wheel-leg design with an orange box body](../../assets/projects/stories/wheel-leg-v1.webp) ![The second design with parallelogram legs and a black body](../../assets/projects/stories/wheel-leg-v2.webp)
*The two designs before the one I drew myself.*

## Where it is now

### It balances, drives and shrugs off small pushes, in simulation.

Across twenty randomised robots, the current policy stands, drives, turns, stops, crouches and rises again without a single fall, and it stays up through almost every 2-newton push. Harder shoves still knock it over three times out of four, so that's what the next training run is for.

<figure class="story-video">
  <video muted loop playsinline controls preload="none" poster="../../video/wheel-leg-sim.webp" aria-label="The trained wheel-leg robot in the MuJoCo simulator: balancing, taking a push, driving, turning, crouching, standing tall and spinning">
    <source src="../../video/wheel-leg-sim.mp4" type="video/mp4" />
  </video>
  <figcaption>The trained robot in the simulator: balancing, a 2-newton push, driving, turning, crouching and standing tall. About 35 seconds, no sound.</figcaption>
</figure>

The parts are ready for my printer. After that comes the hard part every robot learner meets: making what works in simulation work on the floor.

![The wheel-leg robot in several poses from crouched to fully standing](../../assets/projects/wheel-leg-poses.webp)
*From crouched to standing.*

## If I built it again

### Three things I'd do differently.

<ol class="retro">
  <li><b>Servos that know where they are.</b> Smart serial servos report their own angle. Mine are guessing, and the robot has to guess with them.</li>
  <li><b>Real parts in the CAD from day one.</b> My first design was drawn around parts that didn't fit. Now every motor and servo goes in as its real model before I draw anything around it.</li>
  <li><b>Something on the floor sooner.</b> The simulator taught the robot a lot, but a rough printed version early on would have taught me what the simulator can't.</li>
</ol>
