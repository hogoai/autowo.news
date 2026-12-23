---
title: "Zonal architecture explained: how cars are swapping 100 small computers for a few big ones"
description: "The 'software-defined vehicle' starts with the wiring. Why carmakers are replacing dozens of control units with a few central computers and zone controllers, what Rivian, BMW, Mercedes and Volkswagen are doing, and why the switch has been so painful."
date: 2026-06-25
kind: technology
category: software
region: global
tags: ["Software-defined vehicle", "Zonal architecture", "E/E architecture", "Over-the-air updates", "Rivian", "BMW Neue Klasse", "MB.OS", "Cariad"]
sources:
  - https://stories.rivian.com/meet-the-new-r1
  - https://spectrum.ieee.org/rivian-volkswagen-software-ev
  - https://www.popsci.com/technology/rivian-zonal-electrical-architecture
  - https://insideevs.com/news/761865/rivian-zonal-architecture-development/
  - https://insideevs.com/features/724945/zonal-architecture-software-define-electric-car/
  - https://www.volkswagen-group.com/en/press-releases/one-year-after-its-founding-joint-venture-between-volkswagen-group-and-rivian-shows-strong-progress-19980
  - https://www.ttnews.com/articles/vw-rivian-sell-ev-tech
  - https://www.press.bmwgroup.com/usa/article/detail/T0448737EN_US/four-superbrains-for-the-neue-klasse-more-intelligent-more-efficient-more-powerful
  - https://www.bmwgroup.com/en/news/general/2025/superbrains.html
  - https://paultan.org/2025/03/11/bmw-details-superbrains-for-neue-klasse-evs/
  - https://autofile.co.nz/meet-car-with-brains-
  - https://www.91mobiles.com/reviews/mercedes-benz-cla-electric-review/
  - https://www.assemblymag.com/articles/98504-teslas-new-cybertruck-features-modular-wiring
  - https://heise.de/-10712012
  - https://www.automotiveworld.com/topics/software-defined-vehicle/vws-cariad-rebounds-from-the-brink-with-new-partner-model/
  - https://autotechinsight.spglobal.com/news/5277063/volkswagen-to-launch-mainland-china-specific-e-e-architecture-in-2026
tools: [rivian, volkswagen-group, bmw-group, mercedes-benz-group, tesla, xpeng]
image: /images/news/zonal-architecture-software-defined-vehicle-explained.svg
imageAlt: "Diagram: top view of a car comparing a traditional layout with many separate control units wired to their own functions and a zonal layout with a central computer, four zone controllers and a data backbone"
imageCredit: "Diagram: autowo.news."
keyPoints:
  - "A traditional car has 40 to 150 control units (ECUs), each with its own software and wiring. A zonal car groups functions by location and hands the thinking to a few central computers."
  - "Rivian cut its ECUs from 17 to 7 and removed 2.6 km of wiring from the second-generation R1; BMW's Neue Klasse uses four 'superbrains' and 600 metres less cable."
  - "The main benefit is not lighter wiring but software: one computer can be updated over the air, so features can be added or fixed after the car is sold."
  - "The switch is hard. Volkswagen's software unit Cariad delayed the electric Porsche Macan and Audi Q6 e-tron by about two years; VW now relies on Rivian and Xpeng."
  - "Volkswagen and Rivian are testing their joint zonal architecture in 2026; the first VW car to use it, the ID. EVERY1, is due in 2027."
facts:
  - label: "Typical ECU count, conventional car"
    value: "40–150"
  - label: "Rivian R1, Gen 1 → Gen 2"
    value: "17 → 7 ECUs, 2.6 km and 20 kg less wiring"
  - label: "BMW Neue Klasse"
    value: "4 central computers, 4 zones, 600 m less wiring"
  - label: "Mercedes CLA (MB.OS)"
    value: "4 domains; over-the-air updates incl. driver assistance"
  - label: "Volkswagen–Rivian joint venture"
    value: "Founded Nov 2024, up to $5.8 billion"
  - label: "First VW model on the new architecture"
    value: "ID. EVERY1, 2027"
sponsored: false
---

Carmakers like to talk about the "software-defined vehicle": a car whose functions are determined mainly by software, which keeps improving through updates long after it leaves the factory. The phrase sounds like marketing, but behind it is a very physical change: a complete redesign of the car's electronics and wiring. Engineers call it the E/E architecture (electrical and electronic architecture), and the new layout is called zonal.

## How cars got 100 computers

