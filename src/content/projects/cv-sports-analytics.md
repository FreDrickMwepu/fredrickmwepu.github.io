---
title: Computer vision sports analytics
summary: "A camera dashboard that reads a player's pose and follows the ball, to estimate shot speed and call goal or no goal, on an ordinary laptop."
year: '2026'
role: Model pipeline and dashboard
status: Prototype
group: experiments
kind: Experiment
disciplines: [robotics-ai, software]
lab: true
order: 4
loop: loops/cv-sports-analytics.mp4
cover: ../../assets/projects/cv-dashboard-pose.jpg
coverAlt: The sports analytics dashboard tracking a full-body pose skeleton on a person standing with arms out, with readouts for speed and goal on the right
tools: [Python, OpenCV, YOLO11, Pose estimation]
story: true
---

## The spark

### How far can a laptop and a webcam go?

Computer vision usually gets shown off on expensive hardware. I wanted to see how far modern vision models can go on an ordinary laptop with a webcam, and to have something real to show in the computer vision workshops I teach.

## How it works

### A camera feed with AI drawn on top.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/webcam"><b>Webcam</b><span>A live camera feed</span></li>
  <li data-icon="ui/person-standing"><b>Pose model</b><span>YOLO11 finds the player's joints</span></li>
  <li data-icon="ui/crosshair"><b>Ball tracking</b><span>Object detection follows the ball</span></li>
  <li data-icon="ui/layout-dashboard"><b>Dashboard</b><span>Shot speed, distance, goal or no goal, and joint angles</span></li>
</ol>

Two models run side by side: one reads the player's body, the other follows the ball. The dashboard puts them together into the numbers a coach would actually care about.

## Where it is now

### A prototype that already follows a whole body.

In the test clips here, the skeleton stays locked on as I walk, stretch and jump.
