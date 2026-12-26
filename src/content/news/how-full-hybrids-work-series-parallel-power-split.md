---
title: "How hybrids work: series, parallel and power-split, and what P0 to P4 means"
description: "Toyota, Honda and Renault all sell full hybrids, but they connect engine, motors and wheels in very different ways. A guide to the three basic architectures, the P0–P4 motor positions, and the systems behind the badges."
date: 2026-07-28
kind: technology
category: electric
region: global
tags: ["Hybrid", "Full hybrid", "Toyota Hybrid System", "Honda e:HEV", "Renault E-Tech", "Power split", "P0-P4", "Mild hybrid"]
sources:
  - https://www.slideshare.net/slideshow/hybrid01/29632466
  - https://siliconchip.com.au/Issue/2019/December/Toyota%E2%80%99s+Hybrid+Synergy+Drive%3A+it%E2%80%99s+brilliant%21
  - https://global.honda/en/tech/two_motor_hybrid_system_honda_eHEV/
  - https://global.honda/en/newsroom/news/2024/4241218aeng.html
  - https://www.honda.co.uk/cars/blog/article/hybrid/e-hev-meaning-explained.html
  - https://www.renaultgroup.com/en/magazine/our-group-news/the-dogbox-a-key-choice-for-renault-e-tech-full-hybrid-powertrains/
  - https://www.automotiveworld.com/news/renault-new-full-hybrid-e-tech-160-hp-powertrain-twofold-benefits-more-power-less-fuel/
  - https://www.renaultgroup.com/en/magazine/energy-and-motorization/hybrid-family-cars-renault-leads-the-way-with-symbioz-and-espace-full-hybrid-e-tech-powertrains
  - https://www.autocar.co.uk/node/137979
  - https://seg-automotive.com/48v/mild-hybrid-technology
  - https://19january2021snapshot.epa.gov/sites/static/files/2018-10/documents/sae-paper-2018-01-0413.pdf
  - https://theicct.org/wp-content/uploads/2022/07/mild-hybrid-emissions-jul22.pdf
tools: [toyota, renault-group, li-auto]
image: /images/news/how-full-hybrids-work-series-parallel-power-split.svg
imageAlt: "Diagram: three block diagrams for series, parallel and power-split hybrids showing engine, generator, motor, battery and wheels, plus a drivetrain strip marking the motor positions P0 to P4"
imageCredit: "Diagram: autowo.news."
keyPoints:
  - "In a series hybrid only the electric motor drives the wheels and the engine generates electricity; in a parallel hybrid engine and motor can both drive the wheels."
  - "Toyota's hybrid system uses a planetary gearset as a 'power split device' that divides engine power between the wheels and a generator, working like a continuously variable transmission."
  - "Honda's e:HEV drives mostly as a series hybrid and locks the engine to the wheels with a clutch for cruising at higher speeds."
  - "Renault's E-Tech combines two electric motors with a clutchless dog-clutch gearbox: two gears for the electric motor and four for the engine."
  - "P0 to P4 describe where the electric motor sits, from the engine's belt drive (P0) to the rear axle (P4)."
facts:
  - label: "Series hybrid"
    value: "Engine → generator → motor → wheels"
  - label: "Parallel hybrid"
    value: "Engine and motor both drive the wheels"
  - label: "Power-split (Toyota)"
    value: "Planetary gearset: engine on the carrier, MG1 on the sun gear, wheels on the ring gear"
  - label: "Honda e:HEV modes"
    value: "EV Drive, Hybrid Drive, Engine Drive"
  - label: "Renault E-Tech 160"
    value: "36 kW e-motor, 15 kW starter-generator, 1.4 kWh battery"
  - label: "Motor positions"
    value: "P0 belt, P1 crankshaft, P2 before gearbox, P3 after gearbox, P4 other axle"
sponsored: false
---

In our [overview of hybrid types](/news/hybrid-cars-explained-mild-full-plug-in-range-extender/), we sorted hybrids by how much the electric side can do: mild, full, plug-in and range extender. There is a second way of looking at them that matters just as much for how a car drives and how efficient it is: **how the engine, the electric motors and the wheels are connected**. Three full hybrids with similar fuel consumption can work in completely different ways.

## Three basic architectures