For decades, every new function brought its own electronic control unit (ECU): one for the engine, one for the ABS, one for the airbags, one for each door, one for the seats, one for the air conditioning. Each ECU came from a supplier with its own software and was connected by its own wires to the sensors and motors it controlled. Some cars ended up with 40 to 150 ECUs, Rivian's engineers say, and kilometres of wiring harness, one of the heaviest and most expensive single parts of a car, assembled largely by hand.

This "distributed" layout has three problems. It is heavy and costly. It is hard to update, because software is scattered over dozens of units from different suppliers. And functions that need several ECUs to cooperate, such as automated driving, are hard to coordinate.

## Domain, zonal, central

The industry has been consolidating in steps:

1. **Domain architecture.** ECUs are grouped by function (powertrain, chassis, body, infotainment, driver assistance), each domain led by a more powerful controller. Wiring still runs by function across the whole car.
2. **Zonal architecture.** The car is divided by location, for example front, rear, left and right. A zone controller in each area connects everything nearby, whatever its function: lights, locks, windows, seats, sensors. The zone controllers do little thinking themselves; they pass data over a fast network, usually automotive Ethernet, to central computers.
3. **Central computing.** Most of the software runs on one or a few high-performance computers. The zone controllers act as hubs, and many motors and sensors become simple "smart actuators".

The benefits of zones come from geography. A window motor no longer needs a cable all the way to a central body controller; it connects to the zone controller a few centimetres away. There is a second effect, InsideEVs points out: when something breaks, diagnosis is far more local, and there is no need to remove an entire harness.

## Who is doing what

**Tesla** pioneered simplification. The Model 3's wiring was cut by about half compared with earlier designs, InsideEVs notes, and the Cybertruck added a 48-volt electrical system and a modular wiring system with controllers moved into subassemblies.

**Rivian** switched its second-generation R1T and R1S to a zonal architecture in 2024. The number of ECUs fell from 17 to seven more powerful units, removing 2.6 km (1.6 miles) of wiring and 20 kg from each vehicle, with a claimed 20% saving in material costs. The R2, which Rivian started delivering in June ([our report](/news/rivian-r2-first-customer-deliveries-june-2026/)), cuts 3.7 km (2.3 miles) of wiring.

**BMW** introduces its new architecture with the Neue Klasse, starting with the iX3. Computing for the main customer functions is concentrated in four high-performance computers that BMW calls "superbrains": infotainment, automated driving, driving dynamics (named "Heart of Joy") and basic functions such as access, climate and comfort. The wiring harness is divided into four zones (front end, centre, rear and roof), is 30% lighter and uses 600 metres less cable than its predecessor. BMW says the Heart of Joy has 20 times the computing power of the previous generation and that the software comprises over 500 million lines of code.

**Mercedes-Benz** launched its own operating system, MB.OS, in the new CLA. It covers four domains: infotainment, driver assistance, body and comfort, and driving and charging. With central computers connected to Mercedes' cloud, the CLA can receive over-the-air updates for all its software, including driver assistance systems for the first time.

**Volkswagen** formed a joint venture with Rivian in November 2024, worth up to $5.8 billion. It is developing a zonal architecture and functional software for Volkswagen Group brands and Rivian in Western markets. The partners planned winter testing in Audi, VW and Scout prototypes from the first quarter of 2026. The first production car is expected to be the ID. EVERY1, a small electric car priced at around €20,000 and due in 2027. For China, Volkswagen is developing a separate architecture, called CEA, with Xpeng, to be used from 2026 in all locally built electric cars of the Volkswagen brand.

## Why the switch is so hard

Volkswagen's experience shows the risk. Its software unit Cariad was set up to write a common software platform for the whole group. Instead, delays in software for the electric Porsche Macan and Audi Q6 e-tron postponed both cars by about two years, Automotive World reported. The company has since reduced Cariad to a coordinator and integrator of software from partners, in particular Rivian in the US and Xpeng in China, heise reported.

The reasons are structural. A zonal car cannot be introduced piece by piece; the whole electrical system, the software and the way suppliers are managed must change at once. Carmakers that used to buy finished ECUs with software from suppliers such as Bosch or Continental now have to write and integrate much more of the software themselves, test it to automotive safety standards and run cloud services to update millions of cars. Chinese start-ups and Tesla, which began without legacy systems, had an advantage here.

## What it means for buyers

For drivers, a zonal car is invisible at first. The differences show up over time. Updates can fix faults and add features without a workshop visit, as they have on Teslas for years. Repairs may become more local and cheaper. But updates are only as good as the company that writes them, and more central software also means a single error can affect many functions at once.

Over the next two years, the decisive tests will be the Neue Klasse and the new CLA, the first European cars built from the start on these architectures, and the Volkswagen–Rivian system, which will show whether a traditional carmaker can buy its way into the software-defined car.
