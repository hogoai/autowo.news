---
title: "Megawatt charging explained: what it takes to charge an electric car in five minutes"
description: "BYD says its cars can charge from 10% to 70% in five minutes at up to 1,500 kW. How the battery, the car's 1,000-volt electrics and the charging station make that possible, and where the limits are."
date: 2026-12-22
kind: technology
category: batteries
region: china
tags: ["Fast charging", "Megawatt charging", "BYD", "Blade Battery", "800 volt", "MCS", "Charging infrastructure"]
sources:
  - https://www.byd.com/us/news-list/BYD-Unveils-Super-e-Platform-Megawatt-Flash-Charging-Electric-Vehicles-Matching-Refueling-Speeds
  - https://www.byd.com/fr/news-list/byd-leve-les-dernieres-barrieres-a-lelectrification-avec-la-batterie-blade-20-et-la-technologie-flash-charging
  - https://heise.de/-11204429
  - https://cleantechnica.com/2026/03/05/byd-launches-next-generation-blade-battery-flash-charging
  - https://www.autocar.co.uk/node/167447
  - https://www.evinfrastructurenews.com/ev-networks/byd-begins-europe-expansion-of-its-1-500kw-flash-chargers-as-it-hits-10-000-stations-in-china
  - https://www.electrive.com/2026/08/28/byd-reports-10000-flash-chargers-installed-in-china/
  - https://carnewschina.com/2026/08/28/byd-hits-10000-flash-charging-stations-in-6-months-with-1-83m-users-and-33-non-byd/
  - https://carnewschina.com/2026/10/13/byd-to-deploy-100-flash-chargers-in-europe-by-the-end-of-2026/
  - https://carnewschina.com/2026/12/15/byd-to-deploy-300-flash-chargers-with-1500-kw-in-the-uk/
  - https://www.go-electra.com/en/newsroom/which-electric-cars-charge-the-fastest-in-2026/
  - https://www.go-electra.com/de/newsroom/which-electric-cars-charge-the-fastest-in-2026/
  - https://www.autobild.de/artikel/elektroautos-ladetechnik-800-volt-22628751.html
  - https://tridenstechnology.com/megawatt-charging-system/
  - https://saemobilus.sae.org/standards/j3271_202503-sae-megawatt-charging-system-electric-vehicles
  - https://bestcarweb.jp/fullload/1600664
  - https://drc.sz.gov.cn/ywb/szxw/ztbd/content/post_12674909.html
tools: [byd, mercedes-benz-group, ionity, fastned]
image: /images/news/megawatt-flash-charging-explained.svg
imageAlt: "Diagram: charging power shown as rectangles of voltage times current, from a 400-volt car to BYD's 1,500 kW flash charging and the 3.75 MW truck standard, next to a station layout with grid, buffer battery, charger and car"
imageCredit: "Diagram: autowo.news."
keyPoints:
  - "Charging power is voltage times current. BYD raises both: 1,000 volts and up to 1,000 amps gave 1 MW in 2025; the second generation delivers up to 1,500 kW per connector."
  - "The battery must accept the energy: BYD halved internal resistance and quotes a 10C charging rate, which in theory means a full charge in six minutes."
  - "Stations cannot draw megawatts from a normal grid connection, so each BYD flash charger carries 370 kWh of buffer storage."
  - "The five-minute figures are BYD's own and need BYD's chargers; on ordinary fast chargers the cars are much slower."
  - "Europe's fastest cars use 800 volts and reach about 320–400 kW; megawatt charging for trucks follows its own standard, MCS."
facts:
  - label: "Power formula"
    value: "kW = volts × amps ÷ 1,000"
  - label: "BYD Super e-Platform (2025)"
    value: "1,000 V, 1,000 A, 1 MW peak"
  - label: "BYD Flash Charging (2026)"
    value: "Up to 1,500 kW per connector"
  - label: "BYD claim, Blade Battery 2.0"
    value: "10–70% in 5 min, 10–97% in 9 min"
  - label: "Buffer storage per charger"
    value: "370 kWh; grid draw 100–560 kW"
  - label: "Truck standard (MCS)"
    value: "Up to 1,250 V × 3,000 A = 3.75 MW"
