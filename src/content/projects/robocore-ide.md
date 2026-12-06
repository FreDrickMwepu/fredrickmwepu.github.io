---
title: RoboCore IDE and Cog
summary: A desktop coding app where learners stack blocks, read the C++ it writes, and ask an AI helper called Cog for the next step.
year: '2026'
role: Product design in Figma, Mac app, Cog assistant
team: RoboCore software team, Plastal-Bot Builders
status: v1.0.13 out for Mac, Windows and Linux, with Cog built in
partners: [robocore, plastal]
group: software
kind: Flagship
loop: loops/robocore-ide.mp4
disciplines: [software, robotics-ai]
featured: true
story: true
order: 2
cover: ../../assets/projects/ide-cog-blocks.webp
coverAlt: The RoboCore IDE with Cog suggesting a stack of blocks
tools: [Figma, Flutter, Dart, C++, Cloudflare Workers AI]
facts:
  - { label: Blocks, value: '74 blocks in 10 categories' }
  - { label: Examples, value: '17 ready-made projects' }
  - { label: Code view, value: 'Blocks and C++ side by side' }
  - { label: Assistant, value: 'Cog, on Cloudflare Workers AI' }
gallery:
  - src: ../../assets/projects/ide-blocks.webp
    alt: Block categories and a program built from blocks in the RoboCore IDE
    caption: Programs are built from blocks first
  - src: ../../assets/projects/ide-code.webp
    alt: The C++ code view in the RoboCore IDE
    caption: The same program as real C++
  - src: ../../assets/projects/ide-explain.webp
    alt: Cog explaining a piece of code in plain language
    caption: Cog explains code in plain language
links:
  - { label: RoboCore IDE page, url: 'https://www.plastalbotbuilders.com/robocore/ide' }
  - { label: Download the app, url: 'https://www.plastalbotbuilders.com/robocore/download' }
---

## The spark

### Blocks on day one, real code when you're ready, help when you're stuck.

We built our own coding app for three reasons. Beginners should start with blocks that turn into real code they can read. The app should feel like one piece with the RoboCore hardware, while still working with Arduino and ESP32 boards. And there should be a learning partner inside it for the moments a learner gets stuck.

That partner became Cog.

## What I was up against

### Schools don't always have internet, and AI isn't free.

A coding app that needs the internet to compile is no use in a classroom where the connection comes and goes. And an AI helper that charges per question gets expensive fast when a whole class is asking all lesson.

## The turn

### I designed the whole app before anyone wrote a line of it.

Before any code, I laid out RoboCore IDE in Figma: every screen, ten block categories and a clickable prototype the team could try. The first version used a full palette. Then I looked at the RoboCore box and wanted the opposite, the box's few colours, simple and concise. That look carried into the app.

The second turn came once it ran. It started as a web app that sent code to a server to compile. I made the Mac app carry its own compiler, so it can check and upload code with the internet switched off.

## How it works

### Blocks become C++, and C++ becomes a moving robot.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/blocks"><b>Blocks</b><span>74 blocks in ten categories, snapped into a program</span></li>
  <li data-icon="brand/cplusplus"><b>C++</b><span>The same program as real code, side by side</span></li>
  <li data-icon="ui/cog"><b>Compile</b><span>On the computer; the Mac app works offline</span></li>
  <li data-icon="ui/usb"><b>Upload</b><span>Over USB to a RoboCore board, an Arduino or an ESP32</span></li>
</ol>

![The C++ code view in the RoboCore IDE](../../assets/projects/ide-code.webp)
*The code view: the program the blocks wrote, as real C++.*

Cog sits beside all of this. Learners choose how much help they want: hints first, an explanation, or code written for them. When Cog suggests blocks, they arrive as a loose stack next to the program, so the learner still decides where they go.

![Block categories and a program built from blocks in the RoboCore IDE](../../assets/projects/ide-blocks.webp) ![Cog explaining a piece of code in plain language](../../assets/projects/ide-explain.webp)
*The block library, and Cog explaining an error in plain words.*

## What broke

### The smartest version of Cog would have cost a fortune.

Cog first ran on one of the most capable AI models through our compile server. It was very good, and at classroom scale it would have cost real money every lesson. So I moved Cog to Cloudflare's own AI, which comes with a free daily allowance, and then made it work with nothing to set up at all.

The Mac app had its own surprise. Apple's sandbox wouldn't let the app run the compiler it had just unpacked, so offline uploads failed until the app moved out of the sandbox.

## Where it is now

### Version 1.0.13 is out, and Cog is in it.

The app is out for Mac, Windows and Linux (teammates look after the last two), and Cog ships inside it. I've uploaded programs from the Mac app to a real Arduino Uno and watched them run.

Next, the IDE and Cog go in front of learners during the RoboCore pilots, and whatever confuses them decides what we fix first.
