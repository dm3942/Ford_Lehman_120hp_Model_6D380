// Parts lists transcribed from the Lehman "Operators Manual and Parts Identification" (4C61J, June 1986).
// Row format:  key | engines | qty | maker | part number | description | note
//   engines: E=242 4cyl  F=363 6cyl  G=254 4cyl  H=380 6cyl (the Lehman 120 / 6D380)  I=363 turbo  ALL=every engine
//   gearbox lists: DD=direct drive only  RED=other reductions  CUR=current-production 1.91:1  188=1.88:1  72C=model 72C
//   qty "4/6" is printed that way in the manual: four-cylinder / six-cylinder.
//   A key starting with * has no key number in the manual (printed as an asterisk or left blank).
// fit: 'std' fitted to the 120, 'opt' optional kit, 'alt' alternative to a fitted part, 'no' other engines only, 'doc' not hardware
const MAKERS = { F: 'Ford Motor Company', T: 'Jabsco Pump Company', L: 'Lehman Power Corporation', P: 'Paragon Gear Works', S: 'Simms or CAV (Jos. Lucas Co.)', W: 'Warner Gear', BY: 'Motorola, Inc.', M: 'Motorola' };

const PLATES = [
{ id: 'block', page: 'A3', title: 'Cylinder block and timing cover', fit: 'std', rows: `
1|E|1|F|1460397|Block, engine|Order new sump-to-oil-pump tube and 1426698 seal with this part.
1|F|1|F|1460401|Block, engine|Order new sump-to-oil-pump tube and 1426698 seal with this part.
1|G|1|F|1468409|Block, engine
1|H|1|F|1447612|Block, engine
1|I|1|F|1527930|Block, engine
1|E|1|F|1463880|Cylinder assembly, with crankshaft and pistons
1|F|1|F|1460404|Cylinder assembly, with crankshaft and pistons|Order new sump-to-oil-pump tube and 1426698 seal with this part.
1|G|1|F|1605072|Cylinder assembly, with crankshaft and pistons
1|H|1|F|6073183|Cylinder assembly, with crankshaft and pistons
1|I|1|F|1599335|Cylinder assembly, with crankshaft and pistons
2|ALL|1|F|1788785|Sleeve, front, standard (2/65-1/68)
2|ALL|1|F|1746786|Sleeve, front, .020" oversize (2/65-1/68)
2|ALL|1|F|1419959|Sleeve, front, standard (1/68-up)
2|ALL|1|F|1419960|Sleeve, front, .020" oversize (1/68-up)
3|EG|1|F|1463786|Top engine overhaul gasket kit
3|EG|1|F|1428990|Sump gasket kit
3|EG|1|F|1579279|Miscellaneous gasket kit
3|F|1|F|1444135|Top engine overhaul gasket kit
3|F|1|F|1428991|Sump gasket kit
3|F|1|F|1579279|Miscellaneous gasket kit
3|H|1|F|1575292|Top engine overhaul gasket kit
3|H|1|F|1428991|Sump gasket kit
3|H|1|F|1579279|Miscellaneous gasket kit
3|I|1|F|1575293|Top engine overhaul gasket kit
3|I|1|F|1428991|Sump gasket kit
3|I|1|F|1579279|Miscellaneous gasket kit
4|ALL|1|F|1789547|Seal, oil feed (2/65-3/68)|Both key 4 seals are included in the key 3 gasket kits.
4|ALL|1|F|1426698|Seal, oil feed (3/68-up)|Yellow identification mark. Both key 4 seals are included in the key 3 gasket kits.
5|ALL|1|F|116388-ES|Dowel, .516" dia.
6|ALL|1|F|1790651|Dowel, .392" dia.
7|ALL|1|F|6113977|Housing, timing gear
7A|ALL|1|F|1789541|Plug, cup type, 3/8"
*housing-bolt|ALL|6|L|0E303-C|Bolt, 3/8-16 x 1 1/4 (timing gear housing)
*housing-bolt-short|ALL|1|F|1715827|Bolt, 3/8-16 x 7/8 (timing gear housing)
*housing-washer|ALL|7|L|0C41|Lockwasher, 3/8 (timing gear housing)
8|ALL|1|F|6059086|Gasket, timing gear housing
9|ALL|1|F|1582837|Cover, timing gear housing
10|ALL|1|F|6062635|Seal, front oil
11|ALL|1|F|1789834|Gasket, housing to block
12|ALL|2|F|1789945|Bolt, housing to bearing cap
13|ALL|18|L|0C31|Lockwasher, 5/16"
14|ALL|18|F|1583040|Bolt, 5/16-18 x 1/2
15|EF|4/6|F|1787897|Liner, cylinder
15|I|6|F|1526012|Liner, cylinder, grade 1|Turbo liners and pistons are marked 1 or 2 by skirt clearance.
15|I|6|F|1526010|Liner, cylinder, grade 2|Turbo liners and pistons are marked 1 or 2 by skirt clearance.
16|ALL|2|F|1401461|Stud, timing gear housing
17|ALL|1|F|1789436|Gasket, fuel pump
18|ALL|1|L|2D29|Gasket, oil take-off
*drain-spigot|ALL|1|F|1703827|Petcock, block drain (spigot type)
*drain-tee|ALL|1|L|3J2|Petcock, block drain (tee handle type)
*plug-1672|ALL|2/4|F|1716356|Plug, expansion, 1.672"
*plug-2732|ALL|AR|F|6048527|Plug, expansion, 2 7/32"
*plug-rear|ALL|AR|F|1761991|Plug, rear, 2 13/64"
*plug-tach|ALL|AR|F|1561836|Plug, tachometer take-off, 1 1/16"
*plug-gallery|ALL|1|F|1788927|Plug, oil gallery, .594"
19|ALL|1|F|1702961|Timing marker (not used on all models)
70|ALL|AR|F|1788928|Plug, cam bore, 2 21/64"
70|ALL|AR|F|6048528|Plug, cam bore, 2.203"` },

{ id: 'head', page: 'A5', title: 'Cylinder head', fit: 'std', rows: `
23|ALL|4/6|F|6087437|Stud, manifold to head
24|ALL|1|F|1541317|Gasket, tank to cylinder head
24|I|1|F|6002351|Gasket, thermostat housing|Must be used with thermostat housing part 752.
25|EFGH|1|F|1595156|Thermostat, 172 F
25|EFGH|1|F|6071840|Thermostat, 178 F
26|ALL|17/25|F|1415284|Bolt, cylinder head
26|I|25|F|6071840|Bolt, cylinder head|Bolt with integral washer, not interchangeable with other bolts. The manual prints the same number here as for the 178 F thermostat, so check before ordering.
27|EG|1|F|6100889|Head, cylinder
27|FH|1|F|1599146|Head, cylinder
27|I|1|F|1599147|Head, cylinder
28|EG|1|F|1762246|Gasket, rocker cover
28|FHI|1|F|1762293|Gasket, rocker cover
29|ALL|7/8|F|1568855|Screw, rocker cover
30|EG|1|F|6090236|Cover, rocker
30|FHI|1|F|6090237|Cover, rocker
31|ALL|1|F|6071651|Cap, oil fill
32|F|1|F|1564186|Gasket, cylinder head
32|EG|1|F|1564187|Gasket, cylinder head
32|HI|1|F|1574857|Gasket, cylinder head|See also key 3 gasket kits.
33|ALL|1|F|1548074|Emission valve
33A|ALL|1|F|1408907|Clamp, emission valve
34|ALL|2|L|0D10|Stud, tank mounting
*tank-washer|ALL|2|L|0C31|Lockwasher, 5/16" (tank mounting)
*tank-nut|ALL|2|L|0B25|Nut, 5/16-24 (tank mounting)
35|ALL|1|F|1716356|Plug, cylinder head, rear, 1.672"` },

{ id: 'crank', page: 'A6', title: 'Crankshaft, camshaft, pistons and bearings', fit: 'std', rows: `
40|EG|1|F|6106523|Crankshaft
40|FH|1|F|1535814|Crankshaft
40|I|1|F|1512271|Crankshaft
41|ALL|1|F|1754741|Bearing cap, front main
45|EG|1|F|1582109|Kit, main bearing, standard ID, standard OD|Each kit is a full set of main bearings.
45|EG|1|F|1473045|Kit, main bearing, .010" undersize ID, standard OD|Each kit is a full set of main bearings.
45|EG|1|F|1473046|Kit, main bearing, .020" undersize, standard OD|Each kit is a full set of main bearings.
45|EG|1|F|1473047|Kit, main bearing, .030" undersize ID, standard OD|Each kit is a full set of main bearings.
45|EG|1|F|1473016|Kit, main bearing, .040" undersize ID, standard OD|Each kit is a full set of main bearings.
45|FHI|1|F|1582109|Kit, main bearing, standard ID, standard OD|Each kit is a full set of main bearings. The manual prints the same number for the four-cylinder kit, so check before ordering.
45|FHI|1|F|1473041|Kit, main bearing, .010" undersize ID, standard OD|Each kit is a full set of main bearings.
45|FHI|1|F|1473042|Kit, main bearing, .020" undersize ID, standard OD|Each kit is a full set of main bearings.
45|FHI|1|F|1473040|Kit, main bearing, .030" undersize ID, standard OD|Each kit is a full set of main bearings.
45|FHI|1|F|1473039|Kit, main bearing, .040" undersize ID, standard OD|Each kit is a full set of main bearings.
46|ALL|2|F|1728432|Kit, thrust washer, standard|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728433|Kit, thrust washer, .0025" oversize|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728434|Kit, thrust washer, .005" oversize|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728435|Kit, thrust washer, .0075" oversize|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728436|Kit, thrust washer, .010" oversize|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728437|Kit, thrust washer, .015" oversize|Two half washers per kit; each engine needs two kits.
46|ALL|2|F|1728438|Kit, thrust washer, .020" oversize|Two half washers per kit; each engine needs two kits.
47|ALL|2|F|6105490|Seal, crankshaft oil
48|ALL|10/14|F|1788352|Bolt, bearing cap
49|ALL|1|F|1710714|Dowel, crankshaft
50|ALL|1|F|1512311|Key, crankshaft gear
51|ALL|1|F|1487748|Gear, crankshaft
56|EFGH|8/12|F|1428375|Bearing, connecting rod, standard
56|EFGH|8/12|F|1428376|Bearing, connecting rod ID, .010" undersize
56|EFGH|8/12|F|1428377|Bearing, connecting rod ID, .020" undersize
56|EFGH|8/12|F|1428378|Bearing, connecting rod ID, .030" undersize
56|EFGH|8/12|F|1428379|Bearing, connecting rod ID, .040" undersize
56|I|6|F|1537592|Bearing, connecting rod, standard, upper
56|I|6|F|1537556|Bearing, connecting rod, .010", upper
56|I|6|F|1537557|Bearing, connecting rod, .020", upper
56|I|6|F|1428375|Bearing, connecting rod, standard, lower
57|EF|4/6|F|6007061|Connecting rod assembly, standard
57|GH|4/6|F|6007061|Connecting rod assembly, standard
57|GH|4/6|F|6007062|Connecting rod assembly (.003")|Dimension is piston height above block surface.
57|GH|4/6|F|6007063|Connecting rod assembly (.006")|Dimension is piston height above block surface.
57|GH|4/6|F|6007064|Connecting rod assembly (.009")|Dimension is piston height above block surface.
57|I|6|F|6088942|Connecting rod assembly, standard
57|I|6|F|1542956|Connecting rod assembly (.003")|Dimension is piston height above block surface.
58|ALL|8/12|F|1447624|Bolt, connecting rod
59|ALL|8/12|F|1428387|Pin, tension
60|EF|4/6|F|1710453|Bushing, connecting rod
60|GHI|4/6|F|1497464|Bushing, connecting rod
61|EF|4/6|F|1436363|Piston, pin and rings, standard
61|GH|4/6|F|1587878|Piston, pin and rings, standard
61|GH|4/6|F|1587879|Piston, pin and rings, .015" oversize|Replace in complete engine sets. Bore sizes may not be mixed.
61|GH|4/6|F|1587880|Piston, pin and rings, .035" oversize|Replace in complete engine sets. Bore sizes may not be mixed.
61|GH|4/6|F|1587881|Piston, pin and rings, .055" oversize|Replace in complete engine sets. Bore sizes may not be mixed.
61|I|6|F|1523643|Piston, pin and rings, standard
62|EF|4/6|F|1516961|Pin, piston
62|GHI|4/6|F|1516960|Pin, piston
63|EF|8/12|F|1710376|Retainer, piston pin
63|GHI|8/12|F|1415288|Retainer, piston pin
64|EF|2/3|F|1584935|Kit, piston ring, standard|Contains rings for two pistons.
64|EF|2/3|F|1719953|Kit, piston ring, .025" oversize|Contains rings for two pistons.
64|GH|4/6|F|1584931|Kit, piston ring, standard
64|GH|4/6|F|1584932|Kit, piston ring, .015" oversize
64|GH|4/6|F|1584933|Kit, piston ring, .035" oversize
64|GH|4/6|F|1584934|Kit, piston ring, .055" oversize
64|I|3|F|1548729|Kit, piston ring, standard (1/73-up)|Contains rings for two pistons.
69|EG|1|F|1587825|Camshaft|In a block with camshaft liners, remove the phosphate coating from the bearing journals.
69|FHI|1|F|1487978|Camshaft
70|ALL|1|F|1788928|Plug, camshaft, rear
71|ALL|3/5|F|1789333|Bearing, camshaft, except front, standard
71|ALL|3/5|F|1789334|Bearing, camshaft, except front, .020" oversize OD
72|ALL|1|F|1794742|Bearing, camshaft, front, standard
72|ALL|1|F|1794743|Bearing, camshaft, front, .020" oversize OD
73|ALL|1|F|1599143|Gear, camshaft (color code blue)
74|ALL|1|F|1789748|Key, cam gear
76|ALL|1|F|1487140|Bolt, cam gear|Formerly a separate bolt and washer.
77|EF|1|F|N.L.A.|Collar, camshaft thrust (chamfered)
77|ALL|1|F|1427085|Collar, camshaft thrust (plain)
78|ALL|2|F|1793898|Washer, camshaft thrust
79|ALL|1|F|1701616|Plate, camshaft thrust
80|ALL|1|F|1702841|Plate, locking
*thrust-bolt|ALL|3|L|0E303C|Bolt, camshaft thrust
82|ALL|1|F|1568733|Gear, injection pump drive
*pumpgear-nut|ALL|1|F|1515457|Nut, gear to shaft
*pumpgear-washer|ALL|1|L|0C61|Washer
*pumpgear-key|ALL|1|F|3416018|Key
82|F|1|F|1703843|Gear, injection pump, for C.A.V. (rotary) pump only
*cav-bolt|F|3|F|3414943|Bolt, gear to pump hub
*cav-washer|F|3|F|3415320|Lockwasher
*cav-pin|F|1|F|1788818|Pin` },

{ id: 'fly', page: 'A9', title: 'Flywheel', fit: 'std', rows: `
84|ALL|1|F|1476012|Flywheel assembly (includes key 85)
84|ALL|1|F|1745236|Flywheel assembly, special 200 lb.
85|ALL|1|F|1710704|Ring gear, flywheel
86|ALL|6|F|1606427|Lockwasher, ring gear
87|ALL|6|F|1758355|Screw, ring gear
88|ALL|3|F|1798064|Lockplate, flywheel
89|ALL|6|F|1788021|Bolt, flywheel
90|ALL|1|L|1A373|Spacer, housing (733)|Required only with the 200 lb. flywheel.
90A|ALL|2|L|2K207|Dowel, spacer housing|Used with the key 90 spacer.
90B|ALL|15|L|0E410|Bolt, 7/16-14 x 4"|Used with the key 90 spacer.
90C|ALL|15|L|0C51|Lockwasher, 7/16"|Used with the key 90 spacer.` },

{ id: 'valve', page: 'A10', title: 'Valve operating mechanism', fit: 'std', rows: `
92|ALL|4/6|F|1596817|Valve, exhaust|Stem has 1/8" chamfered slot, used with tapered collet 1596819. From October 1974; replaces valve 1745444, which had a square slot.
93|ALL|6|F|1538374|Valve, inlet
94|ALL|4/6|F|1710305|Insert, exhaust seat, standard|Used through engine serial 929496 (July 1974).
94|ALL|4/6|F|1743925|Insert, exhaust seat, .010" oversize OD|Used through engine serial 929496 (July 1974).
94|ALL|6|F|1430249|Insert, exhaust seat, standard|Used from engine serial 929497 (August 1974).
94|ALL|6|F|1430250|Insert, exhaust seat, .010" oversize OD|Used from engine serial 929497 (August 1974).
95|ALL|4/6|F|1788847|Insert, intake seat, standard|Used through engine serial 929496 (July 1974).
95|ALL|4/6|F|1788848|Insert, intake seat, .010" oversize OD|Used through engine serial 929496 (July 1974).
95|ALL|6|F|1430247|Insert, intake seat, standard|Used from engine serial 929497 (August 1974).
95|ALL|6|F|1430248|Insert, intake seat, .010" oversize OD|Used from engine serial 929497 (August 1974).
96|ALL|8/12|F|1403429|Tappet (standard)
97|ALL|8/12|F|1745354|Push rod
98|ALL|8/12|F|1717773|Valve spring
99|ALL|8/12|F|1710777|Valve guide
100|ALL|4/6|F|1473015|Retainer, inlet valve spring
101|ALL|4/6|F|1473015|Retainer, exhaust valve spring
102|ALL|8/12|F|1710835|Seal, valve stem
103|ALL|4/6|F|1789727|Cap, exhaust valve stem
104|ALL|8/12|F|1789505|Screw, rocker arm adjusting
105|EF|4/6|F|6084185|Rocker arm, left hand
105|GHI|4/6|F|6093620|Rocker arm, left hand
106|EF|4/6|F|6084186|Rocker arm, right hand
106|GHI|4/6|F|6084186|Rocker arm, right hand
107|ALL|4/6|F|1789727|Cap, intake valve stem
108|ALL|8/12|F|1745444|Collet, spring retainer, tapered type
109|EG|1|F|1788868|Shaft, rocker arm
109|FHI|2|F|6085961|Shaft, rocker arm
110|ALL|5/7|F|1716046|Bolt, rocker support, 3/8-16 x 3 1/2"
111|ALL|1|F|1710727|Bracket, shaft support, center
112|ALL|2/4|F|1710726|Bracket, shaft support, intermediate
113|ALL|2|F|1710818|Bracket, shaft support, front and rear
114|ALL|4/6|F|1745333|Spring, rocker arm locating
115|ALL|2/4|L|0C21|Lockwasher
116|ALL|2/4|F|1602472|Bolt
117|ALL|5/7|L|0C41|Lockwasher
118|ALL|2|F|3416839|Plug, rocker shaft end
119|ALL|2|F|1745347|Pin, rocker shaft retaining (use when required only)
120|ALL|8/12|F|1789728|Spacer, valve spring` },

{ id: 'oilpump', page: 'A12', title: 'Oil pump', fit: 'std', rows: `
130|EG|1|F|1579393|Oil pump|Motofides and Eaton Holbourn pumps are interchangeable.
130|FHI|1|F|6100762|Oil pump assembly|Motofides and Eaton Holbourn pumps are interchangeable.
131|ALL|1|F|1433167|Washer, oil pump
132|ALL|1|F|1433169|Plunger
133|ALL|1|F|1433168|Spring
135|ALL|1|F|1793868|Gear, oil pump
136|ALL|1|F|1720056|Pin, gear to shaft
137|ALL|1|F|1433203|Seal, 1 7/16" ID (as required)
138|ALL|1|F|1433204|Seal, 1 9/16" ID (as required)
139|I|1|F|1433211|Pin, cover to body
140|ALL|3|L|0E202-C|Bolt, oil pump cover, 5/16 x 1 USS
141|ALL|3|L|0C31|Lockwasher, 5/16"
*body|ALL|1|F|N.S.S.|Pump body|Marked NSS in the manual: not supplied separately.
*rotor|ALL|1|F|N.S.S.|Shaft and inner rotor|Marked NSS in the manual: not supplied separately.
*ring|ALL|1|F|N.S.S.|Outer rotor|Marked NSS in the manual: not supplied separately.
*cover|ALL|1|F|N.S.S.|Pump cover|Marked NSS in the manual: not supplied separately.
*block-bolt|ALL|2|L|0E202-C|Bolt, oil pump to block, 5/16 x 1 USS
*block-washer|ALL|2|L|0C31|Lockwasher for above, 5/16"` },

{ id: 'damper', page: 'A13', title: 'Crankshaft pulley and damper', fit: 'std', rows: `
188|HI|1|F|6086403|Pulley and damper assembly, 7 5/8" dia., single sheave|Replaces keys 189 through 194 starting 1974.
188|HI|1|F|1549849|Pulley and damper assembly, 7 5/8" dia., dual sheave|Replaces keys 189 through 194 starting 1974.
189|EFGH|1|F|6086402|Pulley, crankshaft
190|EG|1|F|1778344|Plate, engine barring
*damper-dowel|ALL|2|F|1794303|Dowel, barring plate or damper to pulley hub
191|F|1|F|1794021|Damper, crankshaft, 9 3/4" dia.
191|H|1|F|1461766|Damper, crankshaft (through 1974), 10 5/8" dia.
192|EFGH|1|F|1447271|Hub, crankshaft pulley
193|EFGH|6|L|0C31|Lockwasher
*flat-washer|EFGH|2|L|0C30|Flat washer, 5/16"
194|EFGH|6|F|1715834|Bolt, 5/16-24 x 1"
195|ALL|1|F|6059090|Flanged bolt` },

{ id: 'sump', page: 'A14', title: 'Engine sump', fit: 'std', rows: `
155|EG|1|F|1509694|Sump, oil, flat type
155|EG|1|F|1789337|Sump, oil, front well type
155|FH|1|F|1403431|Sump, oil, flat type
155|FH|1|F|1789337|Sump, oil, front well type|The manual prints the same number for the four-cylinder sump, so check before ordering.
155|I|1|F|1538997|Sump, oil, flat type
156|EG|1|F|1428996|Kit, sump gasket|See also key 3 gasket kits.
156|FHI|1|F|1428997|Kit, sump gasket|See also key 3 gasket kits.
157|ALL|1|F|1703608|Tube, crankcase vent
158|ALL|1|F|1608307|Cap, crankcase vent
159|ALL|1|F|1708048|Insert, sump drain plug
160|ALL|1|F|1710927|Gasket, sump drain plug
161|ALL|1|F|1704131|Plug, sump drain
162|E|1|F|1797976|Tube, oil pick-up, front well sump, to engine serial S-647473 (Mar. 1968)
162|EG|1|F|1508085|Tube, oil pick-up, front well sump, from engine no. S-647474
162|E|1|F|1409810|Tube, oil pick-up, flat sump, to engine serial S-647473 (Mar. 1968)
162|EG|1|F|1508088|Tube, oil pick-up, flat sump, from engine serial S-647474
162|FHI|1|F|1508092|Tube, oil pick-up, used with flat sump
162|FHI|1|F|1511062|Tube, oil pick-up, used with front well sump
163|ALL|1|F|1583040|Bolt, sump tube
164|ALL|1|L|0C31|Washer
165|EG|1|F|1788795|Tube, oil stick, 3 5/16" overall
165|FH|1|F|1788874|Tube, oil stick, 2 3/8" overall
165|I|1|F|1415303|Tube, oil stick
166|EG|1|F|1791936|Dip stick, oil, used with flat sump
166|FH|1|F|1403432|Dip stick, oil, used with flat sump
166|EFGH|1|F|1710937|Dip stick, oil, used with front well sump
166|I|1|F|1457366|Dip stick, oil
167|ALL|4|F|6115327|Stud, sump to block
168|ALL|21/29|L|0C41|Lockwasher, 3/8"
169|ALL|4|L|0B34|Nut, 3/8-24
170|ALL|21/29|L|0E302|Bolt, 3/8-16 x 1"
171|FHI|2|F|1720055|Pin, sump to block
172|ALL|1|L|1A329|Cover, aperture|Page B21 lists the cover casting as 1A239, and 1A329 is the right front support on page B19. This looks like a misprint, so check before ordering.
*aperture-gasket|ALL|1|L|1C28|Gasket, aperture cover
173|ALL|1|L|0C31|Lockwasher, 5/16"
174|ALL|1|L|0E201|Bolt, 5/16-18 x 1"
175|I|1|F|1433169|Adaptor, oil return
176|I|1|F|1521644|Plug, sump
177|ALL|1|F|1703791|Plug, oil stick tapping
179|ALL|1|L|0E290|Self-tapping screw and washer assembly` },

{ id: 'inj', page: 'A20', title: 'Fuel injection system', fit: 'std', rows: `
200|ALL|1|F|1791103|Pipe, injection, no. 1
200|EG|1|F|1791105|Pipe, injection, no. 2
200|FHI|1|F|1791106|Pipe, injection, no. 2
200|EG|1|F|1791108|Pipe, injection, no. 3
200|FHI|1|F|1791111|Pipe, injection, no. 3
200|EG|1|F|1791113|Pipe, injection, no. 4
200|FHI|1|F|1791114|Pipe, injection, no. 4
200|FHI|1|F|1791116|Pipe, injection, no. 5
200|FHI|1|F|1791118|Pipe, injection, no. 6
200|F|1|F|1791104|Pipe, injection, no. 1, for C.A.V. pump
200|F|1|F|1791107|Pipe, injection, no. 2, for C.A.V. pump
200|F|1|F|1791112|Pipe, injection, no. 3, for C.A.V. pump
200|F|1|F|1791115|Pipe, injection, no. 4, for C.A.V. pump
200|F|1|F|1411469|Pipe, injection, no. 5, for C.A.V. pump
200|F|1|F|1791121|Pipe, injection, no. 6, for C.A.V. pump
201|EG|3/6|F|3G49|Clip, injection pipe (2 grooves)|Listed for E and G engines, but with a six-cylinder quantity. Shown here on the 120.
202|E|1|F|1487984|Fuel pipe
202|G|1|F|9200006|Fuel pipe, use with single bowl filter
202|G|1|F|9200006|Fuel pipe, use with dual bowl filter
202|F|1|F|1447315|Fuel pipe, use with single bowl filter
202|H|1|F|9200006|Fuel pipe, lift pump to filter, use with single bowl filter
202|H|1|F|9200006|Fuel pipe, lift pump to filter, use with dual bowl filter
202|I|1|F|1487744|Fuel pipe
203|EG|1|F|1464561|Fuel pipe, use with dual bowl filter
203|FHI|1|F|1427611|Fuel pipe, filter to injection pump, use with dual bowl filter
203|FHI|1|F|1489009|Fuel pipe, filter to injection pump, use with single bowl filter
203|F|1|F|1700361|Fuel pipe, use with C.A.V. pump and single bowl filter (fuel return)
204|EG|1|F|1407447|Leak-off pipe, injection pump|Used to February 1975 only.
204|FHI|1|F|6097947|Leak-off pipe, injection pump|Used to February 1975 only, with non-vented cover key 272.
205|ALL|1|F|1461587|Clip, leak-off pipe|Used to February 1975 only.
206|ALL|1|F|1749944|Plug
206|ALL|1|F|1788796|Bolt, leak-off|Used to February 1975 only.
207|ALL|1|F|1422409|Washer
207|ALL|2|F|1422409|Washer|Used to February 1975 only.
209|EG|1|F|1514296|Pipe, injector leak-off
209|FHI|1|F|1514297|Pipe, injector leak-off
210|ALL|1|F|1481753|Nut, compression, use with E455036-ES steel connector
210|ALL|1|L|3E12|Nut, compression, use with 131404-ES brass connector
211|ALL|1|F|1514322|Connector, steel
212|ALL|4/6|F|1791096|Seal
213|ALL|1|F|see plate|Fuel filter|Broken down on the fuel filter plate.
214|ALL|1|L|3E36|Adaptor, leak-off pipe|Banjo fitting used to June 1974: adaptor 1714487, bolt 1715904, two washers 1707206, adaptor 3C26.
215|ALL|1|L|1A233|Mounting bracket for single bowl filter
215|ALL|1|F|1427610|Mounting bracket for dual bowl filter
216|ALL|1|F|3C26|Hose barb` },

{ id: 'filter', page: 'A23', title: 'Fuel filter, Simms double bowl', fit: 'std', rows: `
*assembly|ALL|1|F|6065057|Fuel filter assembly, complete (FH-61 or FH-89)
*element|ALL|2|F|1423477|Element|Element kit includes the sealing gaskets. Two required.
*securing-bolt|ALL|2|F|1502819|Securing bolt
*securing-washer|ALL|2|F|1426311|Washer, securing bolt
*bleed-screw|ALL|2|F|1419562|Bleed screw
*bleed-washer|ALL|2|F|1700617|Washer, bleed screw
*plug|ALL|2|F|3417075|Plug
*plug-washer|ALL|2|F|1420237|Washer, plug
*center-gasket|ALL|2|F|1760894|Gasket, center (small)
*ring-gasket|ALL|4|F|1422403|Gasket, sealing ring
*base|ALL|2|F|1445339|Base, filter
*drain-plug|ALL|2|F|1502687|Plug, drain` },

{ id: 'filter1', page: 'A23', title: 'Fuel filter, Simms single bowl', fit: 'alt', rows: `
*assembly|EFGH|1|F|1445341|Fuel filter assembly, complete (FH-60 or FH-73)
*element|EFGH|1|F|1423477|Element|Element kit includes the sealing gaskets.
*securing-bolt|EFGH|1|F|1422400|Securing bolt
*securing-washer|EFGH|1|F|1426311|Washer, securing bolt
*bleed-screw|EFGH|2|F|1445342|Bleed screw|Use 1419562 on filters identified as FH-60.
*bleed-washer|EFGH|2|F|1422409|Washer, bleed screw
*ring-gasket|EFGH|2|F|1422403|Gasket, sealing ring
*center-gasket|EFGH|1|F|1760894|Gasket, center (small)
*base|EFGH|1|F|1419564|Base, filter` },

{ id: 'pump', page: 'A24', title: 'Fuel injection pump, Simms in-line', fit: 'std', rows: `
220|E|1|F|1762475|Injection pump (P4741)
220|F|1|F|1435976|Injection pump (P4742)
220|F|1|F|1400886|Injection pump, C.A.V.
220|G|1|F|6057111|Injection pump (P5128)
220|H|1|F|6057118|Injection pump (P5130)
220|I|1|F|6057107|Injection pump (P5060)
221|ALL|1|S|9000479|Idle damper, bolt-on type
221|ALL|1|S|1575252|Idle damper, threaded type
222|EG|1|F|1762814|Gasket, cover
222|FHI|1|F|1749944|Gasket, cover|The manual prints the same number for the key 206 plug, so check before ordering.
223|ALL|1|F|1772364|Stop lever
224|ALL|1|F|1749884|Shroud
225|ALL|16/19|F|3415311|Lockwasher
226|ALL|2|F|1758598|Screw
227|ALL|3|F|1584986|Screw, drain
228|ALL|7|F|1422409|Washer
229|ALL|1|F|1720733|Plug, oil fill
230|ALL|2|F|1481234|Stop screw
231|ALL|3|L|0B25|Nut
232|ALL|1|F|1409565|Shaft, throttle
233|ALL|1|F|1772192|Lever, throttle
234|ALL|1|F|1767545|Gasket
235|ALL|1|F|1461587|Cover, governor|The manual prints the same number for the key 205 clip, so check before ordering.
236|ALL|1|F|1719874|O-ring, injection pump to engine
237|ALL|1|F|1727582|Plug, timing hole
238|ALL|1|F|1766028|Gasket, timing hole
239|ALL|1|F|1714566|Shaft seal
240|ALL|1|F|1568733|Gear, for Simms injection pump
240|ALL|1|F|1703843|Gear, for C.A.V. injection pump
241|ALL|1|L|0C-61|Lockwasher
242|ALL|1|F|3415236|Nut
243|ALL|2|F|1749751|Screw, air vent
244|ALL|1|F|1772516|Shaft, excess fuel
245|EF|4/6|F|1749521|Retainer, delivery valve
245|GHI|4/6|F|1476063|Retainer, delivery valve
246|EF|4/6|F|1749822|Washer, delivery valve
246|GHI|4/6|F|1476066|Washer, delivery valve
247|ALL|2/3|F|3G49|Clamp (with threaded hole)|Used to July 1977.
248|ALL|2/3|F|3G49|Clamp (with plain hole)|Used to July 1977.
249|ALL|10/13|F|1749883|Clamp screw
250|ALL|4/6|F|1749391|Reducer, volume
251|EF|4/6|F|1749391|Spring, delivery valve
251|GHI|4/6|F|1421441|Spring, delivery valve
252|ALL|1|F|1769705|Adaptor, fuel inlet
253|ALL|1|F|1760716|Washer, adaptor
255|ALL|2|F|1759726|Bolt, cover
256|ALL|1|F|1749756|Stop screw
257|ALL|1|F|1749622|Seal, excess fuel shaft
258|ALL|1|F|1762368|Washer
259|ALL|4|F|3416159|Seal, 1/2" OD
260|ALL|1|F|1720057|Seal, 1/4" OD
261|ALL|4|F|1479277|Screw
262|ALL|3|L|0E202|Bolt, 5/16-18 x 1"
263|ALL|3|L|0C31|Lockwasher, 5/16"
264|ALL|2|F|1779874|Seal, control shaft
265|ALL|3|F|1720915|Clip
266|ALL|3|F|1767558|Washer, control shaft
267|ALL|1|F|1788815|Washer, control shaft
268|ALL|1|F|1767541|Quadrant
269|ALL|1|F|3425152|Screw, quadrant
270|ALL|1|F|1773618|Seal, fulcrum pin
271|ALL|1|F|1750078|Spring
272|EG|1|F|1762811|Cover|Used with key 204 leak-off pipe. Discontinued Feb. 1975.
272|EG|1|F|1546223|Cover, vented type
272|FHI|1|F|1749867|Cover|Used with key 204 leak-off pipe. Discontinued Feb. 1975.
272|FHI|1|F|1546222|Cover, vented type
273|GHI|4/6|F|1476072|O-ring
274|ALL|1|F|1772013|Shaft` },

{ id: 'injr', page: 'A28', title: 'Fuel injector', fit: 'std', rows: `
300|EFGH|4/6|F|1529252|Injector assembly
300|I|6|F|1529253|Injector assembly
301|ALL|4/6|F|1700364|Nut, injector nozzle
302|ALL|4/6|F|1700362|Shim, injector nozzle
303|EFGH|4/6|F|1540209|Nozzle assembly
303|I|6|F|1540210|Nozzle assembly
304|ALL|4/6|F|1707224|Washer, sealing
305|ALL|4/6|F|1791101|Nut, oil seal retaining
307|ALL|4/6|F|1791102|Seal
308|ALL|4/6|F|1700351|Washer
309|ALL|4/6|F|1502840|Washer, sealing
310|ALL|8/12|F|1716286|Bolt, 5/16-18 x 1 1/8"
311|ALL|6|F|1700361|Spindle and cap assembly
312|ALL|4/6|F|1700354|Spring
313|ALL|4/6|F|1502694|Screw, spring adjusting|The manual prints the same number for keys 313 and 314, so check before ordering.
314|ALL|4/6|F|1502694|Nut, injector spring cap|The manual prints the same number for keys 313 and 314, so check before ordering.
315|ALL|4/6|F|1715904|Bolt, leak-off` },

{ id: 'lift', page: 'A29', title: 'Fuel lift pump', fit: 'std', rows: `
323|EFGH|1|F|6038718|Fuel pump
323|I|1|F|1536780|Fuel pump
324|EFGH|1|F|1563606|Kit, diaphragm and valve|Contains the parts marked X in the manual: keys 328, 334, 341, 343, 346, 347, 348 and 349.
325|ALL|2|L|0D-15|Stud, 5/16-24 x 18 x 1 1/8
326|ALL|2|L|0C-31|Lockwasher, 5/16
327|ALL|2|L|0B25|Nut, 5/16-24
327|ALL|2|F|1467349|Nut, 5/16-24, half-round type, used with key 353 plate
328|ALL|1|F|1789436|Gasket
329|EFGH|1|F|1749047|Cover
330|EFGH|1|F|1757233|Bolt, 1/4-28 x 3/8"
331|ALL|AR|L|0C-21|Lockwasher
332|EFGH|6|F|1472222|Screw
333|EFGH|6|F|1703778|Lockwasher
334|EFGH|1|F|6039027|Spring
335|EFGH|1|F|1405313|Spring, hand primer
336|EFGH|1|F|1749182|Spring, rocker arm
337|EFGH|1|F|1749177|Pin, rocker arm
338|EFGH|1|F|1749193|Lever, hand priming
339|EFGH|1|F|1401104|Link
340|EFGH|1|F|1703732|Rocker arm
341|ALL|1|F|1791854|Pulsator (diaphragm)
342|I|1|F|1501698|Gasket
343|EFGH|1|F|6039028|Diaphragm
344|I|1|F|6018119|Plunger
345|I|2|F|1501527|Bushing
346|EFGH|1|F|1749061|Gasket
347|EFGH|2|F|1706711|Valve
348|EFGH|1|F|1707225|Seal
349|EFGH|1|F|1405317|Retainer
350|EFGH|1|F|1748715|O-ring
351|I|2|F|1503882|Washer
352|I|3|L|0E101|Bolt, 1/4-20 x 5/8
353|GHI|1|F|1459154|Plate, fuel pump flange` },

{ id: 'wpump', page: 'A31', title: 'Fresh water pump', fit: 'std', rows: `
360|EFGH|1|F|5004985|Water pump assembly
360|I|1|F|1468672|Water pump assembly, 2 o'clock type
361|ALL|1|F|1468677|Kit, pump repair|Includes the items marked with a dot: keys 362 through 367 and the impeller seat.
362|ALL|1|F|1468675|Impeller
*seat|GH|1|F|1467293|Seat, pump impeller
363|ALL|1|F|1467294|Seal
364|ALL|1|F|1711755|Slinger
365|ALL|1|F|1467070|Gasket
366|ALL|1|F|1711767|Retainer
367|ALL|1|F|1711754|Shaft and bearing assembly
368|ALL|1|F|1788367|Hub
369|ALL|1|F|1711744|Pulley, 4 1/2" OD
369|EG|1|F|1422360|Pulley, 5 1/2" OD
370|ALL|1|F|1788282|Spacer (used to 7/74)
371|ALL|4|L|0C31|Lockwasher, 5/16"
372|ALL|4|F|1715834|Bolt, 5/16-24 x 1"
372|ALL|4|F|1568477|Bolt, 5/16-24 x 1 3/8"|Used with key 370 spacer (to 7/74).
373|ALL|4|L|0C-31|Lockwasher, 5/16"
374|ALL|4|L|0E203|Bolt, 5/16-18 x 1 1/4"` },

{ id: 'starter', page: 'A33', title: 'Starting motor', fit: 'std', rows: `
376|ALL|1|F|1513727|Starter, drive and solenoid
377|ALL|1|F|1460981|Solenoid assembly
378|ALL|3|L|0E302|Bolt, 3/8-16 x 1"
379|ALL|3|L|0C41|Lockwasher, 3/8"
380|ALL|1|F|1416050|Cap, solenoid
381|ALL|1|F|1739175|Brush kit (4 brushes), for starters using brushes 25/32" x 11/32" x 1"
381|ALL|1|F|1712447|Brush kit (4 brushes), for starters using brushes 23/32" x 5/16" x 7/8"
382|ALL|1|F|1739166|End plate kit
383|ALL|4|F|1739191|Spring, brush
384|ALL|1|F|1527421|Starter drive assembly (12 internal splines)
384|ALL|1|F|1542237|Starter drive assembly (3 internal splines)
385|ALL|1|S|1739118|Shoe, brake (pair) and springs
386|ALL|1|S|54243853|Bushing kit (3)
387|ALL|1|F|1553856|Field coils (set)
388|ALL|1|F|1527445|Housing, starter drive
389|ALL|1|F|1739005|Seal, solenoid
*decal|ALL|1|F|4D7|Decal (12 volt, negative ground)` },

{ id: 'manifold', page: 'B4', title: 'Six-cylinder manifold', fit: 'std', rows: `
1|FHI|1|L|D1100|Manifold assembly (with 3" NPT straight exhaust)
1|FHI|1|L|D1100-A|Manifold assembly (with 3" NPT exhaust elbow)
2|FHI|1|L|1A288|Manifold body (550)
3|ALL|1|L|1C27|Gasket, front
4|ALL|1|L|1A231|Front flange (446)
5|ALL|4|L|0E303|Bolt, 3/8-16 x 1 1/4"
6|ALL|1|L|1C26|Gasket, rear
7|FH|1|L|1A223|Exhaust flange, 3" NPT (432)
8|ALL|AR|L|0C41|Lockwasher, 3/8"
9|FH|4|L|0E307 1/2|Bolt, 3/8-16 x 2 3/4"
10|FH|1|L|1A283|Exhaust elbow, 3" NPT (538)
10|FH|1|L|1A371|Exhaust elbow, hose 3 1/2" ID (731)
11|ALL|4|L|0E303-C|Bolt, 3/8-16 x 1 1/4"
15|ALL|1|L|3J2|Petcock
16|ALL|1|L|1A230|Elbow, water circulation (445)
17|ALL|1|L|2D21|Gasket
18|ALL|2|L|0D41|Stud, 3/8 x 1 5/8"
19|ALL|2|L|0B34|Nut, 3/8-16
20|ALL|1|L|0E302-C|Bolt (lifting ring)
21|ALL|6|L|1B59|Sleeve coupling
22|ALL|6|L|0E309.5|Bolt, 3/8-16 x 3 3/4"
23|ALL|7|L|0E303|Bolt, 3/8-16 x 1 1/4"
24|FH|2|L|2D28|Gasket, manifold to head
24|I|2|F|1418493|Gasket, manifold to head (turbo)
25|FHI|1|L|0A16|Screw, #10-32 x 5/16"
26|ALL|1|L|3L2|Plug, 1/8 NPT` },

{ id: 'hx', page: 'B8', title: 'Heat exchanger and piping', fit: 'std', rows: `
1|EG|1|L|D881|Exchanger assembly
1|FHI|1|L|D880|Exchanger assembly
2|EG|1|L|2C213|Heat exchanger, copper|Includes keys 3 through 8.
2|EG|1|L|2C219|Heat exchanger, cupro-nickel|Includes keys 3 through 8.
2|FH|1|L|2C211|Heat exchanger, copper|Includes keys 3 through 8.
2|FH|1|L|2C218|Heat exchanger, cupro-nickel|Includes keys 3 through 8.
2|I|1|L|2C225|Heat exchanger, copper|Includes keys 3 through 8.
3|EG|2|L|2D24|Gasket, cover
3|FH|2|L|2D25|Gasket, cover
4|EG|2|L|2C213-A|Cover
4|FH|2|L|2C211-A|Cover
5|ALL|2|L|0E301-F|Bolt, 3/8-16 x 3/4 brass
6|ALL|2|L|3L1|Plug, 1/8 NPT
7|ALL|1|L|EM21|Zinc pencil plug|Includes key 8.
8|ALL|1|L|EM21-A|Element, zinc pencil
9|ALL|8|L|3K4|Hose clamp
10|ALL|2|L|3K503|Hose elbow
11|ALL|2|L|3K213 (3)|Hose, 1 3/4 ID x 3"
12|EG|2|L|1D39|Water tube, 1 3/4 x 10"
12|FHI|1|L|1D39|Water tube, 1 3/4 x 10"
13|FHI|1|L|1D26|Water tube, 1 3/4 x 20"
14|EFGH|1|L|1A233|Spacer, fuel filter|Used with single type filter only (until Dec. 1971).
15|EFGH|2|L|0C41|Lockwasher, 3/8"|Used with single type filter only (until Dec. 1971).
16|EFGH|2|L|0E308|Bolt, 3/8-16 x 3"|Used with single type filter only (until Dec. 1971).` },

{ id: 'tach', page: 'B9', title: 'Tachometer adaptor', fit: 'std', rows: `
1|ALL|1|L|D160|Tachometer adaptor
2|ALL|1|L|1A337|Housing, tachometer adaptor (630)
3|ALL|1|L|1B62|Drive shaft (includes key 4)
4|ALL|1|L|2K209|Roll pin
5|ALL|1|L|2D21|Gasket
6|ALL|2|L|0E102|Bolt, 1/4-20 x 3/4"
7|ALL|2|L|0C21|Lockwasher, 1/4"
*cap|ALL|1|L|2F211|Cap, tachometer drive sealing (plastic)` },

{ id: 'tank', page: 'B10', title: 'Expansion tank', fit: 'std', rows: `
1|ALL|1|L|D876|Expansion tank assembly
2|ALL|1|L|1A232|Tank (447)
3|ALL|1|L|2C300|Neck, filler
4|ALL|2|L|3L33|Plug, 1/2" NPT
5|ALL|1|L|2C302|Cap, filler
6|ALL|1|L|3E150|Elbow, tubing
7|ALL|1|L|3A3-8.5|Tube, overflow
8|ALL|2|L|0D10|Stud
9|ALL|2|L|0C31|Washer, 5/16"
10|ALL|2|L|0B25|Nut, 5/16-24
*clamp|ALL|AR|L|2M6|Clamp, plastic 1/4"|Not shown in the manual. Used until December 1971 only.
*screw|ALL|AR|L|0A16|Screw, #10-32 x 5/16"|Not shown in the manual. Used until December 1971 only.` },

{ id: 'alt', page: 'B11', title: 'Alternator assembly (Motorola)', fit: 'std', rows: `
1|ALL|1|L|D143|Alternator assembly
2|ALL|1|L|2E3|Alternator, regulator and fan assembly|Broken down on the alternator parts plate.
3|ALL|1|L|2B19|Pulley
4|ALL|1|L|2B209|Vee belt
5|ALL|1|L|2E206|Oil pressure switch
6|ALL|1|L|2E401|Wire assembly, ring x spade
7|ALL|1|L|2E400|Wire assembly, ring x ring
8|ALL|1|L|1E18|Bracket, alternator
9|ALL|1|L|1B64|Spacer, 3/8 x 5/8 x 7/8
10|ALL|1|L|0E310|Bolt, 3/8-16 x 4
11|ALL|1|L|0C41|Lockwasher, 3/8"
12|ALL|1|L|0B35|Nut, 3/8-16
13|ALL|1|L|2M7|Tensioning (slide) bracket
14|ALL|1|L|0E203|Bolt, 5/16-18 x 1 1/4
15|ALL|1|L|0E201-C|Bolt, 5/16-18 x 3/4
16|ALL|1|L|0C30|Lockwasher, 5/16"
17|ALL|2|L|0C31|Washer, flat, 5/16"` },

{ id: 'altp', page: 'B12', title: 'Alternator parts, Motorola 2E3', fit: 'std', rows: `
*alternator|ALL|1|L|2E3|Alternator, complete with fan
1|ALL|1|M|20-136|Nut, pulley mounting, 5/8-18
2|ALL|1|M|20-137|Washer, lock, 5/8
3|ALL|1|L|2B19|Pulley
4|ALL|1|BY|7-68|Fan
5|ALL|1|M|20-152|Spacer, fan and pulley
6|ALL|4|M|20-150|Nut, square, 10-32
9|ALL|1|M|14-24|Housing, front
10|ALL|2|BY|11-21|Bearing, front and rear
11|ALL|1|BY|11-3|Retainer, front bearing
13|ALL|1|M|20-7|Woodruff key, no. 5
14|ALL|1|M|12-7|Rotor assembly
16|ALL|1|M|12-22|Slip ring assembly
18|ALL|1|M|20-111|Washer, lock, no. 10
19|ALL|1|M|20-56|Screw, slip ring retaining, 10-32
20|ALL|1|M|13-3|Stator assembly
21|ALL|1|BY|1-18|Diode assembly, rectifier, negative
22|ALL|1|BY|1-17|Diode assembly, rectifier, positive
23|ALL|4|BY|15-4|Washer, insulating, 1/2 x no. 10
24|ALL|2|BY|15-1|Sleeve, insulating, 19/32 long
27|ALL|1|BY|11-26|Retainer, rear bearing
28|ALL|1|M|14-63|Housing, rear
29|ALL|4|M|20-143|Bolt, 10-32 x 3 1/8
30|ALL|1|BY|1-30|Diode assembly, isolation, dual
31|ALL|1|M|15-2|Sleeve, insulating, 3/32 long
32|ALL|1|M|15-4|Washer, insulating, no. 10 x 1/2 OD
33|ALL|1|BY|3-7|Brush assembly
34|ALL|8|M|20-148|Locknut, 10-24
35|ALL|4|M|20-116|Screw, 8-32 x 1/2
36|ALL|1|M|20-113|Washer, lock, 1/4
37|ALL|1|M|20-160|Nut, hex, 1/4-20
42|ALL|1|BY|3-14|Gasket
43|ALL|1|BY|5-197|Regulator R7-1
44|ALL|2|M|20-117|Screw, regulator mounting
52|ALL|1|BY|2-17|Tachometer take-off (tap) kit` },

{ id: 'alt72', page: 'B13', title: 'Alternator parts, Motorola 72 amp', fit: 'alt', rows: `
*alternator|ALL|1|M|510-859|Alternator|The manual notes this breakdown is typical, not the exact design.
*regulator|ALL|1|M|505-37|Voltage regulator
A|ALL|1|M|514-139|Rear cover
B|ALL|1|M|--|Connector clip
C|ALL|1|M|501-43|Bridge assembly
D|ALL|1|M|--|Brush cover (only)
E|ALL|1|M|503-12|Brush holder assembly
F|ALL|1|M|515-7|Terminal/bracket
G|ALL|1|M|--|Rear foot
H|ALL|1|M|514-212|Rear housing assembly
I|ALL|1|M|511-4|Bearing retainer (only)
J|ALL|1|M|513-20|Stator
K|ALL|1|M|512-45|Rotor assembly
L|ALL|1|M|N.A.|Spacer
M|ALL|1|M|11-23|Rear bearing
N|ALL|1|M|11-21|Front bearing
O|ALL|1|M|511-11|Bearing retainer (only)
P|ALL|1|M|514-141|Front housing assembly
Q|ALL|4|M|520-92|Through bolts (4)
R|ALL|1|M|507-55|Fan
S|ALL|1|M|507-101|Pulley
T|ALL|1|M|--|Spacer
U|ALL|1|M|520-141|Installation kit
V|ALL|1|M|--|Ground terminal assembly
W|ALL|1|M|520-100|Insulated terminal assembly
X|ALL|1|M|--|Capacitor
Y|ALL|1|M|--|B+ insulator
Z|ALL|1|M|--|Stud` },

{ id: 'cooler', page: 'B14', title: 'Oil cooler and filter', fit: 'std', rows: `
1|EG|1|L|D195B|Oil cooler/filter assembly
1|FH|1|L|D195A|Oil cooler/filter assembly
2|ALL|1|L|2C207|Oil cooler, copper, 1" water connections|Includes keys 3 through 8.
2|ALL|1|L|2C212|Oil cooler, cupro-nickel, 1" water connections|Includes keys 3 through 8.
2|ALL|1|L|2C212Z|Oil cooler, cupro-nickel, 1" water connections, with zinc anode|Includes keys 3 through 8.
2|ALL|1|L|2C220|Oil cooler, copper, 1 3/4" water connections|Use with keel cooler applications.
2|I|1|F|1A228|Oil cooler, turbo
3|ALL|1|L|3L1|Plug, drain, 1/8 NPT
4|ALL|1|L|2M3|Oil cooler bracket, lower
5|ALL|1|L|2M4|Oil cooler bracket, upper
6|ALL|1|L|0E101|Bolt, hex head, 1/4-20 x 5/8"
7|ALL|1|L|0C21|Lockwasher, 1/4"
8|ALL|1|L|0B16|Nut, hex, 1/4-20
9|ALL|1|L|2N50|Element, oil filter
10|ALL|1|L|3C450|Nipple, 11/16 x 1 1/4"
11|ALL|1|L|1A312|Base, oil filter
12|ALL|1|L|2D29|Gasket, oil plate
13|ALL|1|L|1A309|Plate, oil take-off (580)
14|ALL|2|L|0E403|Bolt, 7/16-14 x 1 1/4"
15|ALL|2|L|0C51|Lockwasher, 7/16"
16|ALL|2|L|3D24|Elbow, street, 3/8"
17|EG|3|L|3K760|Hose, oil, 13 1/2"
17|FH|1|L|3K760|Hose, oil, 13 1/2"
17|FH|2|L|3K764|Hose, oil, 17"
17|I|2|L|3K773|Hose, 18 1/2"
18|ALL|1|L|0E402|Bolt, 7/16-14 x 1"
19|ALL|1|L|0C51|Washer, 7/16"` },

{ id: 'vent', page: 'B15', title: 'Vent tube', fit: 'std', rows: `
1|EG|1|L|D1412|Vent tube (start Aug. '72)
1|EG|1|L|D1409|Vent tube assembly, discontinued Aug. '72|Connects to underside of manifold.
1|FH|1|L|D1411|Vent tube assembly, for use with smoke control valve on rocker cover
1|FH|1|L|D1407|Vent tube assembly|Used on engines without a smoke control valve on the rocker cover.
2|EG|1|L|3K204A-13|Hose, 1/2" ID x 13"
2|EG|1|L|1G145|Tube, vent|Used on engines without a smoke control valve on the rocker cover.
2|FH|1|L|1G146|Tube, vent
3|ALL|2|L|3K204A-1.25|Hose, 1/2" ID x 1 1/4"
3|EG|1|L|3K204A-2.5|Hose, 1/2" ID x 2 1/2"
4|FH|2/4|L|3K10|Clamp, hose
5|ALL|1|L|2M9|Clip
*elbow|EG|1|L|3E372|Elbow, copper|Used on engines without a smoke control valve on the rocker cover.` },

{ id: 'raw', page: 'B16', title: 'Raw water pump (Jabsco)', fit: 'std', rows: `
1|ALL|1|L|2C45|Pump, raw water
2|ALL|1|T|90033-0001|Service kit|Includes keys 5, 6, 7 and 8.
3|ALL|6|T|91002-0020|Screw, end cover
4|ALL|1|T|11830-0000|End cover
5|ALL|1|T|3298-0000|Gasket
6|ALL|1|T|1210-0003|Impeller
7|ALL|1|T|92700-0060|Seal, shaft
8|ALL|1|T|92000-0210|O-ring
9|ALL|1|T|91003-0010|Cam screw
10|ALL|1|T|7884-0000|Cam and wearplate assembly|Includes keys 9 and 10A.
10A|ALL|1|T|--|Wearplate|Supplied with key 10 cam only.
11|ALL|1|T|3166-0000|Seal spacer
12|ALL|1|T|3376-0000|Adaptor ring
13|ALL|1|T|3286-0000|Slinger
14|ALL|1|T|5857-0000|Shaft
15|ALL|1|T|92700-0180|Bearing seal, inner
16|ALL|2|T|92600-0130|Bearing
17|ALL|1|T|3383-0000|Bearing spacer
18|ALL|1|T|3278-0000|Coupling
19|ALL|4|L|0C-21|Lockwasher, 1/4"
20|ALL|4|L|0E102|Bolt, 1/4-20 x 3/4"` },

{ id: 'rawdrv', page: 'B17', title: 'Water pump drive', fit: 'std', rows: `
1|ALL|1|L|D-365|Pump adaptor and gear drive assembly
2|ALL|2|L|2M100|Snap ring, 5/8"
3|ALL|1|L|2B101|Gear
5|ALL|1|L|2M101|Snap ring, 1 3/16"
6|ALL|1|L|2G13/1B60|Ball bearing and coupling assembly
7|ALL|1|L|1C33|Gasket, adaptor mounting
8|ALL|1|L|1A327|Housing (609)
9|ALL|1|L|1C34|Gasket, pump mounting
10|ALL|1|L|2K5|Woodruff key|Used until June 1972.
11|ALL|1|L|2K213|Roll pin, 3/16 x 3/4|Used from June 1972.
12|ALL|4|L|0C21|Lockwasher, 1/4"
13|ALL|4|L|0E102|Bolt, 1/4-20 x 3/4"` },

{ id: 'rawpipe', page: 'B18', title: 'Raw water piping', fit: 'std', rows: `
1|EG|1|L|D1490|Raw water piping
1|FHI|1|L|D894|Raw water piping
2|ALL|2|L|3E856|Elbow, 3/4 NPT x 1" hose
3|EG|1|L|EW62-12|Hose, 1" ID x 12"
3|FH|1|L|3K207A-5|Hose, 1" ID x 5"
4|EG|1|L|3K816|Molded hose|3K351 molded hose is cut to fit; one makes two 90 degree elbows.
4|FH|1|L|3K817|Molded hose|3K351 molded hose is cut to fit; one makes two 90 degree elbows.
4A|ALL|1|L|3K818|Molded hose|3K351 molded hose is cut to fit; one makes two 90 degree elbows.
5|FH|1|L|3K207A-2.25|Hose, 1" ID x 2 1/4"
5A|EG|1|L|3K815|Molded hose|3K351 molded hose is cut to fit; one makes two 90 degree elbows.
6|ALL|8|L|3K2|Clamp, hose` },

{ id: 'mounts', page: 'B19', title: 'Engine supports and mounts', fit: 'std', rows: `
1|ALL|1|L|D560|Engine supports (set of 4)
2|ALL|1|L|1A277|Support, left rear (528)
3|ALL|1|L|1A332|Support, right rear (626)
4|ALL|1|L|1A329|Support, right front (600)
5|ALL|1|L|1A330|Support, left front (610)
6|ALL|2|L|0C31|Lockwasher, 5/16"
7|ALL|2|L|0E201|Bolt, 5/16-18 x 3/4"
8|ALL|9|L|0E403|Bolt, 7/16-14 x 1 1/4"
9|ALL|9|L|0C51|Lockwasher, 7/16"
10|ALL|4|L|0E303-C|Bolt, 3/8-16 x 1 1/4"
11|ALL|4|L|0C41|Lockwasher, 3/8"
*mount|ALL|4|L|2M1|Flexible engine mount, used to June 1974|Identify by casting height 1 1/4".
*mount|ALL|4|L|2M5|Flexible engine mount, used from June 1974|Identify by casting height 1 1/2".` },

{ id: 'trans', page: 'B20', title: 'Transmission adaption', fit: 'std', rows: `
1|ALL|1|L|D141-W|Adaption assembly for Warner transmissions
1|ALL|1|L|D141-P|Adaption assembly for Paragon transmissions
2|ALL|1|L|2L7|Drive damper
3|ALL|1|L|1A285|Adaptor (548)
4|ALL|1|L|0C41|Lockwasher, 3/8"
5|ALL|1|L|0E302|Bolt, hex head, 3/8-16 x 1"
6|ALL|21|L|0C51|Lockwasher, 7/16"
7|ALL|15|L|0E403|Bolt, hex head, 7/16-14 x 1 1/4"
8|ALL|2|L|2K207|Dowel
9|ALL|3|L|0C31|Lockwasher, 5/16"
10|ALL|3|L|0E201-C|Bolt, hex head, 5/16-18 x 3/4"
11|ALL|1|L|2C207|Oil cooler (copper), 1" water connections
11|ALL|1|L|2C212|Oil cooler (cupro-nickel), 1" water connections
11|ALL|1|L|2C212-Z|Oil cooler (cupro-nickel), 1" water connections and zinc anode
11|ALL|1|L|2C220|Oil cooler (copper), 1 3/4" water connections|For use with keel cooler.
12|ALL|1|L|2M3|Oil cooler bracket, upper
13|ALL|1|L|2M4|Oil cooler bracket, lower
14|ALL|1|L|0E101|Bolt, 1/4-20 x 5/8"
15|ALL|1|L|0C21|Lockwasher, 1/4"
16|ALL|1|L|0B16|Nut, 1/4-20
17|ALL|1|L|3L1|Plug, drain, 1/8 NPT
18|ALL|A/R|L|3K760|Hose, oil, 13 1/2"
18|ALL|A/R|L|3K764|Hose, oil, 17"
18|ALL|A/R|L|3K772|Hose, oil, 22"
19|ALL|A/R|L|3D24|Elbow, street, 3/8 NPT
20|ALL|1|L|3G25|Adaptor bushing, 3/8 x 3/8 NPT
21|ALL|6|L|0E409|Bolt, 7/16-14 x 3 1/2" (for Warner)
21|ALL|6|L|0E405|Bolt, 7/16-14 x 1 3/4" (for Paragon)` },

{ id: 'gb', page: '30–32', manual: 1, title: 'Velvet Drive 71C gearbox', fit: 'std', rows: `
*assembly|ALL|1|W|10-17-000-007 or -008|Transmission assembly, Velvet Drive model 71C, with 1.91:1 reduction|The scanned manual has 10-17-000-004 marked in the model chart, printed page 35 (PDF page 43). That is the direct-drive model, with no reduction unit. Check the ID tag before you order parts.
*assembly|DD|1|W|10-17-000-004|Transmission assembly, Velvet Drive model 71C, direct drive
1|ALL|1|W|4775L|Output shaft nut
2|ALL|1|W|4547BA|Coupling
2A|72C|1|W|4547AY|Coupling
3|DD|1|W|71-7|Bearing retainer
3A|72C|1|W|72-7|Bearing retainer
4|DD|6|W|0000179859|Hex head bolt, 7/16-14 x 1 1/4
4A|72C|6|W|10-00-183-043|Hex head bolt, 7/16-14 x 1 1/4
5|DD|6|W|0000103322|Lockwasher, 7/16
6|ALL|1|W|71C-110|Oil seal, output
7|ALL|1|W|B111AG|Bearing, output (1 package)
7A|ALL|1|W|B308AGS|Bearing, output, model 10-17
7B|72C|1|W|B309AGS|Bearing
8|DD|1|W|71-147|Bearing retainer gasket
8A|72C|1|W|72-147|Bearing retainer gasket
9|ALL|1|W||Adapter|The part number is under the reduction unit.
9A|RED|1|W||Adapter
9B|RED|1|W||Adapter
10|ALL|6|W||Lock bolt, 7/16-14 x 7/8|The part number is under the reduction unit.
11|72C|6|W||Lockwasher, 7/16
11A|ALL|6|W||Lockwasher, 7/16|The part number is under the reduction unit.
12|ALL|2|W||Hex head bolt, 7/16-14 x 1 3/4|The part number is under the reduction unit.
13|ALL|2|W||Lockwasher, 7/16|The part number is under the reduction unit.
14|ALL|1|W||Adapter gasket|The part number is under the reduction unit.
15|ALL|1|W||Bearing|The part number is under the reduction unit.
16|ALL|1|W||Retaining ring|The part number is under the reduction unit.
17|ALL|1|W|10-17-559-001|Dipstick|The parts list gives this one for direct-drive models. It does not say which one the reduction models take.
17A|RED|1|W|10-13-559-001|Dipstick, for models -015 and -016
18|ALL|1|W|10-04-034-002|Dipstick tube
19|ALL|1|W|71-79B|Shift lever
20|ALL|1|W|9418892|Hex nut, 5/16-24, shift lever
21|ALL|1|W|0000108579|Lockwasher, 5/16, shift lever
22|ALL|1|W|0000103340|Flat washer, 5/16, shift lever
23|ALL|1|W|0000453632|Steel ball, 5/16, shift detent
24|ALL|1|W|71-42|Poppet spring, shift detent
25|ALL|1|W|10-00-640-004|Neutral switch assembly
26|ALL|1|W||Neutral switch|Not serviced separately. Buy the next higher assembly, key 25.
27|ALL|1|W|10-00-141-046|O-ring, neutral switch
28|ALL|1|W|10-16-039-001|Valve cover
29|ALL|3|W|0000179796|Hex head bolt, 1/4-20 x 1/2, valve cover
30|ALL|3|W|0000103319|Lockwasher, 1/4, valve cover
31|ALL|1|W|10-16-039-001|Switch cam|The manual gives two part numbers for the cam: 10-16-039-001 on page 30, the same as the valve cover, and 10-16-099-001 in the neutral switch kit on page 33. Check before ordering.
32|ALL|1|W|71-14|Valve cover gasket
33|ALL|1|W|71-A244A|Control valve assembly
34|ALL|1|W|4821|Snap ring, control valve
35|ALL|1|W|71-246|Spring retainer, control valve
36|ALL|1|W|71-242|Valve spring, control valve
37|ALL|1|W|71-243|Regulator valve
38|ALL|1|W|4804H|O-ring, control valve
39|ALL|1|W|71-244A|Control valve
40|ALL|1|W|71C-A60|Pump assembly
41|ALL|4|W|10-00-183-021|Hex head bolt, 5/16-18 x 1 3/8, pump
42|ALL|1|W|10-00-044-014|Oil seal, input
43|ALL|1|W|3-61|Pump gasket
44|ALL|1|W|4873|Woodruff key, pump gear
45|ALL|1|W|71C-A8|Forward and reverse adapter assembly
46|ALL|4|W|4911|Capscrew, 3/8-16 x 1 1/4
47|ALL|1|W||Forward and reverse adapter|Not serviced separately. Buy the next higher assembly, key 45.
48|ALL|1|W|4840D|Needle bearing
49|ALL|1|W|71-144B|Gasket, adapter to case
50|ALL|1|W|0000444858|Pipe plug, 1/4, reverse clutch pressure tap
51|ALL|1|W|71-35|Reverse clutch piston
52|ALL|1|W|4805A|Clutch sealing ring, reverse piston
53|ALL|1|W|4804G|O-ring, reverse piston
54|ALL|1|W|71-71|Reverse clutch pressure plate
55|ALL|0-2|W|72-176|Steel clutch plate, reverse
56|ALL|1-3|W|72-A66B|Friction clutch plate, reverse
57|ALL|11|W|71-97|Pressure plate spring
58|ALL|3|W|71-87A|Dowel pin, .312 dia. x .438 long
58A|ALL|3|W|R6-177|Dowel pin, .312 dia. x .621 long
58B|ALL|3|W|4622E|Dowel pin, .312 dia. x .875 long
59|ALL|1|W|71-15B|Thrustwasher
59A|ALL|1|W|10-16-193-001|Thrustwasher
60|ALL|1|W|4822|Snap ring, clutch cylinder to ring gear
61|ALL|1|W|R6A-7 1/2|Snap ring, bearing in clutch cylinder
61A|72C|1|W|4766B|Snap ring
62|ALL|1|W|4734|Snap ring, bearing on input shaft|The parts list gives one. The snap ring kit on page 34 gives two.
62A|72C|1|W|4559A|Snap ring
63|ALL|1|W|B107A|Bearing, input shaft
63A|72C|1|W|B108A|Bearing
64|ALL|1|W|71-70|Forward clutch cylinder
64A|72C|1|W|72-70|Forward clutch cylinder
65|ALL|1|W|10-16-124-001|Forward clutch piston
65A|ALL|1|W|71-45|Forward clutch piston
66|ALL|1|W|5M-122|O-ring, forward piston
67|ALL|1|W|5L-36|Piston sealing ring, forward
68|ALL|1|W|5C-33|Clutch spring bearing ring
69|ALL|1|W|3-37|Clutch belleville spring
70|ALL|1|W|4755|Snap ring, clutch pack
71|ALL|1|W|5C-175A|Clutch pressure plate, front
72|ALL|4|W|3-176|Steel clutch plate, forward
72A|72C|6|W|3-176|Steel clutch plate
73|ALL|5|W|5C-A66A|Friction clutch plate, forward
73A|72C|7|W|5C-A66A|Friction clutch plate
74|ALL|1|W|5L-67|Clutch pressure plate, rear
75|ALL|1|W|10-00-139-048|Snap ring, .033-.037 thick (yellow)
75A|ALL|1|W|10-00-139-049|Snap ring, .050-.054 thick (pink)
75B|72C|1-2|W|4768|Snap ring, .050-.054 thick (green)
75C|72C|1|W|4768A|Snap ring, .074-.078 thick (orange)
75D|72C|1|W|4768B|Snap ring, .096-.100 thick (white)
75E|72C|1|W|10-00-139-018|Snap ring, .062-.066 thick (purple)
76|ALL|1|W|71-6|Ring gear
76A|72C|1|W|72-6|Ring gear
77|ALL|1|W|71-17|Thrustwasher, input shaft
78|ALL|2|W|4806J|Sealing ring, input shaft
79|ALL|1|W|4495|Snap ring, clutch hub
80|ALL|1|W|71-40|Forward clutch hub
80A|72C|1|W|10-16-179-001|Forward clutch hub
81|ALL|1|W|0000218211|Woodruff key, clutch hub
81A|72C|1|W|0000124553|Woodruff key
82|ALL|1|W|71C-3A16|Drive gear assembly (input shaft and sun gear)
82A|72C|1|W|72C-2A16|Drive gear assembly
83|ALL|4|W|4806B|Sealing ring, output shaft
84|ALL|2|W|A4867DD|Bushing (kit)
85|ALL|1|W|10-17-659-018|Pinion carrier assembly, new style with sealing rings|The parts list prints 10-17-659-*** and sends you to the model chart. These are the chart's numbers for the 1.91:1 models.
85|ALL|1|W|71-1A2C|Pinion carrier assembly, old style without sealing rings
85A|72C|1|W|10-18-659-***|Pinion carrier assembly
86|RED|1|W|71-159|Thrustwasher, for a case with bushings
86A|RED|1|W|10-17-193-001|Thrustwasher, for a case without bushings
87|ALL|1|W|71-140|Oil baffle
87A|ALL|1|W|71B-140|Oil baffle
88|ALL|2|W|10-00-191-002|Plug, 3/8-18
89|ALL|1|W|4885B|Dryseal bushing, 3/4-14, cooler return
90|ALL|1|W|5L-222|Spring, oil inlet shield
91|ALL|1|W|35-143|Flat washer, oil inlet shield
92|ALL|1|W|72C-98|Oil inlet shield
93|ALL|1|W|71C-84|Oil return tube
94|ALL|1|W|71C-A98|Oil strainer assembly
95|ALL|1|W|A4740G|Breather
96|ALL|1|W|0000444866|Pipe plug, 3/8-18, main line pressure tap
97|ALL|1|W|0000444687|Pipe plug, 1/8-27, reverse clutch pressure tap
98|ALL|1|W|10-17-565-002|Case assembly, new style without bushings|The parts list prints 10-17-565-*** and sends you to the model chart. These are the chart's numbers for the 1.91:1 models.
98|ALL|1|W|71-A1K|Case assembly, old style with bushings
98A|72C|1|W|10-18-565-***|Case` },

{ id: 'gr', page: '57', manual: 1, title: '1.91:1 reduction unit, early production', fit: 'std', rows: `
*unit|ALL|1|W||Reduction unit, 1.91:1, early production|The manual warns that these parts do not interchange with the current-production ones in Figure 12.
1|ALL|1|W|4775L|Coupling nut
2|72C|1|W|4547AY|Coupling
2B|ALL|1|W|4547BA|Coupling
3|ALL|6|W|0000179860|Hex head bolt, 7/16-14 x 1 1/4
4|ALL|6|W|0000103322|Lockwasher, 7/16
5|ALL|1|W|L4-7|Bearing retainer
6|ALL|1|W|L4-147|Bearing retainer gasket
7|ALL|1|W|71C-110|Oil seal
8|ALL|1|W|4920A|Bearing
9|ALL|1|W|L5-A2|Main shaft
10|ALL|1|W|L5-1A|Reduction housing` },

{ id: 'gs', page: '55–56', manual: 1, title: '1.91:1 reduction unit, shared parts', fit: 'std', rows: `
1|ALL|2|W|0000179864|Hex head bolt, 7/16-14 x 1 3/4
2|ALL|2|W|0000103322|Lockwasher, 7/16
3|ALL|6|W|0000179840|Hex head bolt, 3/8-18 x 1 1/8|Printed as 3/8-18 in the manual. Check the thread before you order.
4|ALL|6|W|0000103321|Lockwasher, 3/8
5|CUR|1|W|10-00-149-034|Coupling nut
6|CUR|1|W|10-00-031-001|Coupling
7|ALL|1|W|4756D|Snap ring, main shaft in ring gear
8|CUR|1|W|10-17-171-002|Main shaft
8A|188|1|W|10-17-171-004|Main shaft
9|ALL|1|W|L3-6|Ring gear
9A|188|1|W|10-17-162-001|Ring gear
10|CUR|1|W||Bearing assembly
11|CUR|1|W|10-00-133-010|Bearing cone
12|CUR|1|W|10-00-133-009|Bearing cup
13|CUR|1|W|10-17-053-002|Solid spacer, .820-.821 long
13A|CUR|1|W|10-17-053-003|Solid spacer, .829-.830 long
13B|CUR|1|W|10-17-053-004|Solid spacer, .832-.833 long
13C|CUR|1|W|10-17-053-005|Solid spacer, .835-.836 long
13D|CUR|1|W|10-17-053-006|Solid spacer, .838-.839 long
13E|CUR|1|W|10-17-053-007|Solid spacer, .841-.842 long
13F|CUR|1|W|10-17-053-008|Solid spacer, .844-.845 long
13G|CUR|1|W|10-17-053-009|Solid spacer, .847-.848 long
13H|CUR|1|W|10-17-053-010|Solid spacer, .850-.851 long
13I|CUR|1|W|10-17-053-011|Solid spacer, .853-.854 long
13J|CUR|1|W|10-17-053-012|Solid spacer, .856-.857 long
14|CUR|1|W|10-00-044-017|Oil seal
15|CUR|1|W||Bearing assembly
16|CUR|1|W|10-00-133-002|Bearing cone
17|CUR|1|W|10-00-133-001|Bearing cup
18|CUR|1|W|10-17-065-003|Reduction housing
19|ALL|1|W|4734|Snap ring, sun gear
20|ALL|1|W|L7-104|Sun gear
20A|188|1|W|10-17-165-004|Sun gear
21|ALL|6|W|4853B|Lock bolt, 5/16-18 x 3/4
22|188|6|W|0000114605|Lockwasher, 5/16
23|ALL|3|W|10-00-014-002|Lock plate
24|ALL|1|W|L9-A150|Pinion carrier assembly
24A|188|1|W|10-17-659-021|Pinion carrier assembly
25|ALL|1|W|4827|Retaining ring, over the shaft pins
26|ALL|6|W|4717L|Pinion shaft pin
27|ALL|6|W|L5-39|Pinion shaft
28|ALL|12|W|L3-43|Pinion thrustwasher
29|ALL|288|W|4741A|Roller bearing
29A|188|288|W|10-00-131-011|Roller bearing
30|ALL|6|W|L3-41|Pinion bearing spacer
30A|188|18|W|10-00-053-024|Pinion bearing spacer
31|ALL|6|W|L4-5|Pinion gear
31A|188|6|W|10-17-163-002|Pinion gear
32|ALL|1|W|L9-150|Planetary cage
32A|188|1|W|10-17-159-011|Planetary cage
33|ALL|1|W|10-17-045-001|Pinion carrier gasket
34|ALL|1|W|L9-99|Lube oil strainer
35|ALL|1|W|10-00-141-149|O-ring, adapter hub
36|ALL|1|W|L4-146|Rear adapter gasket
37|ALL|6|W|10-00-183-073|Lock bolt, 7/16-14 x 7/8
38|ALL|6|W|0000103322|Lockwasher, 7/16
39|ALL|1|W|L9-8A|Reduction unit adapter|For use with the 1.91:1 noise reduction parts: lock plates, pinion carrier gasket and O-ring.
39A|188|1|W|10-17-172-001|Reduction unit adapter|For the 1.88:1 unit, or a 1.91:1 without the noise reduction parts.
40|ALL|1|W|4816|Snap ring, output shaft bearing
41|ALL|1|W|B308AGS|Bearing, output shaft
42|ALL|1|W|L4-145|Front adapter gasket` },

{ id: 'gbkit', page: '32–34', manual: 1, title: 'Velvet Drive 71C service kits', fit: 'std', rows: `
*kit-forward|ALL|1|W|A4867AE|Forward clutch pack kit
*kit-forward-72|72C|1|W|A4867AB|Forward clutch pack kit
*kit-seals|ALL|1|W|A4867HA|Oil seal and sealing ring kit
*kit-gaskets|ALL|1|W|10-17-410-002|Service gasket kit
*kit-switch|ALL|1|W|10-04-420-052|Neutral switch kit
*kit-snap|ALL|1|W|10-95-410-002|Snap ring service kit` },

{ id: 'aper', page: 'B21', title: 'Aperture cover', fit: 'std', rows: `
1|ALL|1|L|D231|Aperture cover assembly
2|ALL|1|L|1A239|Cover (463)
3|ALL|1|L|1C28|Gasket
4|ALL|1|L|0E290|Plug assembly
5|ALL|1|L|0C31|Lockwasher
6|ALL|1|L|0E201|Bolt, 5/16-18 x 3/4"` },

{ id: 'relay', page: 'B22', title: 'Starter relay/solenoid D-1265', fit: 'std', rows: `
1|ALL|1|L|D1265|Starter solenoid/relay assembly|Includes all parts on this plate.
2|ALL|1|L|2E202|Solenoid
3|ALL|1|L|1D2|Angle, support
4|ALL|1|L|2E402|Wire assembly (two ring terminals)
4|ALL|1|L|2E403|Wire assembly (one ring, one bayonet terminal)
5|ALL|2|L|0A4|Machine screw, #10-32 x 1/2"
6|ALL|2|L|0C10|Flat washer, 3/16"
7|ALL|2|L|0C5|Lockwasher, #10
8|ALL|2|L|0B1|Nut, #10-32
*instructions|ALL|1|L|4C59|Instructions` },

{ id: 'hose', page: 'B23', title: 'Front hose, fuel line and miscellaneous', fit: 'std', rows: `
1|EFGH|1|L|D895|Hose assembly (with clamps), manifold to pump
2|ALL|1|L|3K507|Hose, molded, manifold to pump
*spring|ALL|1|L|3K213-B|Spring insert
3|ALL|2|L|3K4|Clamp
*fuelline|ALL|1|L|D798|Fuel line connector, 9" long (includes nut)|Key 1 on the fuel line drawing.
*fuelline|ALL|1|L|D799|Fuel line connector, 15" long (includes nut)|Key 1 on the fuel line drawing.
*fuelline|ALL|1|L|D799-AA|Fuel line connector, 36" long|Key 1 on the fuel line drawing.
*fuelnut|ALL|1|L|3E18|Nut, fuel line|Key 2 on the fuel line drawing.
*lifting-ring|ALL|4|L|1D12|Ring, lifting
*airfilter|EG|2|L|2H52|Air filter, 2 9/16" bolt spacing (used until August 1972)
*airfilter|EG|2|L|2H54|Air filter, 2 7/8" bolt spacing (from Aug. 1972), with 1F3 element
*airfilter|FH|1|L|2H53|Air filter (with 1F1 element)
*airelement|EG|2|L|1F4|Filter element only
*airelement|FH|1|L|1F1|Filter element only
*belt|ALL|1|L|2B209|Vee belt
*paint|ALL|AR|L|EM103|Paint, touch-up red, 13 oz. spray can` },

{ id: 'ctrl', page: 'B24', title: 'Throttle and stop control kit EK28', fit: 'opt', rows: `
1|ALL|1|L|EK28|Throttle and stop control assembly
1|ALL|1|L|EK28-A|Dual throttle and stop control assembly
2|ALL|1|L|1D40|Angle bracket
3|ALL|1|L|EC103|Ball joint (for single control)
3A|ALL|1|L|EC163|Cable connectors (for dual control)|Also includes EC110.
4|ALL|1|L|EC104|Cable clamp (for single control)
4|ALL|1|L|EC110|Cable clamp (for dual control)
5|ALL|1|L|EC76|Stop cable clamp
6|ALL|2|L|0E202|Bolt, 5/16-18 x 1"
7|ALL|2|L|0C31|Lockwasher, 5/16
8|ALL|6|L|0C30|Flat washer, 5/16
9|ALL|4|L|0A3|Machine screw, #10-32 x 3/8"
10|ALL|4|L|0C5|Lockwasher #10
11|ALL|4|L|0B1|Nut, #10-32
*instructions|ALL|1|L|4C51|Instructions` },

{ id: 'estop', page: 'B25', title: 'Electric stop and throttle kit D-1266', fit: 'opt', rows: `
1|ALL|1|L|D1266|Electric stop control and throttle connection kit
1|ALL|1|L|D1266-A|Same, for dual station
2|ALL|1|L|2E210|Solenoid
2A|ALL|1|L|2E211|Solenoid, new style
3|ALL|1|L|1B65|Rod, connecting
4|ALL|1|L|EC103|Ball joint
5|ALL|1|L|2K353|Cotter, 1/16 x 1/2"
6|ALL|1|L|0C11|Flat washer, 3/16"
7|ALL|1|L|1D44|Angle bracket, upper
8|ALL|1|L|1D40|Angle bracket, lower
9|ALL|1|L|EC103|Ball joint (for single control)
9A|ALL|1|L|EC163|Cable connectors (for dual controls)
10|ALL|1|L|EC104|Cable clamp (for single control)
10|ALL|1|L|EC110|Cable clamp (for dual controls)
11|ALL|2|L|0E202|Bolt, 5/16-18 x 1"
12|ALL|2|L|0C31|Lockwasher, 5/16"
13|ALL|6|L|0C30|Flat washer, 5/16"
14|ALL|1|L|0E101|Bolt, 1/4-20 x 5/8"
15|ALL|1|L|0C21|Lockwasher, 1/4"
16|ALL|1|L|0B16|Nut, 1/4-20
17|ALL|4|L|0A4|Machine screw, #10-32 x 1/2"
18|ALL|4|L|0C5|Lockwasher #10
19|ALL|4|L|0B1|Nut, #10-32` },

{ id: 'riser', page: 'B26', title: 'Exhaust riser D-1130', fit: 'opt', rows: `
1|ALL|1|L|D1130|Riser assembly|Consists of keys 3 through 17.
2|ALL|1|L|EE25|Riser extension assembly|Consists of keys 2 and 5A through 7A.
3|ALL|1|L|EE24-A|Gooseneck
4|ALL|1|L|EE24-B|Elbow
5|ALL|1|L|EE24-C|Sleeve|5A is the same part used with the extension.
6|ALL|1|L|EE24-D|O-ring (small)|6A is the same part used with the extension.
7|ALL|1|L|EE24-E|O-ring (large)|7A is the same part used with the extension.
8|ALL|1|L|EE24-F|Gasket
9|ALL|4|L|EE24-G|Retainer
10|ALL|1|L|1A348|Adaptor, manifold (669)
11|ALL|1|L|1C26|Gasket
12|ALL|8|L|0C41|Lockwasher, 3/8"
13|ALL|4|L|0E303-C|Bolt, 3/8 x 1 1/4
14|ALL|2|L|3L10|Plug, 1/4"
15|ALL|2|L|3L31|Plug, 1/2"
16|ALL|4|L|3L41|Plug, 3/4"
17|ALL|4|L|0E302-C|Bolt, 3/8 x 1 1/4` },

{ id: 'alarm', page: 'B27', title: 'Alarm systems EK31 and EK32', fit: 'opt', rows: `
*oil-sender|ALL|1|L|EG302|Oil alarm sending unit, 1/8" NPT
*bushing|ALL|1|L|3G9|Bushing, 1/8 x 3/8 NPT
*temp-sender|ALL|1|L|EG403|Alarm temperature sender, 3/8" NPT
*relay|ALL|1|L|EI600|Relay
*buzzer|ALL|1|L|EI601|Buzzer` },

{ id: 'heater', page: 'B27', title: 'Water heater connection kit D1495-A', fit: 'opt', rows: `
1|ALL|1|L|D1495-A|Water heater connection kit
2|ALL|1|L|2C303|Hose sleeve
3|ALL|1|L|3K4|Clamp, hose
4|ALL|1|L|3E499-A|Adaptor
5|ALL|1|L|3F12|Tee
*instructions|ALL|1|L|4C68|Instructions` },

{ id: 'tools', page: 'A2', title: 'Ford service tools', fit: 'opt', rows: `
*injector-tool|ALL|1|F|1713504|Tool for removing injectors
*pipe-wrench|ALL|1|F|8A1|Wrench for fuel injection pipe nuts (top of injection pump)
*valve-socket|ALL|1|F|8A2|Socket tool, delivery valve holder
*seal-tool|ALL|1|F|8A3|Front seal (timing cover) centralizing tool
*timing-tool|ALL|1|F|8A4|Tool for setting injection pump timing` },

{ id: 'turboman', page: 'A18', title: 'Turbo manifolds (6D363TC)', fit: 'no', rows: `
281|I|1|F|6062098|Manifold, intake
281-A|I|2|F|1472481|Plug, 7/8-14 hex.
282|I|1|F|1487987|Exhaust manifold assembly, complete
283|I|2|F|1458318|Gasket, cover
284|I|2|F|1487988|Cover, water jacket
284-A|I|24|F|1602472|Bolt, cover, hex. hd., 1/4-28 x 3/4
284-B|I|24|L|0C-21|Lockwasher, 1/4"
285-A|I|4|L|0E-352|Bolt, hex. hd., 3/8-24 x 1"
285-B|I|4|L|0C-41|Lockwasher, 3/8"
286|I|2|F|1458319|Gasket, flange
287|ALL|1|F|1703827|Petcock, drain
287-A|I|1|F|1796718|Washer, copper, 1/2" x 3/4" x .064"
288|I|1|F|1A385|Elbow
289|I|2|F|1418493|Gasket, manifold to head
290|ALL|7|F|6087437|Stud
290-A|I|7|L|0B-34|Nut, hex., 3/8-24
290-B|I|13|F|1415664|Washer, flat, .420" ID x .880" OD
291|I|6|L|0E303-C|Bolt, hex. hd., 3/8-16 x 1 1/4"
292|I|1|F|1A386|Elbow` },

{ id: 'filtold', page: 'A22', title: 'Fuel filters for E and F engines', fit: 'no', rows: `
*cav|F|1|F|1789434|Filter assembly, C.A.V. single bowl, type 583
*cav-element|F|1|F|1423477|Element kit
*cav-1|F|1|F|1700601|Securing bolt
*cav-2|F|1|F|3417078|Screw
*cav-3|F|1|F|1700517|Washer
*cav-4|F|1|F|1426311|Washer
*cav-5|F|1|F|3417075|Plug
*cav-6|F|1|F|3417110|Washer
*cav-7|F|1|F|1760894|Gasket
*cav-8|F|2|F|1422403|Gasket
*cav-9|F|1|F|N.L.A.|Stud
*cav-10|F|1|F|1700324|Base
*cav-11|F|1|F|1700616|Washer
*cav-12|F|1|F|1700334|Plug
*ac|E|1|F|N.L.A.|Filter assembly, A.C. type DOA-1
*ac-element|E|1|F|1715762|Element kit
*ac-1|E|1|F|1760465|Securing bolt
*ac-2|E|2|F|1714347|Screw
*ac-3|E|1|F|1716206|Washer
*ac-4|E|2|F|1714351|Washer
*ac-5|E|1|F|1714274|Gasket
*ac-6|E|1|F|1756831|Gasket
*ac-7|E|1|F|1727731|Retainer
*ac-8|E|1|F|1760823|Washer
*ac-9|E|1|F|N.L.A.|Bowl` },

{ id: 'cav', page: 'A25', title: 'C.A.V. rotary injection pump (Feb. 1965 - Nov. 1969)', fit: 'no', rows: `
275|F|1|F|1404004|Connection outlet, angle type
276|F|12|F|1700615|Washer
277|F|6|F|1412199|Bolt
278|F|1|F|1700386|Gasket, housing
279|F|1|F|1706285|Gasket, cover
280|F|1|F|1727841|Gasket, housing
281|F|1|F|1700376|Vent screw
282|F|1|F|1760918|Seal, body
283|F|1|F|1401625|Valve, pressurizing
284|F|5|F|1795283|Connection, outlet
285|F|2|F|1760924|Seal
286|F|1|F|1700367|Cover (boot)
287|F|1|F|1703934|Washer
288|F|1|F|1702457|Gasket
289|F|1|F|1703971|Washer
290|F|1|F|N.L.A.|Washer
291|F|1|F|1795285|Plug` },

{ id: 'turbo', page: 'A35', title: 'Turbocharger (6D363TC)', fit: 'no', rows: `
400|I|1|F|6092653|Turbocharger assembly
401|I|1|F|1468321|Casing, turbo compressor
403|I|1|F|1461717|Casing, turbine
404|I|1|F|1420460|Gasket
405|I|1|F|1510462|Plate, heat shield
406|I|1|F|1599466|Connection, oil drain
407|I|1|F|1457824|Locknut
408|I|8|F|1457824|Bolt
409|I|8|F|1568871|Lockwasher
410|I|8|F|1457461|Clamp, compressor casing
411|I|1|F|458211|Case, heat shield
*shield-bolt|I|7|F|1575224|Bolt, heat shield
*shield-washer|I|7|F|0C21|Lockwasher, heat shield
412|I|1|F|1456626|Hose, air cleaner
413|I|1|F|1456620|Air cleaner
414|I|2|L|3K5|Clamp, hose
417|I|1|F|1419786|Gasket` },

{ id: 'man4', page: 'B6', title: 'Four-cylinder manifold', fit: 'no', rows: `
1|EG|1|L|D1102|Manifold assembly (with 2 1/2" NPT straight exhaust)
1|EG|1|L|D1102-A|Manifold assembly (with 2 1/2" NPT exhaust elbow)
2|EG|1|L|1A241|Manifold body (469)
3|ALL|1|L|1C27|Gasket, front
4|ALL|1|L|1A231|Front flange (446)
5|ALL|4|L|0E303|Bolt, 3/8-16 x 1 1/4"
6|ALL|1|L|1C26|Gasket, rear
7|EG|1|L|1A222|Exhaust flange, 2 1/2" NPT (431)
8|ALL|AR|L|0C41|Lockwasher, 3/8"
9|EG|2|L|0E304|Bolt, 3/8-16 x 1 1/2"
9|EG|2|L|0E307|Bolt, 3/8-16 x 2 1/2"
10|EG|1|L|1A284|Exhaust elbow, 2 1/2 NPT (547)
10|EG|1|L|1A372|Exhaust elbow, hose 2 7/8" ID (731)
11|ALL|4|L|0E303C|Bolt, 3/8-16 x 1 1/4"
15|ALL|1|L|3J2|Petcock
16|ALL|1|L|1A230|Elbow, water circulation (445)
17|ALL|1|L|2D21|Gasket
18|ALL|2|L|0D41|Stud, 3/8 x 1 5/8"
19|ALL|2|L|0B34|Nut, 3/8-24
20|ALL|1|L|0E302-C|Bolt (lifting ring)
21|ALL|4|L|1B59|Sleeve, coupling
22|ALL|4|L|0E309|Bolt, 3/8-16 x 3 1/2"
23|ALL|5|L|0E303|Bolt, 3/8-16 x 1 1/4"
24|EG|2|L|2D27|Gasket, manifold to head
26|ALL|1|L|3L2|Plug, 1/8 NPT
27|EG|2|L|1A291|Adaptor, air filter (557), used until June 1972 only
28|EG|6|L|0E302|Bolt, 3/8-16 x 1"
29|EG|4|L|0E109|Bolt, 1/4-20 x 2 1/4"
30|EG|4|L|0C21|Lockwasher, 1/4"
31|EG|4|L|0C20|Washer, flat, 1/4"` },

{ id: 'docs', page: 'B28', title: 'Spare parts kits and manuals', fit: 'doc', rows: `
*kit105|F|1|L|Kit 105|Limited cruising kit, 6D363 with C.A.V. injection pump
*kit109|FH|1|L|Kit 109|Limited cruising kit, 6D363 and 6D380 with Simms injection pump|Injection pipes, thermostat, end gaskets for manifold and exchanger, zinc pencil element, raw water pump impeller, lube and fuel filter elements, vee belt and hoses.
*kit107|EG|1|L|Kit 107|Limited cruising kit, 4D242 and 4D254
*kit106|F|1|L|Kit 106|Extended cruising kit, 6D363 with C.A.V. injection pump
*kit108|EG|1|L|Kit 108|Extended cruising kit, 4D242 and 4D254
*kit110|F|1|L|Kit 110|Extended cruising kit, 6D363 with Simms injection pump
*kit110a|H|1|L|Kit 110-A|Extended cruising kit, all 6D380|Adds overhaul gasket set, injector and removal tool, fresh water pump, fuel lift pump and raw water pump overhaul kit.
*m62|ALL|1|F|4C62|Ford engine rebuilding (shop) manual
*m69|ALL|1|P|4C69|Manual, Paragon G31 and G33 (Lehman 144)
*m70|ALL|1|P|4C70|Manual, Paragon P30 and P40 series (Lehman 155 and 156)
*m71|ALL|1|W|4C71|Manual, Warner 71 (Lehman 71), transmission only
*m72|ALL|1|W|4C72|Manual, Warner 72 (Lehman 72), transmission only
*m73|ALL|1|W|4C73|Manual, Warner 73 (Lehman 73), direct drive and reduction
*m74|ALL|1|W|4C74|Manual, Warner 1.5 reductions only
*m75|ALL|1|W|4C75|Manual, Warner 1.9 reductions only
*m76|ALL|1|W|4C76|Manual, Warner 2.1 reductions only
*m77|ALL|1|W|4C77|Manual, Warner 2.5 and 2.9 reductions only
*m78|ALL|1|W|4C78|Manual, Warner vee drive (all ratios)
*m79|ALL|1|W|4C79|Manual, Warner drop center (Lehman 161 and 162)
*m80|ALL|1|W|4C80|Manual, Warner general installation` },
];

