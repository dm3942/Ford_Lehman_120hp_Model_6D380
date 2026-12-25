# Ford_Lehman_120hp_Model_6D380

The Ford Lehman 120 (model 6D380) is a 6.2-litre (380 cubic inch), inline 6-cylinder, naturally aspirated marine diesel engine built on a marinized Ford 2715E industrial block. It is shown here with a Borg-Warner Velvet Drive 71C gearbox.

This repository holds an interactive 3D simulator of the engine that runs in a web browser. You can run it, look inside while it turns, take it apart, and click any part to find it in the engine or gearbox manual.

![The simulator running with see-through casings, showing the pistons, crankshaft, valves and gears](images/simulator-running.jpg)

## What the simulator does

- **Runs the engine.** The crankshaft, pistons, connecting rods, camshaft, valves, gears, pulleys and pumps all move together. Set the throttle from 600 to 2500 rpm, shown in slow motion, or turn the engine by hand.
- **Shows the four strokes.** A strip shows whether each cylinder is on intake, compression, power or exhaust, in the engine's firing order. Combustion, fuel, air, exhaust and gearbox oil can each be switched on or off.
- **Shifts gear.** Put the gearbox in ahead, neutral or astern. The clutch that is on lights up green, and the propeller coupling turns with the engine, stands still or turns backward.
- **Opens up.** Make the casings see-through, cut the engine lengthwise or across, or pull it apart.
- **Comes apart in sections.** Remove or put back any of 61 sections, such as the cylinder head, sump or gearbox case, or show one on its own.
- **Identifies parts.** Click a part for its name, key, part number and manual page. You can also search all 937 entries from the parts lists, 138 of them for the gearbox.

![The simulator with the engine pulled apart](images/simulator-apart.jpg)

![The gearbox cut open, showing the clutches, planet gears and output coupling](images/simulator-gearbox.jpg)

## Run it

The page has to come from a web server, so opening `index.html` directly won't work. With [Python](https://www.python.org/) installed, run this in the folder you downloaded:

```
python -m http.server 8000
```

Then open <http://localhost:8000/>. You need an internet connection, because the page loads the [three.js](https://threejs.org/) 3D library and its fonts from the web.

To put it online for free, turn on GitHub Pages for this repository: **Settings > Pages**, then the `main` branch and the `/ (root)` folder. The `index.html` there opens the simulator.

## The engine

| | |
|---|---|
| Type | Four-stroke, overhead valve, direct injection diesel |
| Bore and stroke | 4.22 x 4.52 in |
| Capacity | 380 cu in (6220 cc) |
| Power | 120 bhp at 2500 rpm (114.5 bhp continuous) |
| Torque | 280 lb-ft at 1600 rpm |
| Compression ratio | 16 to 1 |
| Firing order | 1-5-3-6-2-4 |
| Cooling | Fresh water, through a sea water heat exchanger |
| Weight | 1092 lb without transmission |

Figures are from the specifications page of the operator's manual.

## The gearbox

| | |
|---|---|
| Model | Velvet Drive 71C, direct drive, 10-17-000-004 |
| Ratios | 1 to 1 ahead and astern |
| How it works | A planetary gear set with two oil-pressure clutches |
| Diesel rating | 182 hp at 3200 rpm |
| Dry weight | 95 lb |

It bolts to the flywheel housing through the transmission adaption on page B20 of the engine manual, which also holds the drive damper and oil cooler. Figures are from the Velvet Drive 71C and 72C manual.

## Photos

These photos of real engines were used as a reference for the model.

**Starboard side**, with the injection pump, fuel filters and oil cooler

![Starboard side of a red Ford Lehman 120](Lehman%20Ford%206D380%204.jpg)

**Port side**, with the alternator, air filter, starter and water-cooled manifold

![Port side of a red Ford Lehman 120](Lehman%20Ford%206D380%202.jpg)

**Front and port side**, on a stand with lifting chains attached

![A Ford Lehman 120 on a steel stand](Lehman%20Ford%206D380%203.jpg)

**Cylinder block**, with all six pistons fitted

![Top of the bare cylinder block showing six pistons](Lehman%20Ford%206D380%20cylinder%20block.jpg)

**Simms Minimec injection pump**, with its drive gear and six injectors

![Injection pump and six injectors on bubble wrap](Lehman%20Ford%206D380%20injector%20pump.jpg)

## Limits

- The gearbox was scaled from the section drawing in its manual. Its gear tooth counts, coupling bolt circle and some inside walls are estimates. The model comes out about 23 lb heavier than the manual's 95 lb, because the drawing doesn't show every hollow in the castings.
- The model was drawn from the manual and photos, not measured from an engine. Rod length, valve timing and hidden inner sizes are estimates, so don't make parts from it.
- Flames, fuel, air, exhaust and gearbox oil are illustrations, not a calculation of the real flow.
- How the rear lifting ring is fixed isn't confirmed. Don't use the model to plan a lift.
- Part numbers were copied from scanned manuals. Check them with your supplier before you order.

This is an independent project, not connected with Ford, Lehman or Borg-Warner.