sponsored: false
---

For most of the history of the electric car, charging took the time of a meal: half an hour or more at a motorway fast charger. In 2026 BYD began selling cars that, by its own figures, charge from 10% to 70% in five minutes, about the time it takes to fill a fuel tank. Its newest flagship SUV, the Great Tang, was launched in June with exactly that promise ([our report](/news/byd-great-tang-launch-flash-charging-seven-seat-suv/)).

Five-minute charging is not one invention but a chain of them. The battery has to absorb energy very quickly without overheating or wearing out, the car's electrical system has to carry it, and the charging station has to supply it without overloading the grid. This article goes through each link, separates what has been independently measured from what are manufacturer claims, and compares BYD's approach with Europe's.

## Power is voltage times current

Charging power in kilowatts is the voltage multiplied by the current in amps, divided by 1,000. There are two ways to raise it: higher voltage or more current.

More current is the harder path. Heat in cables and connectors grows with the square of the current, so doubling the amps quadruples the heat. Thicker cables help but become heavy and stiff, which is why high-power chargers use liquid-cooled cables. Higher voltage avoids much of this: twice the voltage at the same current gives twice the power with no extra heat in the cable.

This is why the industry has been moving from 400-volt to 800-volt cars. With a 400-volt system, around 200 kW is the practical ceiling; at 800 volts, roughly twice that becomes possible, Auto Bild notes. BYD went further with what it calls a "full-domain" 1,000-volt architecture.

| System | Voltage × current | Peak power |
|---|---|---|
| Typical 400-volt car | ~400 V × 500 A | ~200 kW |
| Porsche Taycan, Mercedes CLA (800 V) | ~800 V × 400–500 A | 320–350 kW |
| BYD Super e-Platform (2025) | 1,000 V × 1,000 A | 1,000 kW |
| BYD Flash Charging, 2nd generation (2026) | per connector | up to 1,500 kW |
| Megawatt Charging System (trucks) | 1,250 V × 3,000 A | up to 3.75 MW |

*Values for the first two rows are approximate; the others are the manufacturers' or standards' maximum figures.*

## The battery: C-rates and internal resistance

The charger can only push in as much power as the battery will take. Engineers describe this with the C-rate: 1C means a current that would fill the battery in one hour, 2C in half an hour, and so on. BYD rated the "flash charging battery" it introduced in March 2025 at 10C, which in theory means a full charge in six minutes, as Autocar pointed out.

The key to accepting such currents is low internal resistance. Resistance turns part of the charging energy into heat inside the cell, and it also limits how fast lithium ions can move into the anode. If they arrive too fast, lithium can deposit as metal on the anode surface, which damages the cell. BYD says it cut the internal resistance of its cells by 50%. For the second-generation Blade Battery, presented in March 2026, it describes a "Flash-Flow" anode in which graphite particles are oriented to shorten the paths the ions must travel, according to heise.

BYD's cells use lithium iron phosphate (LFP) chemistry, which is cheaper and more stable than the nickel-based chemistries common in Europe but stores less energy per kilogram. The second-generation Blade raises energy density by about 5%, BYD says. The company quotes these charging times for the new battery:

- 10% to 70% in about five minutes at room temperature
- 10% to 97% in about nine minutes
- 20% to 97% in about 12 minutes at −30°C

Charging a battery this fast usually raises concerns about faster ageing. BYD claims that flash charging does not significantly affect battery life, and CleanTechnica reports that it improved its warranty terms. Independent long-term data does not yet exist.

## The whole car has to change

Higher charging power is not just a battery upgrade. In BYD's Super e-Platform, the battery, electric motor, power electronics and air-conditioning compressor all run at 1,000 volts, the company says. That requires new silicon carbide (SiC) power chips, which switch high voltages with lower losses than conventional silicon. The same platform introduced a motor that spins at 30,000 rpm.