**Series hybrid.** The engine is not connected to the wheels. It drives a generator, and the electricity goes to the battery or directly to an electric motor that alone drives the car. The engine can run at its most efficient speed regardless of the car's speed. The downside: energy is converted twice, from mechanical to electrical and back, which costs efficiency at high, steady speeds. Range-extender EVs are series hybrids with a plug.

**Parallel hybrid.** Engine and electric motor are both mechanically connected to the wheels and can drive the car alone or together. This avoids the double conversion, but the engine is still tied to the gearbox and the car's speed. Most mild hybrids are parallel hybrids, and many plug-in hybrids from European carmakers put an electric motor between the engine and an automatic gearbox.

**Series-parallel hybrid.** Systems that can switch between, or combine, both ways of working. Most modern full hybrids fall into this group, and they differ mainly in how they do it.

## Toyota: the power-split device

Toyota's hybrid system, introduced with the Prius, uses a **single planetary gearset** called the power split device. It connects three shafts: the engine drives the planet carrier, the smaller motor-generator (MG1) sits on the sun gear, and the ring gear drives the wheels together with the larger motor-generator (MG2).

By controlling MG1's speed, the system continuously varies the ratio between engine speed and wheel speed. That is why Toyota hybrids have no conventional gearbox: the arrangement works as an electronically controlled continuously variable transmission (e-CVT). Part of the engine's power goes mechanically to the wheels, the rest goes through MG1 as electricity to MG2 or the battery. At low speeds the car can drive on MG2 alone.

## Honda: mostly electric, with a clutch for the motorway

Honda's e:HEV uses two motors, one for traction and one as a generator, and three modes. In **EV Drive** the car runs on the battery alone. In **Hybrid Drive** the engine drives the generator and the traction motor drives the wheels: the car works as a series hybrid. In **Engine Drive** a lock-up clutch connects the engine directly to the wheels, which is more efficient for cruising at higher speeds.

Honda says e:HEV uses the motor for most everyday driving, without a complex power distribution mechanism. It is now used in models from the Jazz to the CR-V and Civic.

## Renault: a dog-clutch gearbox from motorsport

Renault's E-Tech full hybrid takes a third route. It combines a petrol engine with **two electric motors**: a main e-motor that drives the wheels and recovers energy, and a smaller high-voltage starter-generator (HSG). The gearbox is a **multi-mode dog-clutch gearbox** with no clutch and no synchronisers. In the latest 160 hp version, the main e-motor has 36 kW and two gears, the engine four gears, and the HSG 15 kW; the battery stores 1.4 kWh.

Because there are no synchronisers, the HSG adjusts the speed of the engine so that the gears can engage smoothly. The system can drive electrically, as a series hybrid, as a parallel hybrid or on the engine alone. Renault says the idea came from an engineer's Lego model and borrows from Formula 1 and from Louis Renault's first car of 1898, which used a dog-clutch gearbox.

## Where the motor sits: P0 to P4

For parallel hybrids, the industry describes the position of the electric motor with codes from P0 to P4:

- **P0**: on the engine's belt drive, in place of the alternator. The simplest solution, typical of 48-volt mild hybrids.
- **P1**: directly on the crankshaft.
- **P2**: between the engine and the gearbox, usually with a clutch that can separate the engine, so the car can also drive electrically.
- **P3**: at the gearbox output.
- **P4**: on an axle not driven by the engine, often the rear axle, which also gives an electric all-wheel drive.

The position matters for efficiency. The further the motor is from the engine, the more braking energy it can recover and the more it can drive the car without the engine turning. For 48-volt mild hybrids, the ICCT estimated CO2 savings of about 7% for P0 and almost 16% for P2, P3 and P4 layouts.

## Why it matters

The architecture explains differences that drivers notice. A power-split or series-dominated hybrid feels like an electric car at low speeds, while a parallel hybrid with a conventional gearbox feels closer to a normal petrol car. Series hybrids are efficient in town but lose some efficiency on the motorway, which is why Honda and Renault both add a direct mechanical path for higher speeds. And the same building blocks, with a larger battery and a socket, become the [plug-in hybrids and range extenders](/news/plug-in-hybrids-range-extenders-real-world-fuel-use/) that dominate China's market.
