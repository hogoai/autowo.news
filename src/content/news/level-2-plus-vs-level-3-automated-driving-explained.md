---
title: "Hands off or eyes off? The line between Level 2+ and Level 3 automated driving"
description: "Tesla's supervised system and Mercedes-Benz's Drive Pilot both let drivers take their hands off the wheel, but only one lets them look away. What separates assisted from automated driving, technically and legally, in Europe, the US and China."
date: 2026-12-22
kind: technology
category: autonomous
region: global
tags: ["Level 2", "Level 3", "Driver assistance", "UN R157", "UN R171", "Tesla", "Mercedes-Benz", "Liability"]
sources:
  - https://www.electrive.com/2026/12/15/tesla-assisted-driving-set-to-gain-eu-wide-approval/
  - https://www.goodcarbadcar.net/tesla-assisted-driving-eu-vote-december-2026/
  - https://stockanalysis.com/news/tesla-assisted-driving-eu-approval-vote/
  - https://bdnews24.com/automobile/gmo0myptrg
  - https://electrek.co/2026/04/10/tesla-fsd-supervised-approved-netherlands
  - https://etsc.eu/un-endorsement-of-new-assisted-driving-rules-opens-door-to-risky-level-2-technology-in-europe/
  - https://eur-lex.europa.eu/eli/reg/2024/2689/oj
  - https://eur-lex.europa.eu/eli/reg/2021/389/oj/eng
  - https://group.mercedes-benz.com/technologie/autonomes-fahren/fahren/drive-pilot-95-kmh.html
  - https://group.mercedes-benz.com/technology/autonomous-driving/driving/legal-framework.html
  - https://heise.de/-10209142
  - https://vision-mobility.de/en/news/hands-up-what-you-always-wanted-to-know-about-automated-driving-346335.html
  - https://counterpointresearch.com/de/insights/China-Market-L3-Mass-Production-Vehicle-Access
  - https://www.yicaiglobal.com/news/china-grants-first-open-road-permits-to-two-l3-self-driving-evs
  - https://www.chinadaily.com.cn/a/202601/05/WS695b1563a310d6866eb31f33_8.html
  - https://Www.Wikipedia.org/wiki/Automated_lane_keeping_system
  - https://www.autocarpro.in/news-international/mercedes-benz-approved-for-95kph-level-3-autonomous-driving-in-germany-124059?amp=1
  - https://www.vegvesen.no/fag/trafikk/its-portalen/its-i-statens-vegvesen/metr/forerstottesystemer/
  - https://greekcitytimes.com/2026/12/16/eu-approves-tesla-assisted-driving/
tools: [tesla, mercedes-benz-group, bmw-group, waymo, horizon-robotics]
image: /images/news/level-2-plus-vs-level-3-automated-driving-explained.svg
imageAlt: "Diagram: a staircase from Level 0 to Level 4 showing who drives and who is responsible at each level, with hands, eyes and steering icons and example systems marked on the steps"
imageCredit: "Diagram: autowo.news."
keyPoints:
  - "At Level 2, including 'hands-off' systems, the driver must watch the road and stays legally responsible."
  - "At Level 3, the car drives itself within defined conditions; the driver may look away but must take over when asked, after a warning period of about ten seconds."
  - "EU member states voted on 15 December 2026 to back Tesla's hands-off Assisted Driving across the bloc; it remains a Level 2 system."
  - "Level 3 is approved only in narrow conditions: Mercedes-Benz's Drive Pilot up to 95 km/h on German motorways, and two Chinese models at 50 and 80 km/h on set roads."
  - "The technical gap is large: Level 3 needs redundant hardware, a defined operating domain and the ability to stop safely on its own."
facts:
  - label: "Level 2 rules (UN)"
    value: "UN R171 (DCAS), in force since September 2024"
  - label: "Level 3 rules (UN)"
    value: "UN R157 (ALKS), up to 130 km/h since January 2023"
  - label: "Takeover warning at Level 3"
    value: "About 10 seconds (R157 transition demand)"
  - label: "Mercedes Drive Pilot, Germany"
    value: "Up to 95 km/h, right lane, behind a vehicle"
  - label: "China's first L3 permits"
    value: "15 December 2025: Deepal SL03 (50 km/h), Arcfox Alpha S (80 km/h)"
  - label: "Tesla Assisted Driving, EU"
    value: "Member-state vote 15 December 2026; Level 2"
sponsored: false
---

On 15 December 2026, EU member states voted to back Tesla's Assisted Driving, the European version of what Tesla sells in the US as "Full Self-Driving (Supervised)". The system can steer, brake and accelerate, and drivers may take their hands off the wheel, even in towns. Yet the Dutch type-approval authority RDW, which approved it first, insists it is not self-driving. Drivers remain responsible and must be ready to take over at once.

A Mercedes-Benz S-Class with Drive Pilot works the other way round. It operates only on motorways and below 95 km/h, far less often than Tesla's system. But when it is active, the driver may read a book or watch a film, and the car is legally the one driving.

That is the difference between Level 2 and Level 3, and it is one of the most misunderstood distinctions in the car industry. This article explains what the levels mean, what the rules in Europe, the US and China require, and why the step from "hands off" to "eyes off" is so large.

## The levels in brief

The levels come from SAE J3016, a standard of the US engineering organisation SAE International that is used worldwide. They describe who performs the driving task and who is the fallback when something goes wrong.

| Level | Name | Who drives | Who must watch the road | Example |
|---|---|---|---|---|
| 0–1 | No automation / driver assistance | Driver, with help for steering *or* speed | Driver | Adaptive cruise control |
| 2 | Partial automation | System steers *and* controls speed | Driver, at all times | Tesla Assisted Driving, BMW Highway Assistant |
| 3 | Conditional automation | System, within defined conditions | Nobody, but driver must take over on request | Mercedes Drive Pilot |
| 4 | High automation | System, within defined conditions | Nobody; no driver needed as fallback | Waymo robotaxis |
| 5 | Full automation | System, everywhere | Nobody | Not available |

