import { useState } from 'react';

const blogEntries = [
  {
    id: 2,
    title: 'Research: Mag-Master Four-Week Build Plan & Coil Gun Design',
    date: 'NOVEMBER 27, 2026',
    sections: [
      {
        heading: 'Project Overview & Research Question',
        tag: 'OVERVIEW',
        content: [
          {
            type: 'subheading',
            text: 'Driving Research Question',
          },
          'How can we maximize the energy efficiency and kinetic output of a coil gun by optimizing the balance between the projectile\'s magnetic material and the total number of acceleration coils?',
          {
            type: 'subheading',
            text: 'Core Design Premise',
          },
          'The demonstration is the experiment. Every shot fired in front of the audience is a data point that answers part of the question, taken under controlled conditions and compared live against the others. Nothing is "shown" that wasn\'t measured, and nothing is measured that can\'t be shown.',
          'Time Available: Four weeks (November 27 – December 24, 2026). Prepared: November 27, 2026.',
          {
            type: 'table',
            caption: 'Scope at a Glance',
            headers: ['Metric / Parameter', 'Previous Scope', 'Current Four-Week Plan'],
            rows: [
              ['Stages wired', '3 stages', '2 stages (third coil physically fitted; optional bank addition)'],
              ['Materials tested', '4 materials', '3 materials (soft iron, 416 stainless steel, 304 stainless control)'],
              ['Live comparison in demo', 'Narrative explanation only', '8 controlled live shots that directly produce the empirical answer'],
              ['Demo duration', '5 minutes of showing', '9 minutes of active, rigorous measuring'],
              ['Front-panel controls', 'Charge switch only', 'PROJECTILE rotary selector, STAGES hardware toggle, ARM / FIRE buttons'],
              ['Live display & telemetry', 'Velocity (v) and efficiency (η) text only', 'Running comparison panel with recorded-mean ghost bars, 20× magnification energy bar, and servo efficiency dial'],
              ['Shots logged in total', '60 shots', '~38 shots (18 calibration baseline + 8 rehearsal + 8 demo + reserves)'],
            ],
          },
          {
            type: 'callout',
            title: 'Pedagogical Philosophy',
            text: 'The change is not cosmetic. A demo that merely illustrates a conclusion is a magic trick; a demo in which the audience watches the comparison being made is evidence. The rig therefore has to be built so that the two independent variables can be changed quickly and honestly in front of people.',
          },
        ],
      },
      {
        heading: '1. The Demo Is the Experiment',
        tag: 'METHODOLOGY',
        content: [
          {
            type: 'subheading',
            text: '1.1 Experimental Conditions for Valid Data',
          },
          'For any live shot to count as valid scientific data, the apparatus must strictly enforce or display four immutable boundary conditions:',
          {
            type: 'table',
            caption: 'Condition Enforcement Matrix',
            headers: ['Condition', 'How the Rig Hardware / Firmware Enforces It'],
            rows: [
              ['Same stored energy every shot', 'Capacitor bank charged to exactly 48.0 ± 0.2 V, monitored by 12-bit ADC and displayed on screen; firmware refuses firing outside this tolerance window.'],
              ['Same stage timing', 'Stage-2 trigger delay calibrated in Week 2 and hardcoded/frozen in firmware; current delay value displayed on conditions status strip.'],
              ['Same projectile geometry', 'Precision 5.8 mm diameter × 20.0 mm length slugs, three per material, chamfered and cycled across firings so mechanical wear is shared equally.'],
              ['Same thermal state', 'Minimum 45-second cooldown interval between successive shots to avoid resistance drift; strictly enforced by a firmware-locked countdown timer on the display.'],
            ],
          },
          'If any of these conditions is violated, the firmware marks the shot VOID on the display and excludes it from the dataset. Saying that out loud during the demonstration is worth more than the shot itself, because it shows the audience what a controlled scientific comparison actually requires.',
          {
            type: 'subheading',
            text: '1.2 The Paired Comparison Protocol (A/B/A/B Design)',
          },
          'Because the investigation has two independent variables (projectile material and active coil count), the live protocol varies each factor systematically while holding the other constant, sequenced to eliminate thermal drift:',
          {
            type: 'table',
            caption: 'Eight-Shot Demonstration Protocol',
            headers: ['Step', 'Projectile Material', 'Coils Active', 'Experimental Purpose'],
            rows: [
              ['1', 'Soft Iron', '2 coils', 'Establishes the best-case baseline velocity and conversion efficiency.'],
              ['2', '416 Stainless', '2 coils', 'High-resistivity magnetic test: identical stage geometry and voltage, different core material.'],
              ['3', 'Soft Iron', '2 coils', 'Direct repeat of Step 1 to verify that coil temperature or circuit conditions have not drifted.'],
              ['4', '416 Stainless', '2 coils', 'Direct repeat of Step 2 to establish repeatability and confirm material variance.'],
              ['5', '304 Stainless', '2 coils', 'Experimental control: non-magnetic stainless steel. Must demonstrate zero acceleration.'],
              ['6', 'Soft Iron', '1 coil', 'Isolates the stage-count variable: identical material, but with Stage 2 disabled.'],
              ['7', 'Soft Iron', '2 coils', 'Switches back to two stages for direct marginal-gain evaluation against Step 6.'],
              ['8', 'Soft Iron', '1 coil', 'Repeat of Step 6 to verify single-coil output stability.'],
            ],
          },
          'Why alternating rather than grouping: Solenoid coils warm under high-current discharge, raising internal winding resistance over successive firings. A grouped sequence (all iron shots followed by all 416 shots) would severely confound material properties with temperature. Alternating A/B/A/B distributes thermal drift evenly across both materials, ensuring the observed delta is genuinely attributable to magnetic and electrical material properties. This paired design allows the live numbers to be trusted with only two shots each.',
          {
            type: 'list',
            items: [
              'Steps 1–4 prove the material effect at a fixed two-coil configuration.',
              'Steps 6–8 compared against 3 and 7 prove the coil-count effect at a fixed projectile material.',
              'Step 5 validates the measurement apparatus, proving that recorded acceleration is entirely electromagnetic.',
            ],
          },
          'Eight controlled shots, executed over approximately nine minutes at fifty seconds per cycle, answer the driving research question live.',
          {
            type: 'subheading',
            text: '1.3 Live Comparison Display Architecture',
          },
          'The 3.5" TFT display renders a comparative cumulative dashboard rather than just an isolated readout of the last firing:',
          {
            type: 'pre',
            caption: 'Telemetry Display Layout',
            text: `  CONDITION  48.0 V  ·  2 COILS  ·  DELAY 3.2 ms  ·  SHOT 14  
  ─────────────────────────────────────────────────────────────  
  IRON   2C    v 6.8 m/s   KE 97 mJ    η 0.90 %   ▓▓▓▓▓▓▓▓░  (mean 0.88)  
  416    2C    v 5.4 m/s   KE 60 mJ    η 0.56 %   ▓▓▓▓▓░░░░  (mean 0.55)  
  304    2C    v 0.2 m/s   KE  0 mJ    η 0.00 %   ░░░░░░░░░  (not moving)  
  IRON   1C    v 4.1 m/s   KE 35 mJ    η 0.65 %   ▓▓▓▓░░░░░  (mean 0.64)  
  ─────────────────────────────────────────────────────────────  
  ENERGY  10.8 J in  →  97 mJ out          [ magnified 20× ]`,
          },
          {
            type: 'list',
            items: [
              'Ghost Bars: The faint outline behind each bar represents the mean recorded during earlier trial runs (n=3). A live shot landing on or near this outline proves reproducibility and pre-tested calibration.',
              'Magnification Bar: Absolute electrical-to-kinetic efficiency is under 1%, rendering a 0–100% bar indistinguishable from zero. A second bar scaled 0–3% and explicitly marked "magnified 20×" visualizes material deltas without distorting scientific scale.',
              'Conditions Status Strip: Live bank voltage, active coil count, optical gate delay, and shot number remain pinned to the top of every frame, making configuration shifts transparent.',
            ],
          },
          {
            type: 'subheading',
            text: '1.4 Analogue Efficiency Meter',
          },
          'A physical servo-driven needle paired with a custom printed 0–3% dial is mounted adjacent to the digital display. Driven synchronously by the ESP32\'s computed efficiency calculation, the needle swings noticeably further for soft iron than for 416 stainless steel and remains locked until the next shot, providing a clear visual indicator readable from across the room.',
        ],
      },
      {
        heading: '2. Apparatus Built Around the Comparison',
        tag: 'APPARATUS',
        content: [
          {
            type: 'subheading',
            text: '2.1 Rig Geometry & Mechanical Dimensions',
          },
          {
            type: 'table',
            caption: 'Dimensional & Alignment Specifications',
            headers: ['Component / Parameter', 'Dimension / Specification', 'Engineering Function'],
            rows: [
              ['Baseplate', '700 × 150 × 12 mm MDF, finished in satin black', 'Rigid optical bench; pre-drilled on an 80 mm modular grid for 3 stages.'],
              ['Barrel tube', '6.0 mm ID × 8.0 mm OD × 320 mm clear acrylic', 'Low-friction, electrically non-conductive, transparent projectile guide.'],
              ['Bore axis height', '62.0 mm above benchtop', 'Optimized clearance for coil bobbins, IR gate sensors, and wiring channels.'],
              ['Coil winding length', '28.0 mm axial length', 'Solenoid field zone per acceleration stage.'],
              ['Coil outside diameter', '~24.0 mm (8 layers on 8.0 mm OD tube)', 'Wound with 1.0 mm enamelled copper magnet wire.'],
              ['Coil center positions', '120 mm, 200 mm, 280 mm from breech', 'Uniform 80.0 mm pitch between successive acceleration stages.'],
              ['Gate positions (G1–G4)', '100 mm, 180 mm, 260 mm, 340 mm', 'Infrared optical phototransistor gates positioned 20 mm before each coil.'],
              ['Gate pitch', '80.0 mm', 'Identical to coil pitch for modular velocity & transit calculations.'],
              ['Catch box', '400–550 mm mark', 'Polycarbonate enclosure lined with decelerating foam and target card slot.'],
              ['Electronics tray', '568–690 mm mark', 'Rear-mounted power regulation, capacitor banks, SCR switches, and ESP32.'],
            ],
          },
          'All three coils are wound and mounted during Week 1 to establish the complete mechanical footprint. Capacitor banks and SCRs are wired for two stages, leaving the pre-drilled third stage ready for modular connection if Week 3 validation finishes ahead of schedule.',
          {
            type: 'subheading',
            text: '2.2 Front-Panel Controls & Safety Interlocks',
          },
          {
            type: 'table',
            caption: 'Operator Control Surface',
            headers: ['Control Interface', 'Component Type', 'Functional Behavior & Interlocks'],
            rows: [
              ['PROJECTILE', '3-position heavy-duty rotary switch', 'Positions: IRON / 416 / 304. Hardware-tags the CSV log and requires the operator to declare the loaded projectile.'],
              ['STAGES', '2-position heavy-duty toggle switch', 'Positions: 1 / 2. Built as a dual-pole interlock: Pole 1 breaks Stage 2 gate drive; Pole 2 disconnects charging and shunts bank to bleeders.'],
              ['ARM', 'Guarded momentary pushbutton', 'Enables gate drive circuits; switches status tower and indicator LED to ARMED.'],
              ['FIRE', 'Red momentary industrial button', 'Initiates SCR gate pulses to enabled stages; triggers microsecond timer capture.'],
              ['CHARGE', 'Maintained toggle switch', 'Enables the 24 V → 48 V DC boost converter module.'],
            ],
          },
          'The STAGES switch provides a foolproof mechanical interlock: toggling to "1 Stage" physically isolates the Stage 2 SCR gate and shunts the Stage 2 bank across its bleeder, making a partial charge impossible. Every switch state change is logged with microsecond timestamps.',
          {
            type: 'subheading',
            text: '2.3 Visual Treatment & Presentation Elements',
          },
          {
            type: 'table',
            caption: 'Aesthetic & Demonstration Features',
            headers: ['Feature', 'Technical Specification', 'Cost (CAD)'],
            rows: [
              ['Bore illumination', '5 V high-density LED strip in a diffuser channel beneath the clear barrel', '$12'],
              ['Color-coded bobbins', 'Custom-printed coil flanges: Amber (Stage 1), Teal (Stage 2), Magenta (Stage 3)', '$6'],
              ['Stage trigger LEDs', '5 mm high-brightness LEDs that flash upon SCR gate triggering', '$3'],
              ['Status tower', 'Tri-color light (Green = SAFE, Amber = CHARGED, Red = ARMED)', '$14'],
              ['On-rig telemetry display', '3.5" SPI TFT display module with live comparison bars', '$22'],
              ['Analogue servo meter', 'Micro servo motor driving an engraved 0–3% efficiency dial', '$10'],
              ['Protective tray cover', '3 mm smoked acrylic cover enclosing capacitor banks and electronics', '$8'],
              ['Cable management', '10 mm black braided expandable sleeving over all high-current looms', '$7'],
              ['Acrylic side cheeks', 'Clear engraved acrylic support panels displaying project moniker', '$10'],
              ['Chassis finish', 'Satin black enamel baseplate with brushed aluminium brackets and M3 hardware', '$12'],
              ['Target card system', 'Slide-in paper target cards in catch box face to record physical projectile impacts', '$5'],
              ['High-speed camera mount', 'Fixed 1/4"-20 aluminium insert positioned for 240 fps smartphone macro filming', '$4'],
              ['Custom transport foam', 'CNC-cut foam inserts inside protective transport case', '$16'],
            ],
          },
          {
            type: 'subheading',
            text: '2.4 Projectile Material Matrix',
          },
          'Projectiles are machined to 5.8 mm diameter × 20.0 mm length (0.2 mm clearance within the 6.0 mm ID acrylic bore) with chamfered leading edges. Three identical slugs per material are stored in a dedicated indexed tray:',
          {
            type: 'table',
            caption: 'Magnetic & Physical Material Properties',
            headers: ['Material Specification', 'Saturation (B_sat)', 'Relative Permeability (µ_r)', 'Mass (m)', 'Experimental Role'],
            rows: [
              ['Soft Iron, Annealed', '~2.15 T', '5,000 – 10,000', '~4.2 g', 'Expected peak performer: highest saturation flux density and high permeability.'],
              ['416 Stainless Steel, Annealed', '~1.67 T', '~440 – 510', '~4.1 g', 'High-resistivity magnetic test: ~4× higher electrical resistivity (~7.0 × 10⁻⁷ Ω·m vs 1.0 × 10⁻⁷ Ω·m for iron).'],
              ['304 Stainless Steel (Austenitic)', 'None (<0.01 T)', '~1.003 (paramagnetic)', '~4.2 g', 'Negative control: virtually non-magnetic, verifies absence of non-electromagnetic propulsion.'],
            ],
          },
        ],
      },
      {
        heading: '3. Physics & Theoretical Framework',
        tag: 'PHYSICS',
        content: [
          {
            type: 'subheading',
            text: '3.1 Energy Transfer & Efficiency Formulations',
          },
          'The core physics revolves around electrical energy storage, magnetic acceleration, and mechanical kinetic conversion:',
          {
            type: 'pre',
            caption: 'Governing Equations',
            text: `  E_stored = 0.5 · C · V²
  KE       = 0.5 · m · v²
  η        = KE / E_stored`,
          },
          'Nominal Operating Parameters:',
          {
            type: 'list',
            items: [
              'Stored Electrical Energy: Bank capacitance C = 9,400 µF (two 4,700 µF units in parallel) charged to V = 48.0 V stores E_stored = 0.5 × 0.0094 × 48.0² = 10.83 Joules.',
              'Kinetic Output: A 4.2 g (0.0042 kg) soft iron slug fired at v = 6.8 m/s achieves KE = 0.5 × 0.0042 × 6.8² = 0.097 Joules (97 mJ).',
              'System Conversion Efficiency: η = 0.097 J / 10.83 J ≈ 0.90% (benchmark range for hobbyist/benchtop sub-50 V coilguns is 0.5% – 3.0%).',
            ],
          },
          'Energy Dissipation Breakdown: The remaining ~99.1% of stored electrical energy is lost primarily to ohmic heating in the coil windings (copper loss). With coil resistance R ≈ 0.25 Ω, peak discharge current approaches V / R ≈ 190 A over a discharge duration of 3 to 5 ms, dissipating nearly all energy as I²R thermal losses.',
          {
            type: 'subheading',
            text: '3.2 Multi-Stage Timing & Velocity Collapse',
          },
          'Why additional stages exhibit diminishing returns: Because a capacitor-discharge pulse has a fixed LC-governed time duration, a projectile moving at higher velocity spends significantly less transit time inside successive coils. If the slug passes the coil center while current is still decaying, the remaining magnetic field pulls backward on the projectile, causing magnetic suck-back deceleration.',
          'Published experimental literature (Kim et al., 2022) indicates that across five identical stages, velocity increments collapse rapidly (31 → 16 → 11 → 10 → 8 m/s). Furthermore, NASA multi-coil acceleration models confirm that overall efficiency improves only when each successive stage reduces its capacitance or shortens its winding length to match projectile transit velocity.',
        ],
      },
      {
        heading: '4. Circuit Topology & Firmware Architecture',
        tag: 'CIRCUITRY',
        content: [
          {
            type: 'subheading',
            text: '4.1 Power Train & Switching Topology',
          },
          'Power Architecture: A regulated 24 V DC 3 A external bench supply feeds an onboard step-up boost converter stepped to 48.0 V DC. Each stage follows an isolated chain: Boost 48 V → Charge Switch → 47 Ω 5 W inrush limiting resistor → 2 × 4,700 µF 63 V electrolytic capacitors (9,400 µF total) equipped with a permanent 1 kΩ 2 W ceramic bleeder resistor → Silicon Controlled Rectifier (SCR, 25RIA60 / S6025L rated 25 A RMS, 300 A surge) → Solenoid coil.',
          'The SCR acts as a solid-state latch: once triggered by the ESP32 via a 2N7000 MOSFET driver, it conducts until the capacitor discharge oscillates to current reversal, naturally shutting off and eliminating the risk of reverse current feedback.',
          {
            type: 'subheading',
            text: '4.2 Microcontroller Pinout & Data Acquisition',
          },
          {
            type: 'table',
            caption: 'ESP32 Hardware Pin Mapping',
            headers: ['Pin / Bus', 'Connected Hardware', 'Operational Role'],
            rows: [
              ['GPIO 34, 35, 36, 39', 'Optical Gates G1, G2, G3, G4', 'Input-only hardware pins; tied to phototransistors via external 10 kΩ pull-ups to timestamp projectile edges.'],
              ['GPIO 25, 26', 'Stage 1, Stage 2 SCR Gate Drives', 'Outputs to 2N7000 MOSFETs triggering SCR gates.'],
              ['GPIO 18, 23, 5, 19', 'Hardware SPI Bus (SCK, MOSI, CS, MISO)', 'High-speed interface to MCP3208 12-bit ADC and 3.5" TFT display.'],
              ['GPIO 32, 33, 27', 'Control Inputs (PROJECTILE, STAGES, ARM)', 'Rotary switch sensing, stage configuration status, and guarded arm button.'],
              ['GPIO 2', 'Armed Status Indicator', 'Drives external high-brightness LED and status tower.'],
              ['MCP3208 CH0, CH1', 'Stage 1 & Stage 2 Capacitor Banks', 'Monitors bank voltage via precision 100:1 voltage dividers.'],
              ['MCP3208 CH2', 'Stage 3 Capacitor Bank', 'Reserved spare analog channel for modular 3rd stage.'],
            ],
          },
          {
            type: 'subheading',
            text: '4.3 Firmware Finite State Machine (FSM)',
          },
          {
            type: 'pre',
            caption: 'State Progression Flow',
            text: `  IDLE ──> CHARGE ──> ARMED ──> FIRE ──> CAPTURE ──> COMPUTE ──> COOLDOWN ──> SAFE
   │         │          │        │         │           │           │          │
  Standby  Hold for   Guarded  Trigger  Timestamp   v, KE, η;   45-second    Bleed
           48.0±0.2V  Button    SCRs    G1–G4       Write SD;   Countdown    Check
                                                    Update UI`,
          },
          'Telemetry Logging: Data is written directly to a FAT32-formatted microSD module over SPI. Operating independently of a host laptop guarantees zero risk of OS driver hangs or communication timeouts during a live demonstration.',
        ],
      },
      {
        heading: '5. Materials, Procurement & Budget',
        tag: 'BILL OF MATERIALS',
        content: [
          'Budget projections are in Canadian Dollars (CAD), sourced locally from Sayal Electronics, Digi-Key Canada, and retail hardware vendors:',
          {
            type: 'table',
            caption: 'Electronics & Power Hardware ($230 CAD)',
            headers: ['Component', 'Specification', 'Qty', 'Est. Cost (CAD)'],
            rows: [
              ['ESP32 Development Board', '38-pin NodeMCU dual-core', '1', '$12'],
              ['MCP3208 ADC', '12-bit 8-channel SPI', '2', '$12'],
              ['MicroSD SPI Module', 'Standard breakout board', '1', '$6'],
              ['DC-DC Boost Converter', '24 V to 48 V adjustable, 3 A', '1', '$16'],
              ['AC/DC Power Supply', '24 V DC 3 A regulated adapter', '1', '$16'],
              ['Electrolytic Capacitors', '4,700 µF 63 V snap-in, low ESR', '8', '$36'],
              ['SCR Thyristors', '25RIA60 / S6025L 25 A 600 V', '3', '$24'],
              ['MOSFET Drivers', '2N7000 N-channel TO-92', '10', '$4'],
              ['Passive Component Kit', '1/4 W 1% metal film assortment', '1', '$10'],
              ['Power Resistors', '47 Ω 5 W ceramic, 1 kΩ 2 W ceramic', '6', '$8'],
              ['Diodes & Decoupling', '3.3 V Zeners, 100 nF ceramic caps', 'Assorted', '$6'],
              ['Prototyping Board', 'Double-sided Veroboard + pin headers', '2', '$8'],
              ['Screw Terminal Blocks', '5.0 mm pitch, 2-pin / 3-pin', '6', '$6'],
              ['Silicone Hookup Wire', '12 AWG high-strand copper (2 m red/black)', '1 pk', '$12'],
              ['Signal Wiring', '22 AWG solid core jumper wire (2 m)', '1 pk', '$5'],
              ['Fuses & Inline Holders', '3 A fast-blow fuses + holders', '4', '$8'],
              ['Toggle Switches', 'SPST 6 A 125 V heavy-duty', '3', '$8'],
              ['Pushbutton Switches', 'Momentary tactile buttons (Arm/Fire)', '2', '$4'],
              ['Safety Banana Jacks', 'Chassis-mount 4 mm isolated', '4', '$6'],
              ['Heat Shrink Tubing', 'Polyolefin assortment 2:1 shrink', '1 pk', '$6'],
            ],
          },
          {
            type: 'table',
            caption: 'Mechanical, Coils, Projectiles & Safety Hardware ($236 CAD)',
            headers: ['Subsystem', 'Key Items & Specifications', 'Est. Cost (CAD)'],
            rows: [
              ['Mechanical Chassis ($52)', 'MDF baseplate (700×150×12 mm), aluminium angle, clear acrylic barrel (6×8 mm), 3D-printed bobbins/brackets, M3/M4 fasteners, rubber feet.', '$52'],
              ['Coils & Projectiles ($87)', '1.0 mm enamelled copper wire (500 g spool), Kapton tape, 5-minute epoxy, 60/40 solder, precision rods (Soft iron, 416 stainless, 304 stainless, 6×300 mm ea).', '$87'],
              ['Sensing & Safety ($97)', '940 nm IR LEDs & phototransistors (8 pairs), 3 mm acrylic safety shield, padded catch box, polycarbonate safety glasses (3 pairs), tri-color status tower, discharge probe stick.', '$97'],
            ],
          },
          {
            type: 'table',
            caption: 'Demonstration & Visual Polish ($144 CAD)',
            headers: ['Item Description', 'Visual / Functional Contribution', 'Est. Cost (CAD)'],
            rows: [
              ['Bore LED diffuser & strip', 'Edge-lit 5 V illumination channel highlighting projectile launch in tube', '$12'],
              ['Multi-color bobbin bobbins', 'Custom color-coded coil flanges (Amber, Teal, Magenta)', '$6'],
              ['3.5" TFT SPI Display Module', 'Renders telemetry graphs, ghost bars, and operating condition strip', '$22'],
              ['Servo-driven efficiency dial', 'Mechanical needle moving across custom printed 0–3% dial', '$10'],
              ['Protective smoked acrylic cover', '3 mm tinted cover enclosing high-voltage circuitry', '$8'],
              ['Braided wire loom sleeving', '10 mm expandable black braid organizing high-current conductors', '$7'],
              ['Acrylic side cheeks & brackets', 'Clear engraved chassis supports with project branding', '$10'],
              ['Target card recording system', 'Slotted index cards capturing physical impact points in catch box', '$5'],
              ['High-speed smartphone mount', 'Rigid 1/4"-20 aluminium bracket aligned for 240 fps macro footage', '$4'],
              ['Custom foam transport insert', 'Protective storage case lining for components and projectile trays', '$16'],
              ['Chassis paint & hardware polish', 'Satin black enamel, counterbored M3 stainless fasteners', '$12'],
            ],
          },
          {
            type: 'callout',
            title: 'Total Budget & Contingency',
            text: 'Estimated Grand Total: ~$610 CAD (comprising ~$45 in spare hardware and ~$144 in demonstration presentation). If budget cuts are required: eliminate transport case foam (−$16), side cheeks (−$10), smoked cover (−$8), and freeze strictly at two stages (−$20). The display, servo meter, discharge stick, bleed resistors, and STAGES interlock are safety-critical and must never be cut.',
          },
        ],
      },
      {
        heading: '6. Live Demonstration Run Sheet',
        tag: 'EXECUTION',
        content: [
          'Nine minutes, eight shots, one unambiguous empirical answer:',
          {
            type: 'table',
            caption: 'Minute-by-Minute Run Sheet',
            headers: ['Time Window', 'Demonstration Action', 'Audience Observation & Telemetry Feedback'],
            rows: [
              ['0:00 – 0:45', 'Frame research question; present projectile tray and 3-coil rig', 'Audience sees independent variables physically manifested before firing.'],
              ['0:45 – 1:40', 'Shot 1: Soft Iron, 2 coils active', 'Display shows v ≈ 6.8 m/s, η ≈ 0.90%; live bar lands cleanly on pre-recorded ghost mean.'],
              ['1:40 – 2:35', 'Shot 2: 416 Stainless, 2 coils active', 'Telemetry bar is visibly shorter (v ≈ 5.4 m/s, η ≈ 0.56%) at identical voltage and coil count.'],
              ['2:35 – 2:50', 'Swap back to Iron; explain A/B/A/B paired protocol', 'Audience is shown how alternating order eliminates temperature and resistance drift.'],
              ['2:50 – 3:45', 'Shot 3: Soft Iron, 2 coils active', 'Repeatability proven: telemetry bar returns to baseline, matching Shot 1 within error.'],
              ['3:45 – 4:40', 'Shot 4: 416 Stainless, 2 coils active', 'Confirms performance delta is an intrinsic material difference, not a statistical fluke.'],
              ['4:40 – 5:30', 'Shot 5: 304 Stainless control, 2 coils', 'Slug does not accelerate (v ≈ 0.0 m/s); proves measurement mechanism is purely magnetic.'],
              ['5:30 – 6:25', 'Flip STAGES switch to 1; Shot 6: Iron, 1 coil', 'Single stage produces lower velocity (v ≈ 4.1 m/s, η ≈ 0.65%).'],
              ['6:25 – 7:20', 'Flip STAGES back to 2; Shot 7: Iron, 2 coils', 'Direct marginal-gain measurement: Stage 2 adds Δv ≈ 2.7 m/s (less than Stage 1\'s 4.1 m/s).'],
              ['7:20 – 8:10', 'Shot 8: Iron, 1 coil', 'Confirms single-coil baseline repeatability.'],
              ['8:10 – 9:00', 'Read final conclusion directly from display panel', 'Efficiency peaks earlier than kinetic output; optimal coil count depends on objective.'],
            ],
          },
          {
            type: 'callout',
            title: 'Protocol Rules & Contingency Plan',
            text: 'Invalid-Shot Rule: If capacitor voltage deviates beyond 48.0 ± 0.2 V or the 45-second thermal cooldown is cut short, the display flags the shot as VOID and it is re-fired. Equipment redundancy includes spare SCRs, gate sensors, fuses, pre-machined projectile sets, and a printed summary card with backup 240 fps video footage in case of catastrophic component failure.',
          },
        ],
      },
      {
        heading: '7. Analysis, Expected Findings & Limitations',
        tag: 'ANALYSIS',
        content: [
          {
            type: 'subheading',
            text: 'Anticipated Empirical Conclusions',
          },
          {
            type: 'list',
            items: [
              'Material Performance Gap: Soft iron achieves superior muzzle velocity and efficiency compared to 416 stainless steel. The report will contrast this delta against theoretical saturation differences (2.15 T vs 1.67 T) to determine the magnitude of eddy-current braking in lower-resistivity iron.',
              'Coil-Count Marginal Diminishing Returns: Coil 2 delivers a smaller incremental kinetic energy boost (ΔKE) than Coil 1 due to the projectile\'s increased entry velocity and shorter coil transit time.',
              'Control Baseline Validation: 304 stainless steel registers negligible motion, confirming the absence of mechanical stiction release or pneumatic propulsion.',
              'System Optimization Tradeoff: Electrical-to-kinetic conversion efficiency peaks at a lower coil count than absolute kinetic output, demonstrating that "optimal" design depends entirely on whether energy conservation or raw muzzle speed is prioritized.',
            ],
          },
          {
            type: 'subheading',
            text: 'Threats to Validity & Experimental Limitations',
          },
          'The investigation explicitly acknowledges its design boundaries: two stages cannot resolve the continuous velocity-dependent material interaction curves; live sample size is compact (n=2 live per condition, cross-referenced against n=3 calibration means); and electrolytic capacitor tolerance (±20%) represents the dominant source of systematic experimental uncertainty.',
        ],
      },
      {
        heading: '8. Safety Protocols, Risk Mitigation & Legal Compliance',
        tag: 'SAFETY & LEGAL',
        content: [
          {
            type: 'subheading',
            text: 'Risk Assessment & Mitigation Matrix',
          },
          {
            type: 'table',
            caption: 'Identified Hazards & Engineering Safeguards',
            headers: ['Potential Failure Mode', 'Preventative Engineering / Procedural Safeguard'],
            rows: [
              ['Live shot deviates from predicted mean', 'Firmware VOID protocol announced upfront; pre-recorded calibration dataset and 240 fps video available as verifiable backup.'],
              ['Projectile accidentally misloaded', 'Color-coded trailing ends on slugs; 3-position rotary switch requires operator to confirm loaded material before arming.'],
              ['Stage selector leaves Stage 2 partially live', 'Dual-pole hardware switch physically breaks gate trigger circuit while simultaneously grounding capacitor bank across bleeder resistor.'],
              ['Solenoid coils overheat during run', 'Firmware enforces strict 45-second lockout between discharges; A/B/A/B alternating test sequence distributes thermal drift equally.'],
              ['Digital display freezes during demo', 'Secondary analogue servo meter and physical target cards provide redundant visual confirmation.'],
              ['Stage 3 development runs behind schedule', 'Rig is fully operational as a two-stage system; Stage 3 coil remains mounted as a passive visual fixture.'],
            ],
          },
          {
            type: 'subheading',
            text: 'Canadian Firearm Classification Compliance',
          },
          'Under the Criminal Code of Canada and RCMP Firearms Program guidelines, a barreled device is not classified as a firearm if it is designed for a muzzle velocity of ≤ 152.4 m/s (500 fps) and a muzzle energy of ≤ 5.70 Joules (4.2 ft-lbs). Devices exceeding both thresholds constitute regulated firearms, and homemade fabrication of such items is strictly prohibited under Public Safety Canada regulations.',
          {
            type: 'callout',
            title: 'Rig Operating Safety Ceiling',
            text: 'Design Limits: Maximum velocity v ≤ 30.0 m/s and maximum kinetic energy KE ≤ 1.90 Joules for a 4.2 g slug. This guarantees a 3× safety margin on kinetic energy and a 5× safety margin on muzzle velocity relative to statutory thresholds.',
          },
          {
            type: 'subheading',
            text: 'High-Current Electrical & Institutional Safety',
          },
          {
            type: 'list',
            items: [
              '48 V DC maximum potential — completely isolated from AC mains power on the test bench.',
              'Permanent 1 kΩ 2 W ceramic bleeder resistors soldered directly across all capacitor terminals to guarantee autonomous passive discharge.',
              '100 Ω 10 W grounded discharge probe stick visually checked across capacitor terminals prior to any human contact.',
              'Independent charge and fire switches; trigger signals physically severed until guarded ARM button is engaged.',
              'Polycarbonate safety glasses mandatory for all personnel; heavy-duty acrylic catch box with decelerating foam backstop absorbs all projectile kinetic energy.',
              'Written teacher authorization and signed SPH4U laboratory safety agreement secured prior to project commencement.',
            ],
          },
        ],
      },
      {
        heading: '9. Academic Context & References',
        tag: 'REFERENCES',
        content: [
          {
            type: 'subheading',
            text: 'Curriculum & Institutional Framework',
          },
          'This investigation aligns with Ontario Grade 12 Physics (SPH4U) Strand C1.1, which tasks students with analyzing and proposing engineering improvements to technologies through the application of energy transformation and momentum conservation principles.',
          {
            type: 'subheading',
            text: 'Primary Literature & Technical References',
          },
          {
            type: 'links',
            links: [
              {
                title: 'Kim et al. (2022) — Solenoid Coil & Capacitor Design for Multi-Stage Coilguns',
                url: 'https://jkspe.or.kr/journal/view.php?doi=10.7736/JKSPE.022.048',
              },
              {
                title: 'NASA NTRS — Multi-Coil Electromagnetic Acceleration Model',
                url: 'https://ntrs.nasa.gov/api/citations/20190000731/downloads/20190000731.pdf',
              },
              {
                title: 'Extrica — Design & Experiments of Multi-Stage Coilgun System',
                url: 'https://www.extrica.com/article/16615',
              },
              {
                title: 'Holzgrafe et al. — Effect of Projectile Design on Coilgun Performance',
                url: 'https://www.scribd.com/document/260159821/Coil-Gun',
              },
              {
                title: 'FieldP — Soft Magnetic Material Properties (B_sat, µ_r)',
                url: 'https://www.fieldp.com/documents/magneticproperties.html',
              },
              {
                title: 'University of Mustansiriyah — Electrical & Magnetic Properties of Ferrous Alloys',
                url: 'https://uomustansiriyah.edu.iq/media/lectures/9/9_2019_02_18!01_20_52_AM.pdf',
              },
              {
                title: 'Coilgun Systems Design Guide & Efficiency Budgets',
                url: 'https://neuro-psycho-group.github.io/Coilgun/',
              },
              {
                title: 'Wikipedia — Coilgun Physics & Electromagnetic Propulsion',
                url: 'https://en.wikipedia.org/wiki/Coilgun',
              },
              {
                title: 'RCMP — Firearms Classifications & Statutory Limits in Canada',
                url: 'https://www.rcmp.ca/en/firearms/classes-firearms/classes-firearms-canada',
              },
              {
                title: 'Public Safety Canada — Prohibited Devices & Manufacturing Guidelines',
                url: 'https://www.publicsafety.gc.ca/cnt/trnsprnc/brfng-mtrls/prlmntry-bndrs/20240220/13-en.aspx',
              },
              {
                title: 'Toronto District School Board — SPH4U Physics Course Outline',
                url: 'https://schoolweb.tdsb.on.ca/Portals/foresthill/docs/SPH4U%20Course%20Outline%202022.pdf',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 1,
    title: 'My Passions',
    date: 'OCTOBER 6, 2026',
    sections: [
      {
        heading: 'Film Photography',
        tag: 'OPTICS',
        content: [
          'A passion I have is film photography. I first got interested in it after my chemistry summative about how the chemical reaction in film cameras work. I now own a film camera and plan to make one myself for this Physics Passion Project. Outside of film photography, I also enjoy digital photography, and take lots of photos of daily life and special moments.',
        ],
      },
      {
        heading: 'Trebuchet',
        tag: 'MECHANICS',
        content: [
          'I enjoy learning lots about history, specifically the Middle ages and Renaissance periods. I particularly enjoy learning about war. Something I am learning about right now is the Siege of Stirling Castle during the Scottish War of Independence. During this siege the largest trebuchet ever built, called the Warwolf Trebuchet, was used. I plan to make a scaled down replica of the Warwolf Trebuchet for my Physics Passion Project.',
        ],
      },
      {
        heading: 'Tuned Mass Damper',
        tag: 'DYNAMICS',
        content: [
          'Recently, I have gotten very interested in architecture and skyscrapers. A common problem that skyscrapers face is high wind loads and earthquake risks. For example, the CN tower uses an over 700 ton tuned mass damper primarily to combat winds. For my Physics Passion Project, I plan to make a tower with a tuned mass damper, and one without, allowing me to display the effect that it has on winds.',
        ],
      },
      {
        heading: 'Servo Butterfly',
        tag: 'ROBOTICS',
        content: [
          'I am the Director of Governance and Operations for the robotics team at the school, and am in my 4th year on the team. Naturally, with this, I am very interested in robotics. On Instagram Reels, I saw someone who made a butterfly, and its wings flapped using servo motors. I thought this was very cool, and thought I could make it for my Physics Passion Project.',
        ],
      },
    ],
  },
];

const Blog = () => {
  // Default to the latest research entry
  const [expandedEntry, setExpandedEntry] = useState(2);

  const toggleEntry = (id) => {
    setExpandedEntry(expandedEntry === id ? null : id);
  };

  const renderContentItem = (item, idx) => {
    if (typeof item === 'string') {
      return (
        <p key={idx} className="text-sm text-ink/70 leading-relaxed">
          {item}
        </p>
      );
    }

    if (item.type === 'subheading') {
      return (
        <h4
          key={idx}
          className="text-sm font-bold uppercase tracking-terminal text-ink pt-3 pb-1 border-b border-dotted border-structure/60"
        >
          {item.text}
        </h4>
      );
    }

    if (item.type === 'callout') {
      return (
        <div
          key={idx}
          className="border-l-2 border-ink pl-4 py-2 my-3 bg-ink/[0.03]"
        >
          {item.title && (
            <div className="text-xs font-bold uppercase tracking-terminal text-ink mb-1">
              [ {item.title} ]
            </div>
          )}
          <p className="text-sm text-ink/80 italic leading-relaxed">{item.text}</p>
        </div>
      );
    }

    if (item.type === 'list') {
      return (
        <ul key={idx} className="space-y-2 my-3 pl-1">
          {item.items.map((li, lIdx) => (
            <li
              key={lIdx}
              className="text-sm text-ink/70 leading-relaxed flex items-start gap-2"
            >
              <span className="text-ink/40 select-none font-bold">›</span>
              <span>{li}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (item.type === 'pre') {
      return (
        <div
          key={idx}
          className="my-3 border border-structure bg-ink/[0.04] p-4 overflow-x-auto"
        >
          {item.caption && (
            <div className="text-xs uppercase tracking-terminal text-ink/50 mb-2">
              [ {item.caption} ]
            </div>
          )}
          <pre className="font-mono text-xs leading-relaxed text-ink whitespace-pre">
            {item.text}
          </pre>
        </div>
      );
    }

    if (item.type === 'table') {
      return (
        <div key={idx} className="my-4 overflow-x-auto border border-structure">
          {item.caption && (
            <div className="px-3 py-2 text-xs uppercase tracking-terminal text-ink/60 bg-ink/5 border-b border-structure font-semibold">
              [ {item.caption} ]
            </div>
          )}
          <table className="w-full text-xs text-left min-w-[500px]">
            <thead>
              <tr className="border-b border-structure bg-ink/5">
                {item.headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className={`p-3 uppercase tracking-terminal text-ink font-semibold ${
                      hIdx > 0 ? 'border-l border-dotted border-structure' : ''
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={rIdx > 0 ? 'border-t border-dotted border-structure' : ''}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`p-3 text-ink/80 align-top leading-relaxed ${
                        cIdx > 0 ? 'border-l border-dotted border-structure' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (item.type === 'links') {
      return (
        <div key={idx} className="space-y-2.5 my-3">
          {item.links.map((link, lIdx) => (
            <div
              key={lIdx}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 text-xs"
            >
              <span className="text-ink font-semibold uppercase tracking-terminal shrink-0">
                {link.title}:
              </span>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/60 hover:text-ink hover:underline break-all"
              >
                {link.url}
              </a>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-start py-16 px-6">
      <h1 className="text-2xl md:text-3xl font-bold text-ink uppercase tracking-terminal mb-12 text-center">
        [ BLOG ]
      </h1>

      <div className="max-w-4xl w-full space-y-12">
        {blogEntries.map((entry) => (
          <article key={entry.id} className="border border-structure">
            {/* Entry Header */}
            <button
              onClick={() => toggleEntry(entry.id)}
              className="w-full flex items-center justify-between p-6 hover:bg-ink hover:text-invert transition-none group text-left"
            >
              <div>
                <span className="text-xs uppercase tracking-terminal text-ink/50 group-hover:text-invert/50 block mb-1">
                  [ {entry.date} ]
                </span>
                <h2 className="text-lg font-bold uppercase tracking-terminal text-ink group-hover:text-invert">
                  {entry.title}
                </h2>
              </div>
              <span className="text-sm font-semibold uppercase tracking-terminal text-ink group-hover:text-invert shrink-0 ml-4">
                {expandedEntry === entry.id ? '[ − ]' : '[ + ]'}
              </span>
            </button>

            {/* Expanded Content */}
            {expandedEntry === entry.id && (
              <div className="border-t border-dotted border-structure">
                {entry.sections.map((section, idx) => (
                  <div
                    key={idx}
                    className={idx > 0 ? 'border-t border-dotted border-structure' : ''}
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs uppercase tracking-terminal text-ink/50">
                          [ {section.tag} ]
                        </span>
                        <div className="flex-grow border-t border-dotted border-structure"></div>
                      </div>
                      <h3 className="text-base font-bold uppercase tracking-terminal text-ink mb-4">
                        {section.heading}
                      </h3>
                      <div className="space-y-4">
                        {section.content.map((item, pIdx) =>
                          renderContentItem(item, pIdx)
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
};

export default Blog;
