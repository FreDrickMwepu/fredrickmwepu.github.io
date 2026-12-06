---
title: Biogreen pond water-quality monitor
summary: A battery-powered monitor that reads a pond's pH, dissolved oxygen and temperature, shows them on site and sends them to the cloud.
year: '2026'
role: Circuit board, hardware layout and cloud API
team: BioGreen Technologies
status: Board designed and checked, API deployed, electronics wired on the bench
group: boards
kind: Client
disciplines: [electronics, software]
featured: true
order: 5
cover: ../../assets/projects/biogreen-layout.jpg
coverAlt: Fusion 360 layout of the pond monitor's parts, including the pH sensor board, a 20 × 4 display, an Arduino and the battery pack
tools: [KiCad, Fusion 360, Arduino, ESP32, FastAPI, MongoDB Atlas, Google Cloud Run]
facts:
  - { label: Board, value: '2 layers, 200 × 130 mm' }
  - { label: Schematic, value: '8 hierarchical sheets, ERC and DRC clean' }
  - { label: Measures, value: 'pH, dissolved oxygen, temperature' }
  - { label: Cloud, value: 'FastAPI on Cloud Run, MongoDB Atlas' }
gallery:
  - src: ../../assets/projects/biogreen-lcd.jpg
    alt: The monitor's 20 × 4 LCD display held up during bench testing
    caption: The display wired up on the bench
  - src: ../../assets/projects/biogreen-wiring.jpg
    alt: Bench wiring of the pond monitor's sensor electronics
    caption: Bench wiring before the board
story: true
draft: true
---

## The spark

### A pond changes all day. Someone has to watch it.

A pond's pH, oxygen and temperature decide what can live in it, and they change through the day. Checking by hand means someone has to be there with a meter.

## What I was up against

### On its own, on a battery, with parts nobody had confirmed.

The monitor had to measure on its own, run from a battery, and put the readings where people can see them. Some parts came without clear specs: the oxygen module, the pH slope, the temperature probe's wiring. I marked every one of those on the schematic instead of guessing.

## The turn

### The battery was one cell, not two.

Working from the evidence, the battery pack turned out to be a single 3.7 V cell, with two cells in parallel. So the board boosts the voltage up instead of stepping it down, and it leaves charging to the power bank's own circuit.

## How it works

### From the water to the cloud.

<ol class="flow" style="--steps: 4">
  <li data-icon="ui/radar"><b>Sensors</b><span>pH, dissolved oxygen and temperature</span></li>
  <li><b>Arduino Uno</b><span>Reads them and shows them on a 20 × 4 display</span></li>
  <li data-icon="brand/espressif"><b>ESP32</b><span>Sends the readings over Wi-Fi</span></li>
  <li><b>Cloud API</b><span>FastAPI on Google Cloud Run, readings kept in MongoDB Atlas</span></li>
</ol>

I designed the circuit in KiCad as an eight-sheet schematic and a two-layer, 200 × 130 mm board, with the electrical and design checks clean. The API gives every device its own key and documents itself for the app that reads it. I laid the parts out in Fusion 360 to plan the enclosure, and designed a printed mount that holds the pH probe at an adjustable depth.

## Where it is now

### Ready to make, and already talking to the cloud.

The board design and fabrication files are ready, the API is deployed, and the sensors and display have been wired and tested on the bench.
