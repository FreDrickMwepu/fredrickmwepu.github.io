---
title: Copperbelt contour loop
summary: "The real shape of the Copperbelt, set in motion: contour lines generated from elevation data, made as seamless 20-second loops."
year: '2026'
role: Code and design
status: Live on the RoboCore website
partners: [robocore]
group: experiments
kind: Generative
loop: loops/contour-loop.mp4
disciplines: [design-media, software]
lab: true
order: 3
cover: ../../assets/projects/contours.png
coverAlt: Contour lines of the Copperbelt landscape drawn on a cream background
tools: [Python, WebGL]
links:
  - { label: See it live on the RoboCore site, url: 'https://www.plastalbotbuilders.com/robocore' }
story: true
---

## The spark

### RoboCore's contour lines are real. I wanted them to move.

The contour lines in RoboCore's branding aren't decoration. They come from the real shape of the land around the Copperbelt. I wanted them to flow, like a map coming to life.

## The turn

### Code, not TouchDesigner.

My TouchDesigner licence is for personal work, so I wrote the loop as a script instead. It turned out to be the better choice anyway: with code, the brand colours come out exactly right, every frame.

## How it works

### Twenty seconds that never end.

<ol class="flow" style="--steps: 3">
  <li data-icon="ui/mountain"><b>Elevation data</b><span>The real height of the land, smoothed</span></li>
  <li data-icon="ui/waves"><b>Contour lines</b><span>Drawn straight from the slope, no tracing</span></li>
  <li data-icon="ui/repeat"><b>The loop</b><span>Every line sinks exactly five steps, so the end lands on the start</span></li>
</ol>

The trick is in the last step. Because every line sinks by exactly five steps over twenty seconds, the final frame matches the first, and the loop has no visible seam. It can play forever.

## Where it is now

### Rendered, and live on the web.

The loops are rendered as 20-second videos in yellow, navy and cream, and a live version runs behind the hero of the RoboCore website.
