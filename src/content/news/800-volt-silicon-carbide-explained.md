---
title: "800 volts and silicon carbide explained: why electric cars are changing their electrics"
description: "More and more electric cars run on 800 volts and use silicon carbide chips in their inverters. What the inverter does, why the higher voltage and the new chips go together, how much range and charging speed they add, and what has happened to the price of the chips."
date: 2026-06-18
kind: technology
category: electric
region: global
tags: ["800 volt", "Silicon carbide", "SiC", "Inverter", "Power electronics", "Fast charging", "Infineon", "Wolfspeed"]
sources:
  - https://experts.mcmaster.ca/scholarly-works/3281809
  - https://www.infineon.com/assets/row/public/documents/10/54/sia26-fusion.pdf
  - https://www.batterydesign.net/sic-inverter-efficiency-battery-kwh/
  - https://www.autocar.co.uk/node/116670
  - https://emobilityplus.com/2025/10/18/china-accelerates-800-1000v-high-voltage-ev-architecture-towards-mainstream-adoption/
  - https://www.asdreports.com/market-research-report-677308/new-energy-vehicle-v-high-voltage-architecture-supply-chain-research
  - https://www.iea.org/reports/ultra-fast-charging-batteries
  - https://autotechinsight.spglobal.com/news/5281925/leapmotor-upgrades-c10-electric-suv-with-high-voltage-800v-platform-in-mainland-china
  - https://www.press.bmwgroup.com/global/article/detail/T0448099EN/
  - https://www.bmwgroup.com/en/company/neue-klasse/details-antrieb-der-6--generation.html
  - https://www.cnbc.com/2023/03/02/tesla-plans-to-slash-transistor-use-chipmaker-shares-plunge.html
  - https://www.trendforce.com/news/2025/05/21/news-wolfspeed-reportedly-to-file-bankruptcy-in-weeks-as-chinas-aggressive-pricing-weak-demand-bite/
  - https://www.yolegroup.com/strategy-insights/the-evolving-landscape-of-sic-and-gan-markets/
  - https://www.yolegroup.com/strategy-insights/wolfspeeds-bold-sic-bets-meet-tough-timing-and-growing-competition/
  - https://www.trendforce.com/news/?p=53660
  - https://www.autobild.de/artikel/elektroautos-ladetechnik-800-volt-22628751.html
  - https://digitimes.com/news/a20230407PD204.html
  - https://www.byd.com/us/news-list/BYD-Unveils-Super-e-Platform-Megawatt-Flash-Charging-Electric-Vehicles-Matching-Refueling-Speeds
tools: [infineon, bosch, bmw-group, tesla, byd, leapmotor]
image: /images/news/800-volt-silicon-carbide-explained.svg
imageAlt: "Diagram: the power path in an electric car from battery through inverter to motor, comparing a 400-volt system with silicon IGBT switches and an 800-volt system with silicon carbide switches, with bars for losses, cable current and charging power"
imageCredit: "Diagram: autowo.news."
keyPoints:
  - "Doubling the voltage from 400 to 800 volts halves the current for the same power, so cables run cooler and fast charging can be roughly twice as quick."
  - "At 800 volts, silicon carbide (SiC) transistors in the inverter lose much less energy than conventional silicon IGBTs. Studies put the range gain at roughly 3% to 7%."
  - "SiC chips still cost several times as much as silicon, which is why some carmakers combine both or use fewer SiC chips."
  - "Chinese suppliers have driven down SiC wafer prices; the US pioneer Wolfspeed went through Chapter 11 in 2025."
  - "In China, 800-volt cars are moving into the mass market; in Europe, BMW's Neue Klasse and other new platforms are switching over."
facts:
  - label: "Power formula"
    value: "kW = volts × amps ÷ 1,000"
  - label: "Range gain, 400 V IGBT → 800 V SiC"
    value: "About 5% in a simulated Chevrolet Bolt (McMaster University)"
  - label: "Cost of SiC vs silicon die"
    value: "8–12 times per area (Infineon)"
  - label: "800 V share in China"
    value: "6.9% of NEV sales in 2024, forecast 9.5% for 2025"
  - label: "6-inch SiC wafer price"
    value: "From about $1,500 to $500 or less (TrendForce)"
  - label: "First 800-volt production car"
    value: "Porsche Taycan (2019)"
sponsored: false
---

An electric car's battery stores direct current; its motor needs alternating current. Between the two sits the inverter, a box of power electronics that switches the battery's current on and off thousands of times a second to create the alternating current the motor runs on. It works in reverse too, when the motor acts as a generator during braking. The inverter is rarely mentioned in brochures, but it decides a surprising share of an electric car's efficiency.

Two changes are reshaping it at the same time. Car platforms are moving from about 400 volts to about 800 volts, and the switches in the inverter are moving from silicon to silicon carbide (SiC). This explainer shows why the two belong together.

## Why 800 volts

Electrical power is voltage multiplied by current. For the same power, twice the voltage needs only half the current. Heat losses in a cable grow with the square of the current, so halving the current cuts those losses to a quarter. That allows thinner, lighter cables in the car and, more importantly for drivers, much higher charging power without overheating the charging cable and connector.