There is a compatibility question too. Many public fast chargers in Europe and the US were built for 400 to 500 volts. Cars with 800 or 1,000 volt systems need a converter or a reconfigurable battery to charge at those stations, usually at lower power. BYD says its new cars work on China's existing network of 4.8 million public chargers, with charging speeds 30% to 50% faster than before. But the five-minute figures apply only to BYD's own flash chargers.

Current limits matter as well. Almost all European charging points are limited to 500 amps, the charging provider Electra notes. A car that could accept 450 kW at 800 volts would need nearly 600 amps, so in practice it charges more slowly. In its 2026 test of 95 cars on the same charger, the German motoring club ADAC put the Mercedes CLA, the Porsche Taycan and the Mercedes EQS on the podium, with no Chinese model in the top ten. That test used standard European chargers, not BYD's flash chargers.

## The station: megawatts without a megawatt grid connection

A single charger delivering 1,500 kW draws as much power as several hundred homes. Few sites have a grid connection that large, and building one takes years. BYD's answer is a buffer battery at each charger.

According to EV Infrastructure News, each BYD flash charger has 370 kWh of on-site storage, split into two 185 kWh units. The site needs to draw only 100 to 560 kW from the grid, depending on what the local connection allows. Between charging sessions the buffer fills up slowly; when a car plugs in, the buffer and the grid together deliver the peak. Electrive describes the concept as a "station within a station" that adds little extra load to the grid.

The design has a limit: a buffer that is emptied by several cars in a row needs time to refill, so a busy site may not deliver full power to every car. BYD has not published data on how often this happens. The company does say that station output and the power a car actually accepts are separate figures, CarNewsChina reported.

The rollout is fast. BYD passed 10,000 flash charging stations in 325 Chinese cities in August 2026 and is aiming for 20,000 by the end of the year. In Europe, where the stations use the CCS2 plug instead of China's GB/T standard, BYD plans around 100 flash chargers by the end of 2026, including the first in the UK, and 3,000 in 2027. For now the Denza Z9 GT is the only BYD-made car in Europe that can use them; the Atto 8 SUV follows in early 2027.

## Trucks: a separate megawatt standard

Megawatt charging matters most for heavy trucks, which carry batteries of several hundred kilowatt-hours and must recharge during drivers' legally required breaks. They use their own plug, the Megawatt Charging System (MCS). SAE International published its J3271 report in March 2025, and the IEC published the coupler specification in January 2026 and the charging equipment standard in August 2026. At 1,250 volts and 3,000 amps, MCS allows up to 3.75 MW. MAN's eTGX and eTGS became the first production trucks fitted with an MCS inlet, half a year after the IEC specification was finalised.

## Vendor claims and open questions

Three things are worth keeping apart:

- **Demonstrated:** BYD's cars and chargers are on sale and in use in China at large scale, with the network passing 10,000 stations.
- **Manufacturer claims:** the five- and nine-minute charging times, the −30°C performance and the limited effect on battery life come from BYD and have not been independently verified on a broad basis.
- **Unresolved:** how well the buffer concept works at busy sites, what flash charging costs per kWh, and how many cars outside BYD's own range will support it. Hongqi is set to be the first other brand with BYD's second-generation Blade Battery and flash charging.

## What it means for Europe

Europe's carmakers have settled on 800 volts as the next standard, with models such as the Mercedes CLA and the BMW iX3 charging at 320 to 400 kW. That is enough to cut a 10–80% charge to under 20 minutes, a big improvement on earlier cars. BYD has shown that a further step is technically possible, but it relies on a closed system of car, battery and charger from one company.

Whether megawatt charging becomes normal for cars depends less on the technology than on economics: who pays for buffer batteries and high-power stations, and whether drivers will pay more for five minutes instead of twenty. For trucks, the answer is already clear, and the MCS standard is in place.
