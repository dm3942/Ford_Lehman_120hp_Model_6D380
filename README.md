# Ford_Lehman_120hp_Model_6D380

The Ford Lehman 120 (model 6D380) is a 6.2-litre (380 cubic inch), inline 6-cylinder, naturally aspirated marine diesel engine built on a marinized Ford 2715E industrial block. It is shown here with a Borg-Warner Velvet Drive 71C gearbox and its 1.91:1 reduction unit.

This repository holds an interactive 3D simulator of the engine that runs in a web browser. You can run it, look inside while it turns, take it apart, and click any part to find it in the engine or gearbox manual.

![The simulator running with see-through casings, showing the pistons, crankshaft, valves and gears](images/simulator-running.jpg)

## What the simulator does

- **Runs the engine.** The crankshaft, pistons, connecting rods, camshaft, valves, gears, pulleys and pumps all move together. Set the throttle from 600 to 2500 rpm, shown in slow motion, or turn the engine by hand.
- **Shows the four strokes.** A strip shows whether each cylinder is on intake, compression, power or exhaust, in the engine's firing order. Combustion, fuel, air, exhaust and gearbox oil can each be switched on or off.
- **Shifts gear.** Put the gearbox in ahead, neutral or astern. The clutch that is on lights up green, and the propeller coupling turns, stands still or reverses. The reduction unit turns it once for every 1.91 turns of the engine.
- **Opens up.** Make the casings see-through, cut the engine lengthwise or across, or pull it apart.
- **Hides parts or makes them see-through.** Right-click a part, or press and hold it on a touch screen, then choose **See through** or **Hide**. You can do the same to its whole section, or pick another part at the same spot. **Show everything again** puts it all back.
- **Comes apart in sections.** Remove or put back any of 67 sections, such as the cylinder head, sump or reduction housing, or show one on its own.
- **Identifies parts.** Click a part for its name, key, part number and manual page. You can also search all 1010 entries from the parts lists, 211 of them for the gearbox and reduction unit.

![The simulator with the engine pulled apart](images/simulator-apart.jpg)

![The right-click menu open on the reduction unit, with See through and Hide](images/simulator-menu.jpg)

![The gearbox and reduction unit cut open, showing the clutches, gears and output coupling](images/simulator-gearbox.jpg)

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
| Model | Velvet Drive 71C with 1.91:1 reduction, 10-17-000-007 or -008 |
| Ratios | 1.91 to 1 ahead and astern |
| How it works | A planetary gear set with two oil-pressure clutches, then a second gear set that slows the coupling and reverses it |
| Diesel rating | 182 hp at 3200 rpm |
| Dry weight | 145 lb |

It bolts to the flywheel housing through the transmission adaption on page B20 of the engine manual, which also holds the drive damper and oil cooler. The reduction unit is the early-production one in Figure 13 of the gearbox manual, with the parts it shares with Figure 12. Figures are from the Velvet Drive 71C and 72C manual.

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

- The gearbox was scaled from the section drawing in its manual. Its gear tooth counts, coupling bolt circle and some inside walls are estimates. The drawing doesn't show every hollow in the castings, so the model's weight doesn't match the manual's.
- The manual shows the reduction unit in exploded views only. Its ratio and parts come from the manual, but its sizes, tooth counts and inside shapes are estimates.
- The model chart in the scanned manual has the direct-drive model, 10-17-000-004, marked. Check the gearbox's ID tag before you order parts.
- The model was drawn from the manual and photos, not measured from an engine. Rod length, valve timing and hidden inner sizes are estimates, so don't make parts from it.
- Flames, fuel, air, exhaust and gearbox oil are illustrations, not a calculation of the real flow.
- How the rear lifting ring is fixed isn't confirmed. Don't use the model to plan a lift.
- Part numbers were copied from scanned manuals. Check them with your supplier before you order.

This is an independent project, not connected with Ford, Lehman or Borg-Warner.
