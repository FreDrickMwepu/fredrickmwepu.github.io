---
title: ZamPark digital parking payments
summary: A prototype parking system for city councils. Motorists pay by QR code and mobile money, attendants check plates, and administrators track revenue live.
year: '2026'
role: Product design and app build
status: Working prototype, payments simulated
group: software
kind: Prototype
disciplines: [software]
order: 13
tools: [Flutter, Dart, QR codes]
facts:
  - { label: Users, value: 'Motorist, attendant, administrator' }
  - { label: Built with, value: 'Flutter, one app for all three' }
  - { label: Payments, value: 'Mobile money flow, simulated' }
  - { label: For, value: 'Ministry of Finance challenge' }
story: true
draft: true
---

## The spark

### A working parking system, in a few days.

The challenge was to show a working digital parking prototype for city councils, and we had a few days to do it.

## What I was up against

### Paper, cash and guesswork.

Paper tickets and cash at parking bays are slow, easy to cheat and hard for a council to account for. A digital system can make paying quick for drivers and the money visible to the council.

## The turn

### It had to look like the street, not like a template.

My first version worked, and it looked like every other generated app. So I redesigned it around the street itself: road-sign lettering, parking-sign blue, yellow number plates and a receipt that looks like a ticket.

## How it works

### Three people, one system.

<ol class="flow" style="--steps: 3">
  <li><b>Motorists</b><span>Scan the bay's QR code, enter the plate, pay with mobile money and get a receipt with a countdown</span></li>
  <li><b>Attendants</b><span>Type a plate and see PAID, NOT PAID, EXPIRED or WRONG ZONE</span></li>
  <li><b>The council</b><span>Live revenue, enforcement, zones and tariffs, printable QR signs and an audit log</span></li>
</ol>

## What broke

### A sketched map wasn't good enough.

My first "Where are you parked?" screen used a drawn map, and it didn't hold up. Now it's a real street map with the zones traced along the actual streets, and it moves like the ride-hailing apps people already know.

## Where it is now

### Working, with the money still pretend.

The app and all three roles work. Payments are simulated, so no money moves, and the zones and tariffs are placeholders until a council supplies real ones. A teammate is building the backend for real payments.