// What a part does, plus torque and service notes from pages 9, 26-30 of the manual.  t = tightening torque in ft-lb.
const INFO = {
  'gb:*assembly': { d: 'A planetary gear set with two oil-pressure clutches, one ahead and one astern, and a 1.91 to 1 reduction unit on the back. The gearbox itself runs at 1 to 1 both ways. The reduction unit slows the coupling and reverses it. Rated to 182 hp at 3200 rpm on a diesel. The manual gives a dry weight of 145 lb with a reduction unit.' },
  'gb:1': { t: '160 to 260' },
  'gr:*unit': { d: 'Turns the propeller coupling once for every 1.91 turns of the gearbox, in the opposite direction. The manual shows it in exploded views only, so its sizes are estimates.' },
  'gr:1': { d: 'The manual says to fit a new nut at assembly.', t: '160 to 260' },
  'gr:2B': { d: 'Bolts to the propeller shaft coupling. The bolt circle is an estimate. The manual does not give it.' },
  'gr:5': { d: 'Holds the bearing and the oil seal. Only the early units have it.' },
  'gr:8': { d: 'Carries the main shaft. The early unit has this one bearing where later ones have two tapered bearings and a spacer.' },
  'gr:9': { d: 'The toothed disk locks into the ring gear, and the coupling slides on the other end.' },
  'gr:10': { d: 'Bolts to the adapter with six bolts, and to the gearbox case with two more at the foot.' },
  'gs:1': { t: '42 to 50' }, 'gs:3': { d: 'These go in from the engine side, through the adapter and into the housing.', t: '27 to 37' }, 'gs:37': { t: '42 to 50' },
  'gs:9': { d: 'Turned by the six pinions. It carries the main shaft and coupling round with it. 63 teeth are drawn. The manual does not give tooth counts.' },
  'gs:20': { d: 'Slides on the splines of the gearbox output shaft. 33 teeth are drawn, because 63 / 33 gives 1.91. The manual does not give tooth counts.' },
  'gs:21': { d: 'The lock plate tabs are bent against the flats of these bolts.', t: '5' },
  'gs:24': { d: 'Bolted to the adapter, so it never turns. That is why the coupling turns against the gearbox shaft. The manual says not to take it apart unless it is damaged.' },
  'gs:31': { d: 'Six of them, each on two rows of rollers. They pass the drive from the sun gear to the ring gear. They are drawn with straight teeth, but the real ones are cut at an angle.' },
  'gs:34': { d: 'Strains the oil that comes through the adapter from the gearbox.' },
  'gs:41': { d: 'Part of the gearbox, but listed with the reduction unit.' },
  'gb:17': { d: 'Check the oil with the box warm and in neutral, right after stopping the engine. The manual warns never to pull the dipstick with the engine running, because hot oil can burn you.' },
  'gb:18': { t: '10 to 40' },
  'gb:19': { d: 'Toward the engine is ahead, upright is neutral, away from the engine is astern. The manual warns to check that ahead at the helm is also ahead at this lever.' },
  'gb:2': { d: 'Bolts to the propeller shaft coupling. The bolt circle is an estimate. The manual does not give it.' },
  'gb:20': { t: '8 to 11' },
  'gb:23': { d: 'Snaps into one of three holes in the shift lever: ahead, neutral or astern.' },
  'gb:25': { t: '20 to 30' },
  'gb:26': { d: 'Meant to let the engine start only in neutral.', t: '20 to 30' },
  'gb:29': { t: '8 to 11' },
  'gb:37': { d: 'Holds the oil pressure near 200 psi and passes the rest to the oil cooler.' },
  'gb:39': { d: 'Turned by the shift lever. It sends oil to one clutch and drains the other.' },
  'gb:4': { t: '42 to 50' },
  'gb:40': { d: 'A crescent pump, driven at engine speed by the input shaft. It works the clutches, oils the gears and feeds the cooler. The arrow on the body shows which way it is set up to turn.' },
  'gb:41': { t: '17 to 22' },
  'gb:46': { t: '27 to 37' },
  'gb:51': { d: 'Oil behind it squeezes the reverse plates and stops the ring gear.' },
  'gb:55': { d: 'The manual allows none, one or two. One is drawn.' },
  'gb:56': { d: 'The manual allows one to three. Two are drawn. They turn with the ring gear, and gripping them holds it still.' },
  'gb:58': { d: 'Three lengths are listed, to suit the number of reverse plates. The .875 in pins are drawn.' },
  'gb:58A': { d: 'Three lengths are listed, to suit the number of reverse plates. The .875 in pins are drawn.' },
  'gb:58B': { d: 'Three lengths are listed, to suit the number of reverse plates. These are the ones drawn.' },
  'gb:69': { d: 'A dished spring that pushes the forward piston back when the oil pressure is let off.' },
  'gb:73': { d: 'These turn with the input shaft. When squeezed against the steel plates they lock it to the ring gear, and the whole gear set turns as one.' },
  'gb:75': { d: 'Comes in different thicknesses, to set the clearance in the forward clutch.' },
  'gb:75A': { d: 'Comes in different thicknesses, to set the clearance in the forward clutch.' },
  'gb:76': { d: 'Turns with the engine ahead. Held still astern. The tooth counts are worked out from the 1 to 1 ratio, and are not given in the manual.' },
  'gb:7A': { d: 'Two bearings are listed for this gearbox, B111AG and B308AGS. The reduction unit list gives B308AGS, so that one is drawn.' },
  'gb:82': { d: 'Splined into the drive damper. The gear cut on it is the sun gear of the planetary set.' },
  'gb:85': { d: 'Carries three pairs of planet pinions and is one piece with the output shaft. Using pinions in pairs is what makes the shaft turn backward when the ring gear is held.' },
  'gb:89': { t: '25 to 35' },
  'gb:92': { d: 'The oil coming back from the cooler enters through here.' },
  'gb:95': { d: 'Check that the cap moves. If it does not, the manual says to replace the breather.' },
  'gb:96': { t: '17 to 27' },
  'gb:97': { t: '7 to 12' },
  'gb:98': { d: 'The manual shows the case in one section only, so its other inside walls are estimates.' },
  'hose:*lifting-ring': { d: 'Do not plan a lift from this model. Two of the four listed rings are drawn. The rear one is placed from a photo of a restored engine. The fuel filters hide how it is fixed to the head, so its two bolts are assumed.' },
  'block:1': { d: 'The main casting: six 4.22 in bores, water jackets, crankcase and the flywheel housing. This engine has no separate cylinder liners. Bare weight 340 lb.' },
  'block:3': { d: 'Overhaul kits that bundle the gaskets shown on the other plates.' },
  'block:7': { d: 'Carries the injection pump and encloses the back of the timing gear train.' },
  'block:9': { d: 'Front cover over the crankshaft, camshaft, injection pump and raw water pump gears.' },
  'block:10': { d: 'Seals the crankshaft where it leaves the timing cover.' },
  'block:*housing-bolt': { t: '25-30' }, 'block:*housing-bolt-short': { t: '25-30' }, 'block:14': { t: '12-15' },
  'block:19': { d: 'Pointer for the timing marks on the pulley. Injection timing is 20 degrees before top dead center on no. 1.' },
  'block:*drain-spigot': { d: 'Drains fresh water from the block: left side, low, near center.' },
  'block:*drain-tee': { d: 'Drains fresh water from the block: left side, low, near center.' },
  'head:25': { d: 'Opens to let hot coolant through the tank and heat exchanger. Operating temperature is 175-190 F.' },
  'head:26': { t: '105-110 (engine hot)', d: 'Retighten in sequence after the first 15 hours.' },
  'head:27': { d: 'Six inlet and six exhaust valves, with all ports on the port side. Weighs 120 lb with valves.' },
  'head:29': { t: '12-18' }, 'head:*tank-nut': { t: '12-15' },
  'head:31': { d: 'Engine oil goes in here. Capacity is 12 quarts with the filter.' },
  'head:33': { d: 'Vents crankcase fumes through the vent tube to the air filter.' },
  'crank:40': { d: 'Steel forging running in seven main bearings. Turns counter-clockwise seen from the flywheel.' },
  'crank:48': { t: '115-120' }, 'crank:58': { t: '85-90' }, 'crank:*thrust-bolt': { t: '25-30' },
  'crank:57': { d: 'Links the piston to the crankshaft.' },
  'crank:61': { d: 'Tin-plated aluminum alloy. The combustion chamber is machined into the crown.' },
  'crank:64': { d: 'Three compression rings and one oil control ring on each piston.' },
  'crank:69': { d: 'Cast iron alloy, gear driven at half engine speed. Works the valves, lift pump and oil pump drive.' },
  'crank:82': { d: 'Drives the injection pump at half engine speed. The same gear is key 240 on the pump plate.' },
  'fly:84': { d: 'Weighs 87 lb. Timing marks can also be read here through the housing aperture.' },
  'fly:85': { d: 'The starter pinion engages these teeth.' }, 'fly:89': { t: '80-90' },
  'valve:92': { d: 'Hot valve clearance .012 in.' }, 'valve:93': { d: 'Hot valve clearance .015 in.' },
  'valve:104': { d: 'Sets valve clearance. Adjust after the first 15 hours, then every 400 hours.' },
  'valve:110': { t: '17-22' },
  'oilpump:130': { d: 'Normal pressure is 30 psi at 1600 rpm and 35 psi at 2000 rpm.' },
  'oilpump:140': { t: '12-15' }, 'oilpump:*block-bolt': { t: '12-15' },
  'oilpump:132': { d: 'Pressure relief valve plunger.' },
  'damper:191': { d: 'Absorbs crankshaft twist vibration. Timing marks are on its edge.' }, 'damper:195': { t: '240' },
  'sump:155': { d: 'Holds the engine oil. Shown as the standard center sump on the installation drawing.' },
  'sump:161': { t: '30-40' }, 'sump:163': { t: '12-15' }, 'sump:170': { t: '22-24' },
  'sump:166': { d: 'Check the oil every 10 hours.' }, 'sump:162': { d: 'Carries oil from the strainer to the pump.' },
  'inj:200': { d: 'High-pressure pipes, one to each injector. Never bend them, as this can upset the fuel balance between cylinders.', t: '16-20 (pump end)' },
  'inj:209': { d: 'Collects surplus fuel from the injectors, under the rocker cover, for return to the tank.' },
  'inj:215': { t: '12-15 (bracket bolts)' },
  'filter:*element': { d: 'Change every 200 hours, with new sealing rings.' },
  'filter:*bleed-screw': { d: 'Opened to bleed air from the fuel system.', t: '5-7' },
  'pump:220': { d: 'Six-element pump with a mechanical governor. It has its own oil supply, about .9 pint, changed every 50 hours.' },
  'pump:223': { d: 'Cuts the fuel to stop the engine. Move it toward the front.' },
  'pump:233': { d: 'Speed control. Moving it toward the front increases speed.' },
  'pump:221': { d: 'Damps surging at idle.' },
  'pump:229': { t: '3-5' }, 'pump:227': { t: '3-5' }, 'pump:243': { d: 'Opened to bleed air from the pump.', t: '3-5' },
  'pump:244': { d: 'Cold-start button: allows extra fuel, then springs out when the engine starts.' },
  'pump:237': { d: 'Remove this plug to see the timing dimples.' }, 'pump:262': { t: '22-27' },
  'injr:300': { d: 'Four-hole injector, opening at 182.5-187.5 atmospheres. Remove and service every 400 hours.' },
  'injr:310': { t: '12-15' }, 'injr:305': { t: '16-20' }, 'injr:315': { t: '12-15' },
  'lift:323': { d: 'Diaphragm pump driven by the camshaft. Draws fuel from the tank and feeds the filters. Clean every 200 hours.' },
  'lift:330': { t: '7-10' }, 'lift:327': { t: '12-15' }, 'lift:338': { d: 'Pumped by hand when bleeding the fuel system.' },
  'wpump:360': { d: 'Belt-driven pump that circulates the fresh water coolant.' },
  'starter:376': { d: 'Two-stage, pre-engaged 12 volt starter.' },
  'manifold:2': { d: 'Gray iron, cooled by fresh water. Exhaust and intake passages share the one casting.' },
  'manifold:23': { t: '20-25' }, 'manifold:22': { t: '20-25' }, 'manifold:9': { t: '22-27' }, 'manifold:11': { t: '22-27' },
  'manifold:15': { d: 'Air bleed valve. Open it while filling the fresh water system. Never open it with the engine running.' },
  'hx:2': { d: 'Sea water in the tubes cools the fresh water around them.' },
  'hx:8': { d: 'Sacrificial zinc that corrodes in place of the exchanger. Check every 50 hours.' },
  'hx:6': { d: 'Drain plug.' },
  'tach:1': { d: 'Drives a mechanical tachometer at half engine speed, counter-clockwise.' },
  'tank:2': { d: 'Header tank for the fresh water system, which holds 20 quarts. Keep the level half an inch below the top.' },
  'tank:5': { d: 'Pressure cap. Do not remove when hot.' }, 'tank:10': { t: '12-15' },
  'alt:4': { d: 'Correct when thumb pressure moves it about 1/2 in (page 9) or no more than 1/4 in (page 28). Check every 200 hours.' },
  'alt:5': { d: 'Energizes the alternator once oil pressure reaches 7 lb.' },
  'alt:2': { d: '12 volt, 55 amp, negative ground.' }, 'alt:14': { t: '12-15' }, 'alt:15': { t: '12-15' },
  'cooler:2': { d: 'Cools the engine oil with raw water.' }, 'cooler:9': { d: 'Spin-on filter. Change at each oil change.' },
  'raw:1': { d: 'Bronze, gear-driven pump that draws in sea water.' },
  'raw:6': { d: 'Flexible impeller, a common spare to carry aboard.' },
  'raw:18': { d: 'Grease the coupling halves when refitting. Check every 400 hours.' },
  'mounts:*mount': { d: 'Rubber mounts, adjustable to align the engine with the shaft.' }, 'mounts:8': { t: '35-40' },
  'trans:2': { d: 'Cushions the drive from flywheel to gearbox.' }, 'trans:11': { d: 'Cools the gearbox oil with raw water.' },
  'relay:2': { d: 'Relay that feeds the starter solenoid, so the push button carries less current.' },
  'hose:*airfilter': { d: 'Never run the engine without it.' }, 'hose:*airelement': { d: '40-pore polyurethane foam. Check every 50 hours.' },
};
// Kits, complete assemblies and paper items have no single shape. These point at what they are made of.
const COVERS = {
  'gb:*assembly': 'gb', 'gr:*unit': 'gr', 'gs:24': ['gs:25', 'gs:26', 'gs:27', 'gs:28', 'gs:29', 'gs:30', 'gs:31', 'gs:32'], 'gb:25': ['gb:26', 'gb:27'], 'gb:33': ['gb:34', 'gb:35', 'gb:36', 'gb:37', 'gb:38', 'gb:39'], 'gb:45': ['gb:47', 'gb:48'], 'gbkit:*kit-forward': ['gb:71', 'gb:72', 'gb:73', 'gb:74'],
  'gbkit:*kit-seals': ['gb:6', 'gb:38', 'gb:42', 'gb:43', 'gb:52', 'gb:53', 'gb:66', 'gb:67', 'gb:78', 'gb:83', 'gb:32', 'gb:49', 'gs:36', 'gs:42', 'gr:6'], 'gbkit:*kit-gaskets': ['gb:32', 'gb:49', 'gs:36', 'gs:42', 'gr:6'], 'gbkit:*kit-switch': ['gb:26', 'gb:27', 'gb:28', 'gb:29', 'gb:30', 'gb:31', 'gb:32'], 'gbkit:*kit-snap': ['gb:34', 'gb:60', 'gb:61', 'gb:62', 'gb:70', 'gb:75', 'gb:79'],
  'block:3': ['block:4', 'block:8', 'block:11', 'head:28', 'head:32', 'sump:156', 'head:24'],
  'fly:90': null, 'fly:90A': null, 'fly:90B': null, 'fly:90C': null,
  'damper:188': ['damper:189', 'damper:191', 'damper:192', 'damper:193', 'damper:194'],
  'oilpump:130': 'oilpump', 'inj:213': 'filter', 'filter:*assembly': 'filter', 'pump:220': 'pump', 'pump:240': ['crank:82'], 'pump:241': ['crank:*pumpgear-washer'], 'pump:242': ['crank:*pumpgear-nut'],
  'injr:300': 'injr', 'lift:323': 'lift', 'lift:324': ['lift:328', 'lift:334', 'lift:341', 'lift:343', 'lift:346', 'lift:347', 'lift:348', 'lift:349'],
  'wpump:360': 'wpump', 'wpump:361': ['wpump:362', 'wpump:*seat', 'wpump:363', 'wpump:364', 'wpump:365', 'wpump:366', 'wpump:367'],
  'starter:376': 'starter', 'manifold:1': 'manifold', 'hx:1': 'hx', 'tach:1': 'tach', 'tank:1': 'tank', 'alt:1': 'alt', 'alt:2': 'altp', 'altp:*alternator': 'altp', 'alt72:*alternator': 'alt72',
  'altp:3': ['alt:3'], 'cooler:1': 'cooler', 'vent:1': 'vent', 'raw:1': 'raw', 'raw:2': ['raw:5', 'raw:6', 'raw:7', 'raw:8'], 'rawdrv:1': 'rawdrv', 'rawpipe:1': 'rawpipe',
  'mounts:1': ['mounts:2', 'mounts:3', 'mounts:4', 'mounts:5'], 'trans:1': 'trans', 'aper:1': 'aper',
  'aper:2': ['sump:172'], 'aper:3': ['sump:*aperture-gasket'], 'aper:4': ['sump:179'], 'aper:5': ['sump:173'], 'aper:6': ['sump:174'],
  'relay:1': 'relay', 'hose:1': ['hose:2', 'hose:3', 'hose:*spring'], 'hose:*belt': ['alt:4'], 'lift:328': ['block:17'], 'cooler:12': ['block:18'],
  'head:34': ['tank:8'], 'head:*tank-washer': ['tank:9'], 'head:*tank-nut': ['tank:10'], 'block:70': ['crank:70'],
  'ctrl:1': 'ctrl', 'estop:1': 'estop', 'riser:1': 'riser', 'heater:1': 'heater',
  'relay:*instructions': null, 'ctrl:*instructions': null, 'heater:*instructions': null, 'hose:*paint': null,
  'filter1:*assembly': ['filter:*assembly'], 'filter1:*element': ['filter:*element'], 'filter1:*securing-bolt': ['filter:*securing-bolt'], 'filter1:*securing-washer': ['filter:*securing-washer'], 'filter1:*bleed-screw': ['filter:*bleed-screw'], 'filter1:*bleed-washer': ['filter:*bleed-washer'], 'filter1:*ring-gasket': ['filter:*ring-gasket'], 'filter1:*center-gasket': ['filter:*center-gasket'], 'filter1:*base': ['filter:*base'],
};
// Why something in the list has no shape of its own
const WHY = {
  'gb:7': 'The other bearing listed for this place. The reduction unit list gives B308AGS, so that one is drawn.',
  'gb:88': 'Shipping plugs. They come out when the cooler hoses go on.', 'gb:93': 'The manual shows it inside the case, but not clearly enough to draw.', 'gb:94': 'The manual shows it inside the case, but not clearly enough to draw.',
  'fly:90': 'Only fitted with the special 200 lb flywheel, so it is not on this engine.', 'fly:90A': 'Only fitted with the special 200 lb flywheel.', 'fly:90B': 'Only fitted with the special 200 lb flywheel.', 'fly:90C': 'Only fitted with the special 200 lb flywheel.',
  'relay:*instructions': 'Printed instructions.', 'ctrl:*instructions': 'Printed instructions.', 'heater:*instructions': 'Printed instructions.', 'hose:*paint': 'Touch-up paint for the outside of the engine.',
};
const PDF_FILE = '577970590-FordLehman120OperatorsManual-Parts.pdf';
const GEAR_PDF_FILE = '71C-10-17_72C-10-18-Velvet-DriveManual.pdf';
const gearPage = p => { if (p.plate.id === 'gr') return 57; if (p.plate.id === 'gs') return parseInt(p.key, 10) < 27 ? 55 : 56; if (p.plate.id === 'gbkit') return { '*kit-forward-72': 32, '*kit-snap': 34 }[p.key] || 33; const n = parseInt(p.key, 10) || 0; return n < 39 ? 30 : n < 76 ? 31 : 32; }; // Printed page; the PDF runs 8 ahead
const pdfPage = p => (p[0] === 'A' ? 30 : p[0] === 'B' ? 66 : 0) + parseInt(p.replace(/^\D/, ''), 10);

