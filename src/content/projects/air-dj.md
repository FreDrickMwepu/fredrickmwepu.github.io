---
title: Air DJ
summary: "A DJ set you play with your bare hands: TouchDesigner and a webcam turn pinches, fists and open palms into speed, volume and filter."
year: '2026'
role: Concept and build
status: Working prototype
group: experiments
kind: Experiment
loop: loops/air-dj.mp4
disciplines: [design-media, software]
lab: true
order: 2
cover: ../../assets/projects/air-dj.png
coverAlt: Fredrick controlling music with his hands, with speed, volume and frequency readouts drawn between his fingers
tools: [TouchDesigner, Python, Hand tracking]
story: true
---

## The spark

### I wanted to learn TouchDesigner, and my hands wanted a job.

A tutorial would have taught me the buttons. A project where my hands are the DJ deck taught me the tool. So I skipped the tutorial.

## How it works

### Hands in, music out.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/camera"><b>Camera</b><span>The laptop's own webcam</span></li>
  <li data-icon="ui/hand"><b>Hand tracking</b><span>MediaPipe finds 21 points on each hand</span></li>
  <li data-icon="ui/move"><b>Gestures</b><span>Pinches, the gap between the hands, a fist, an open palm</span></li>
  <li data-icon="ui/music"><b>The track</b><span>Speed, volume, filter and the visuals react</span></li>
</ol>

No decks, no controller, nothing to touch. One pinch bends the speed, the other sweeps a filter, and the gap between my hands sets the volume. A fist pauses the track, an open palm plays it, a thumb up or down skips, and a victory sign drops the bass.

## What broke

### Hands are noisy, and so was my first speed range.

The first speed range was far too wild, so I reined it in. My phone's camera feed kept pausing, so I went back to the laptop's camera. I tried blurring the background, but the mask lagged behind fast fingers, so it came out.

The surprise lesson: smoothing noisy hand data is exactly the problem robots have with their sensors. A music toy taught me something straight back into robotics.

## Where it is now

### Working, with a second piece built on it.

Air DJ works. And the same hand controls now drive a second piece: a concrete boulder that turns and breaks apart into dots as I move my hands.