A 400-volt car reaches its practical limit at around 200 kW of charging power. At 800 volts, roughly twice that is possible. Porsche's Taycan was the first production car built this way, in 2019. Hyundai, Kia, Audi, Lucid and most Chinese premium brands followed.

Higher voltage brings its own problems: insulation, connectors and safety components must be rated for it, and many older public chargers deliver only 400 to 500 volts. Cars with 800-volt batteries then need a converter or a battery that can switch into a 400-volt configuration.

## What the inverter switches with

Inside the inverter are semiconductor switches. For most of the history of the electric car, these were silicon IGBTs (insulated-gate bipolar transistors). Silicon carbide transistors (SiC MOSFETs) do the same job with lower losses, for two reasons. First, they lose less energy each time they switch on or off, so they can switch faster: one supplier, Equipmake, quoted 40 kHz for its SiC inverter compared with 20 kHz for an IGBT design, Autocar reported. Second, they have no fixed voltage drop when conducting and behave like a small resistance, which is especially efficient at the low loads at which cars spend most of their time.

The advantage grows with voltage. At 800 volts the switches need a blocking rating of about 1,200 volts. Silicon IGBTs built for that voltage are comparatively slow and lossy, while SiC handles it well. This is why 800-volt platforms and SiC inverters tend to arrive together.

## How much range it adds

Estimates depend on the car, the drive cycle and the comparison:

| Study | Comparison | Range gain |
|---|---|---|
| McMaster University, Chevrolet Bolt model | 400 V IGBT → 800 V IGBT | +1.2% |
| McMaster University, Chevrolet Bolt model | 400 V IGBT → 800 V all-SiC | +5.0% |
| Study cited by Infineon | IGBT → SiC at 800 V | +3.1% (motorway) to +7.3% (EPA cycle) |

A few percent sounds modest, but it translates directly into battery that does not have to be bought. For a car with an 80 kWh battery, a 5% efficiency gain is worth about 4 kWh of cells. The inverter also gets smaller and lighter, and the lower losses leave more headroom for fast charging.

## The catch: cost

SiC is hard to make. Crystals grow slowly at very high temperatures and are difficult to cut into wafers without defects. Infineon puts the die cost per area of SiC MOSFETs at 8 to 12 times that of silicon IGBTs, although the higher power density offsets part of that. Battery Design estimates that SiC MOSFETs still cost about three times as much as an equivalent IGBT, and notes that by IDTechEx's count SiC was already used in 28% of new battery-electric car inverters in 2023.

Carmakers have therefore looked for ways to use less of it. In 2023 Tesla, whose Model 3 was among the first cars with SiC inverters, said it had found a way to use 75% fewer SiC transistors in its next powertrain without losing performance or efficiency, CNBC reported. Infineon and others offer "fusion" modules that combine silicon and SiC switches, which suit range-extender cars that mostly run at moderate loads.

## A price war in silicon carbide

The supply side has changed quickly. Chinese manufacturers such as SICC and TankeBlue expanded wafer production so fast that prices collapsed. A 6-inch SiC wafer that once sold for about $1,500 was being offered for $500 or less by Chinese suppliers, TrendForce reported in May 2025. Chinese companies held about 40% of the substrate market in 2025, up from 10% in 2021, according to Yole Group.

The US company Wolfspeed, for decades the leader in SiC wafers, filed for Chapter 11 bankruptcy protection in 2025 and emerged from it in September 2025 to restructure. The industry is now moving from 6-inch (150 mm) to 8-inch (200 mm) wafers, which yield more chips per wafer. TrendForce expects 2026 to be the pivotal year for large-scale 8-inch production.

For carmakers, cheaper SiC is good news: it brings the technology into lower price classes.

## From premium feature to standard

China is moving fastest. Cars with 800-volt systems sold 840,000 units there in 2024, 6.9% of the new energy vehicle market, and the share was forecast to reach 9.5% in 2025, according to figures reported by eMobility+. By the first half of 2025, more than 70 passenger car models with 800-volt architecture were on sale in China, some priced at RMB 100,000 to 150,000. Leapmotor's 2026 C10 SUV switched to 800 volts at a price of RMB 122,800. Of the more than 30 new high-voltage car models released worldwide in 2025, over 80% came from Chinese manufacturers, the International Energy Agency found.

Some Chinese brands go higher still: BYD's Super e-Platform runs its battery, motor and power electronics at 1,000 volts to support megawatt charging.

In Europe, the switch is happening platform by platform. Volkswagen Group's PPE (Audi Q6 e-tron, Porsche Macan) runs on 800 volts. BMW's sixth-generation eDrive for the Neue Klasse, starting with the iX3, uses 800-volt technology, and BMW says it charges 30% faster and goes 30% further than the previous generation. The new Mercedes CLA also uses an 800-volt system.

## What it means for buyers

Voltage is only one factor in charging speed; the battery's chemistry and cooling, the software limits and the charger all matter. A well-tuned 400-volt car can beat a poorly tuned 800-volt one. But as a rule, 800-volt cars with SiC inverters charge faster on high-power chargers and use slightly less energy on the road. As SiC prices fall, the combination is becoming the default for new platforms rather than a premium option.