const PARTS = {};               // 'plate:key' -> {id, plate, key, rows[], fits, name}
for (const pl of PLATES) {
  pl.parts = [];
  for (const line of pl.rows.trim().split('\n')) {
    const [key, eng, qty, code, pn, desc, note] = line.split('|');
    const id = pl.id + ':' + key;
    let p = PARTS[id];
    if (!p) { p = PARTS[id] = { id, plate: pl, key, label: key[0] === '*' ? '' : key, rows: [] }; pl.parts.push(p); }
    p.rows.push({ eng, qty, code, pn, desc, note, h: eng === 'ALL' || eng.includes('H') });
  }
  for (const p of pl.parts) {
    if (p.id === 'inj:201') p.rows.forEach(r => r.h = true);
    p.fits = p.rows.some(r => r.h) && pl.fit !== 'no' && pl.fit !== 'doc';
    p.name = (p.rows.find(r => r.h) || p.rows[0]).desc;
    if (p.id === 'inj:200') p.name = 'Injection pipes, no. 1 to 6';
    if (p.id === 'crank:45') p.name = 'Main bearings'; if (p.id === 'crank:46') p.name = 'Thrust washers'; if (p.id === 'block:3') p.name = 'Engine gasket kits';
    if (p.id === 'crank:64') p.name = 'Piston rings'; if (p.id === 'fly:84') p.name = 'Flywheel'; if (p.id === 'damper:188') p.name = 'Pulley and damper assembly';
    p.name = p.name.replace(/, (standard|std).*$/, '').replace(/ \(2\/65.*\)$/, '');
  }
}