"Level 2+" or "L2++" is not an SAE level. It is a marketing term for advanced Level 2 systems that can change lanes, follow navigation routes or drive hands-off. However capable they are, legally they are Level 2: the driver supervises.

## Level 2: hands off, eyes on

In Europe, advanced Level 2 systems are approved under UN Regulation 171 on Driver Control Assistance Systems (DCAS), which entered into force in September 2024. Its central principle is that the driver remains engaged with the driving task. A DCAS must therefore check continuously whether the driver is paying attention, usually with a camera that watches the driver's eyes and head.

Hands-off driving under these rules has so far been allowed only on motorways. Tesla's approval goes further: it is the first in the EU for a hands-off system on any road, including in towns. Because this goes beyond the current version of R171, the RDW approved it in April 2026 under an exemption for new technologies, and the EU-wide vote followed in December. The European Commission was expected to adopt the formal decision in January 2027. Traffic law remains national, so in member states that require hands on the wheel, the hands-off function may still not be used.

Safety experts are divided. The European Transport Safety Council warns of the "automation paradox": the better a system works, the less attentive drivers become, just when they are expected to step in.

## Level 3: eyes off, within limits

At Level 3, the system takes over the driving task completely, but only within its operational design domain (ODD): a defined set of roads, speeds, weather and traffic conditions. The driver may turn to other activities, but must be ready to take back control when the system asks.

The UN rules for this are in Regulation 157 on Automated Lane Keeping Systems (ALKS), which came into force in January 2021. It initially allowed operation up to 60 km/h on roads without pedestrians or cyclists. Since January 2023, it permits speeds of up to 130 km/h and lane changes.

The key element is the handover. When the system reaches the limits of its domain, for example at the end of a motorway, it issues a "transition demand". The driver then has about ten seconds to take over. If the driver does not respond, the system must carry out a minimal risk manoeuvre, bringing the car to a safe stop. R157 also requires a data storage system that records who was in control at each moment.

**Systems on sale:**

- **Mercedes-Benz Drive Pilot** was the first system to meet R157, in December 2021. Since a 2024 approval by Germany's Federal Motor Transport Authority (KBA), it works up to 95 km/h in normal traffic, in the right-hand lane behind another vehicle, across the German motorway network. Mercedes says lidar is essential from Level 3 upwards. The option costs from €5,959 in Germany, and the system is also certified in California and Nevada.
- **BMW** offers Personal Pilot L3 in the 7 Series in Germany for congested motorway traffic.
- **China** granted its first Level 3 permits on 15 December 2025, to the Changan Deepal SL03 and the BAIC Arcfox Alpha S. The Deepal may drive automatically at up to 50 km/h in congested traffic on designated roads in Chongqing; the Arcfox, using Huawei's driving system, up to 80 km/h on designated expressways in Beijing. Both are limited to a single lane. China issued its first Level 3 licence plates in December 2025, and its mandatory national standard for L3 and L4 systems takes effect in July 2027 ([our report](/news/china-mandatory-safety-standard-l3-l4-autonomous-driving-draft/)).

## Why Level 3 is so much harder

The step from Level 2 to Level 3 is not just better software. When the driver is allowed to look away, the car itself must cope with failures for at least the length of the handover, and stop safely if the driver does not respond. That changes the hardware:

- **Redundancy:** steering, braking, power supply and computing need backups, so that a single fault does not leave the car without control.
- **Sensors:** systems typically combine cameras, radar and lidar, so that one sensor type can compensate for another's weaknesses in rain, fog or glare.
- **A defined domain:** the system must recognise reliably when it is leaving its approved conditions, and warn early enough.
- **Driver monitoring:** the car must know whether the driver is able to take over, for example not asleep or out of the seat.

This is why Level 3 systems work only in narrow conditions, while Level 2 systems can be offered almost everywhere. A supervised system can afford to make mistakes because a human is watching; a Level 3 system cannot.

## Who is liable?

Liability is where the levels matter most for drivers. In Germany, which opened its road traffic law to Level 3 in 2017, Mercedes-Benz describes a combination of driver, keeper and manufacturer liability:

- Up to Level 2, the driver is responsible for driving and for following traffic rules.
- At Level 3, the driver may turn away from traffic but must take over when the system asks. If the driver fails to do so and causes an accident, the driver and the vehicle's keeper are liable.
- The manufacturer can be liable for product defects, as with any car.

In the US there is no nationwide framework; states decide, and most only allow testing. In China, rules are developing through national standards and local regulations.

## Level 4 and the new global rules

Level 4 goes one step further: within its domain, the vehicle needs no human fallback at all. That is how robotaxis from Waymo, Zoox and Pony.ai operate. In June 2026, the UN vehicle regulation forum WP.29 adopted the first global rules for such fully driverless systems ([our report](/news/unece-first-global-rules-driverless-vehicles/)).

## What to watch

- **Tesla's European rollout** after the Commission's formal decision, and how national traffic laws limit hands-off use.
- **Updates to UN R171** that would extend hands-off driving and system-initiated manoeuvres for other carmakers.
- **Faster Level 3:** Mercedes-Benz aims to raise Drive Pilot to 130 km/h by the end of the decade.
- **China's L3 standard** in July 2027, which could bring Level 3 to many more models.

For drivers, the practical rule is simple: if the system says you must keep watching the road, it is Level 2, however much it does. Only when the manufacturer takes on the driving task, and the law allows you to look away, are you in a Level 3 car.
