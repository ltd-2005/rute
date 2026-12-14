# Per-photo content for the RUTE image prompts. Shared style, crops, sizes and
# rules are added by make_prompts.py. People appear in 8 of 50 photos (16%).
S = {}

S[1] = dict(
 subject="An empty corner of a living room in an old timber house in Lysvik on the Norwegian west coast: a lime-plastered wall in warm pale grey with a soft uneven trowel texture, a wide-plank oiled oak floor, a low skirting board, and on the far left edge a tall window throwing a long, soft patch of morning light across the wall and floor. The room is deliberately bare so a 3D couch can be placed over the middle later: nothing stands in the centre of the frame.",
 comp="Camera at seated eye height, about 110 cm, angled roughly 20 degrees off the wall so the skirting line runs gently downhill from left to right; the window light falls off-centre to the left and fades unevenly toward the right; a single dried grass stem in a stoneware jug stands at the far right edge, half cut by the frame.",
 light="Low, cool-white Nordic morning sun diffused through a thin linen curtain, with soft-edged light and gentle falloff into a darker right side.",
 people=None,
 extra="Phones show only the middle 28% of the width: let that strip hold plain wall, the floor line and the soft edge of the window light, with no object in it. Leave the middle third calm and empty from floor to ceiling; white HVERDAG and RUTE lettering will sit over the top-left and bottom-right areas, so keep those areas low in detail and mid-toned.")

S[2] = dict(
 subject="The Ask dining chair, a light stackable chair in pale oiled ash with a steam-bent back rail and a woven paper-cord seat, standing alone on the swept concrete floor of a small furniture workshop, with a workbench, clamps on a wall rack and a few ash offcuts softly out of focus behind it.",
 comp="Three-quarter view from slightly above, the chair placed a little right of centre and turned about 30 degrees, one back leg nearer the camera than the other; a few wood shavings lie unevenly on the floor to the left; the background bench runs at an angle, not parallel to the frame.",
 light="Soft overcast daylight from tall workshop windows on the left, gentle shadow under the seat.",
 people=None)

S[3] = dict(
 subject="A Furu shelving wall in a family home: a modular open shelf system in soaped pine, filled in a lived-in way with paperbacks lying and standing, glass storage jars of oats, lentils and coffee beans, a stack of plates, a small plant in a clay pot and a folded wool blanket.",
 comp="Shot from a step to the side at an angle of about 25 degrees so the shelves recede slightly; the busiest group of objects sits just left of centre, one shelf is noticeably fuller than the others, a book leans crookedly, and one jar is half empty.",
 light="Soft north-facing window light from the right, gentle and even with mild falloff.",
 people=None)

S[4] = dict(
 subject="A long Eik dining table in oiled oak set for eight on a weekday evening: mismatched stoneware plates, plain water glasses, a breadboard with a half-cut sourdough loaf, a jug of water, cutlery laid casually, linen napkins in different states of folding, with Ask chairs pulled out at different angles.",
 comp="Viewed from a standing position at one corner of the table looking along its length at an angle, the table running diagonally from lower left toward the upper right; the bread and jug form the busiest area slightly left of centre; one chair is pushed back as if someone just stood up.",
 light="Late-afternoon window light from the left mixed with a warm pendant overhead, natural and slightly uneven.",
 people=None)

S[5] = dict(
 subject="Five Bjørk stools in pale birch with round seats, stacked loosely by a tall window in a timber house; one stool stands apart beside the stack holding a mug and a folded newspaper with no readable text.",
 comp="Low camera at knee height, three-quarter angle; the stack sits right of centre and leans very slightly, the lone stool is nearer the camera on the left; window frame cuts diagonally through the upper part of the frame.",
 light="Bright but soft side light from the window, leaving the far side of the stack in gentle shade.",
 people=None)

S[6] = dict(
 subject="A close-up of the Ull sofa's cover in heavy moss-green Havøy wool twill: the diagonal weave, a seam with visible stitching, the rounded front edge of a seat cushion and a fold where the cushion meets the arm.",
 comp="Macro-like close view at a raking angle, the seam running diagonally from lower left to upper right, sharp focus on a band across the middle with soft falloff to the edges; a single loose wool fibre on the surface.",
 light="Low side light from the right that brings out the twill texture.",
 people=None)

S[7] = dict(
 subject="The Lys table lamp, a simple lamp with a pale ash stem and a pleated off-white linen shade, switched on and glowing on a small oak desk at dusk, next to an open notebook with blank pages, a pencil and a cold cup of tea.",
 comp="Three-quarter view from standing height, lamp placed left of centre, desk edge running at an angle; the window behind shows deep blue dusk; the pencil lies crooked across the notebook.",
 light="Blue hour outside with warm lamplight inside, the lamp the brightest point, natural exposure with soft shadows.",
 people=None)

S[8] = dict(
 subject="A real family kitchen in a Lysvik flat with an Eik table in oiled oak and four Ask chairs: a fruit bowl, a child's drawing paper with no readable marks, a coffee press and two mugs on the table, white kitchen units and a tiled splashback behind.",
 comp="From the kitchen doorway at an angle, the table sitting right of centre and running diagonally; one chair turned outward; a tea towel hangs unevenly on the oven door at the left edge.",
 light="Overcast late-morning daylight from a window on the right, soft and even.",
 people=None)

S[9] = dict(
 subject="A living room in a 1950s flat with the Ull three-seat sofa in moss-green wool and a Furu shelf against a pale wall, a worn rug, a reading lamp, a blanket thrown over one arm and a stack of magazines with no readable covers.",
 comp="Wide view from a corner at standing height, the sofa running at an angle from left to right just below centre, the shelf off to the right; one cushion slumped, the rug slightly crooked.",
 light="Soft overcast daylight from windows on the left, gentle falloff toward the right.",
 people=None,
 extra="This photo is used as a tall narrow sliver in the home page accordion, so place the sofa arm and blanket, the most recognisable detail, in the middle vertical band.")

S[10] = dict(
 subject="A bedroom under a sloping timber ceiling with a Bjørk bedside table in pale birch, a Lys pendant lamp hanging low beside the bed, rumpled linen bedding in oat and grey, a glass of water and a paperback on the bedside table.",
 comp="From the foot of the bed at an angle, the bedside table and pendant sitting in the middle vertical band slightly left of centre; the duvet half pulled back; the ceiling slope cutting diagonally across the top.",
 light="Soft morning light from a small roof window, cool and gentle.",
 people=None,
 extra="Used as a tall narrow sliver in the home page accordion: keep the pendant and bedside table in the middle vertical band.")

S[11] = dict(
 subject="A narrow hallway in an old house with an Ask bench in pale ash and a simple wall coat rail above it: two wool coats, a knitted hat, rubber boots on a mat and a canvas tote bag on the bench.",
 comp="View down the hallway at a slight angle so the walls converge unevenly; the bench is in the middle vertical band; one boot has fallen over; coats hang at different heights.",
 light="Daylight from a glazed front door at the far end, mixing with darker foreground.",
 people=None,
 extra="Used as a tall narrow sliver in the home page accordion: keep the bench, coats and boots in the middle vertical band.")

S[12] = dict(
 subject="A small work corner under a window with a Bjørk desk in birch, a laptop closed, a ceramic pen pot, a stack of papers with no readable text, a desk lamp and a wool cardigan over the back of an Ask chair.",
 comp="Three-quarter view from behind and to the side of the chair, desk and chair in the middle vertical band; the chair pushed back at an angle; a plant on the windowsill partly cut by the frame.",
 light="Grey overcast daylight from the window, soft and even.",
 people=None,
 extra="Used as a tall narrow sliver in the home page accordion: keep desk and chair in the middle vertical band.")

STUDIO = "a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind"
S[13] = dict(subject="The Ask dining chair in pale oiled ash with a steam-bent back rail and a woven natural paper-cord seat, photographed alone in a studio on " + STUDIO + ".",
 comp="Three-quarter view, chair turned about 35 degrees to the right, camera at seat height; chair placed slightly left of centre with more space on the right; real wood grain and slight colour variation between the parts.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[14] = dict(subject="The Ask bench, a 140 cm bench in pale oiled ash with tapered legs and a solid seat, photographed alone in a studio on " + STUDIO + ".",
 comp="Three-quarter view from slightly above, the bench running diagonally from lower left to upper right, set a little right of centre so the near end is larger.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[15] = dict(subject="The Furu open shelf, a tall freestanding shelf in soaped pine with four shelves and visible finger joints, empty, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 30 degrees, camera at chest height, shelf slightly right of centre; knots in the pine visible.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[16] = dict(subject="The Furu wardrobe, a two-door wardrobe in soaped pine with simple turned wooden knobs, one door slightly ajar showing a hanging rail, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 25 degrees, wardrobe slightly left of centre; the open door breaks the outline on one side only.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[17] = dict(subject="The Eik dining table in oiled oak, 220 by 90 cm, with a thick top and square legs set in from the corners, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view from standing height so the top recedes diagonally; table slightly right of centre; strong oak grain and a few natural medullary flecks.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[18] = dict(subject="The Eik sideboard in oiled oak, low and long with three sliding doors and a plinth base, one door slid half open, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 30 degrees, camera at hip height, sideboard slightly left of centre, the open door on the far side only.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[19] = dict(subject="The Bjørk stool in pale birch with a round dished seat and three splayed legs joined by a ring, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view from slightly above, stool slightly right of centre, turned so the three legs fall unevenly.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[20] = dict(subject="The Bjørk desk in birch with a slim top, one shallow drawer and splayed legs, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 35 degrees, camera at seated eye height, desk slightly left of centre, drawer pulled out a few centimetres.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[21] = dict(subject="The Ull three-seat sofa with a pine frame and loose cushions covered in heavy moss-green Havøy wool twill, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 30 degrees, camera at seated eye height, sofa slightly right of centre; the cushions slightly uneven, one seat cushion pushed back a little.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[22] = dict(subject="The Ull armchair with a pine frame and loose cushions in moss-green Havøy wool twill, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view turned about 40 degrees, armchair slightly left of centre, back cushion leaning very slightly.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[23] = dict(subject="The Lys floor lamp, a tall slim ash stem on a round blackened steel base with a pleated off-white linen shade, switched off, photographed in a studio on " + STUDIO + ".",
 comp="Three-quarter view, lamp slightly right of centre, shade tilted a few degrees.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.", people=None)
S[24] = dict(subject="The Lys pendant, a pleated off-white linen shade with an ash crown hanging from a fabric cord, switched on with a gentle glow, photographed in a studio on " + STUDIO + ".",
 comp="Viewed from slightly below and to the side, pendant slightly left of centre, the cord running off the top edge at a small angle.",
 light="One large soft key light from camera left at 45 degrees and a white bounce on the right, with the bulb adding a soft warm glow inside the shade.", people=None)

S[25] = dict(subject="A long new dining table made from a single storm-felled oak, standing in a timber barn workshop; the top shows dark blue-black iron streaks in the grain where old fence wire grew into the tree, raw boards stacked behind.",
 comp="Low three-quarter view along the table, top running diagonally, the darkest streaks just left of centre; an old fence staple lies on the top.",
 light="Grey daylight from a barn door on the right, soft and directional.", people=None,
 extra="Also used as a tall full-height crop on phones: keep the table's front corner and streaks inside the middle third of the width.")
S[26] = dict(subject="The repair bench on a Tuesday: a cluttered workbench with a dismantled old chair, glue bottles, clamps, a chisel roll and a cup of coffee, in the RUTE workshop.",
 comp="Three-quarter view across the bench from slightly above, the chair parts right of centre, tools strewn unevenly.",
 light="Overcast window light from the left, warm task lamp on the right.",
 people="One craftsman, seen from behind and the side at arm's length, his face out of frame above the shoulders, in a canvas apron, gluing a chair rung; only his back, arm and hands are visible.")
S[27] = dict(subject="A flock of white and grey sheep with thick wool grazing on steep green coastal hills on Havøy, low stone walls and the grey sea behind.",
 comp="Wide view from a hillside path, sheep scattered unevenly, the nearest one off-centre on the right, the stone wall running diagonally.",
 light="Soft overcast light with a brighter band near the horizon.", people=None)
S[28] = dict(subject="A small one-bedroom flat in Fjellheim furnished with only nine pieces: an Ull sofa, a Bjørk desk, an Ask chair, a Furu shelf, a rug and books, lived-in and tidy-ish.",
 comp="Wide view from the doorway at an angle, sofa left of centre, desk by the window on the right.",
 light="Late-autumn afternoon light, low and soft from the window.",
 people="One person curled up reading on the sofa, seen from behind over the sofa back, only hair and shoulders visible, face fully turned away.")
S[29] = dict(subject="The Lysvik showroom on a winter afternoon: big windows onto a grey harbour, Ull sofas and Lys lamps switched on, wide pine floorboards.",
 comp="Wide view from inside at an angle toward the windows, furniture grouped unevenly, lamps glowing left of centre.",
 light="Blue winter daylight outside with warm lamplight inside, natural mixed light.",
 people="Two visitors in winter coats seen from behind at mid-distance, one sitting on a sofa, one standing looking out of the window; no faces visible.")
S[30] = dict(subject="Twenty-three hand-made prototype versions of a dining chair in raw ash, in slightly different shapes, crowded together on a workshop floor and shelves, some unfinished, one with a paper template taped to it.",
 comp="Three-quarter view from standing height, chairs clustered unevenly with the densest group left of centre, no two at the same angle.",
 light="Soft overcast daylight from high workshop windows.", people=None)

S[31] = dict(subject="The two founders of a small furniture workshop at a long workbench, marking out a chair back on a sheet of ash with a pencil and a square.",
 comp="Three-quarter view from behind and slightly above, the pair right of centre, bench running diagonally.",
 light="Grey daylight from big workshop windows on the left.",
 people="A woman and a man in work clothes seen from behind and the side, heads turned down to the work and cropped so no face is visible; natural, mid-task.")
S[32] = dict(subject="The RUTE workshop from the harbour road in Lysvik: a long black-stained timber building with a metal roof and big workshop doors, a stack of timber under a lean-to, small fishing boats in the harbour beside it.",
 comp="View from the road at an angle so the building recedes from left to right, building in the middle band, a crooked lamp post on the left edge.",
 light="Overcast west-coast day with soft even light and a pale sky.", people=None,
 extra="Also used as a wide 21:9 strip and a 4:5 crop: keep the building's doors in the middle band.")
S[33] = dict(subject="Ash and oak boards stacked with spacer sticks to air-dry in the workshop yard under a simple tin roof, moss on the stack ends and puddles on the gravel.",
 comp="Three-quarter view from the side of the stack, the stack running diagonally, the nearest end left of centre.",
 light="Soft grey daylight after rain, wet surfaces with gentle highlights.", people=None,
 extra="Also appears as a small pill in the scrolling headline marquees: keep the stack ends bold and simple in the middle horizontal band.")
S[34] = dict(subject="A craftsman's hands pushing a hand plane along an ash chair rail clamped in a bench vice, curled shavings falling.",
 comp="Close three-quarter view, hands and plane left of centre, rail running diagonally, shavings on the bench.",
 light="Soft side light from a window on the right.",
 people="Only forearms and hands of one craftsman, cropped at the elbows, no face.")
S[35] = dict(subject="Hardwax oil being wiped onto an oak table top with a cotton cloth, the freshly oiled part darker and glossier than the raw part.",
 comp="Close view from slightly above, the line between oiled and raw wood running diagonally; the cloth and hand right of centre.",
 light="Soft overhead workshop light with a gentle sheen on the wet oil.",
 people="Only one hand and forearm of the finisher, no face.")
S[36] = dict(subject="An old wooden boat shed on the Lysvik harbour kept as it was in 2009 when it was the first workshop: a small room with one table saw, sawdust, a workbench and an open door to grey water.",
 comp="View from inside toward the open door at an angle, saw left of centre, door light off to the right.",
 light="Cold grey daylight through the open door, interior falling into soft shadow.", people=None,
 extra="Also appears as a small pill in the scrolling headline marquees: keep the open door and saw as a bold, simple shape in the middle horizontal band.")

S[37] = dict(subject="The main floor of the Lysvik showroom in an old harbour warehouse: whitewashed brick, wide pine floor, Ull sofas, Eik tables, Furu shelves and Lys lamps arranged in loose room-like groups.",
 comp="Wide view from a corner at standing height, groups arranged unevenly, the nearest sofa left of centre.",
 light="Late-afternoon daylight from tall windows plus a few lamps on.", people=None)
S[38] = dict(subject="The Fjellheim showroom seen from the street: a ground-floor shop window in an old stone city building, a sofa, a table and lamps visible inside, a bicycle parked outside, wet pavement.",
 comp="View from across the pavement at an angle so the facade recedes, window in the middle band, the bicycle off to the left.",
 light="Dusk with warm light inside and cool blue outside, natural mixed light.", people=None)
S[39] = dict(subject="The Havøy showroom in a converted old dairy: white timber building with a red-brown door, inside furniture visible through the open door, stone steps and grass around.",
 comp="Three-quarter view from the yard, building in the middle band, the open door left of centre, a crooked bench outside on the right.",
 light="Soft overcast afternoon light.", people=None)

S[40] = dict(subject="A plain dark-grey delivery van with no lettering on a narrow coast road between rocks and the sea, heading toward a small village.",
 comp="View from a slight rise behind and to the side, road curving diagonally, van in the middle band right of centre.",
 light="Soft overcast light with a brighter patch over the sea.",
 people="Two delivery workers carrying a wrapped sofa from the open back of the van toward a house, seen from behind at a distance, faces not visible.",
 extra="Also used as a wide 21:9 strip: keep the van and road in the middle horizontal band.")
S[41] = dict(subject="A Furu wardrobe being assembled in a bedroom, panels leaning on the wall, a toolbox and a cordless drill on a dust sheet.",
 comp="Three-quarter view from the door, wardrobe frame left of centre, tools scattered unevenly.",
 light="Soft daylight from a window on the right.",
 people="Two fitters in work clothes seen from behind and the side, one holding a door panel, one tightening a hinge, faces turned to the work and not visible.")
S[42] = dict(subject="A re-glued Ask chair held in a strap clamp on a repair bench, glue beads at the joint, a repair tag with no readable text tied to the leg.",
 comp="Three-quarter view from slightly above, chair right of centre, bench edge running diagonally.",
 light="Soft window light from the left.", people=None,
 extra="Also appears as a small pill in the scrolling headline marquees: keep the chair back and clamp bold and simple in the middle horizontal band.")
S[43] = dict(subject="Removable sofa covers in moss-green wool and oat linen hanging on a simple steel rail in a workshop, slightly creased.",
 comp="Three-quarter view along the rail at an angle, covers bunched unevenly, the greenest cover left of centre.",
 light="Soft overcast light from high windows.", people=None)
S[44] = dict(subject="A hillside forest of birch and spruce above a small Norwegian fjord town, autumn birch leaves turning yellow among dark spruce, low cloud on the ridge.",
 comp="Wide view from a forest path at the edge of the trees, the slope running diagonally down to the right, a small clearing left of centre.",
 light="Soft overcast light with mist in the upper trees.", people=None,
 extra="This photo moves slowly behind the site's footer and is cropped to a near-square on phones (only the middle 24% of the width) and to 4:5 on the workshop page: keep the most interesting trees in the middle third of the width.")
S[45] = dict(subject="Wooden offcuts in ash, oak and pine sorted into three plywood bins by size, a small hand broom beside them.",
 comp="Three-quarter view from above, bins in an uneven row running diagonally, the fullest bin left of centre.",
 light="Soft overcast workshop light.", people=None)
S[46] = dict(subject="Sheep grazing on the green Havøy hills above an old white dairy building, the sea beyond.",
 comp="Wide view from higher up the hill, sheep scattered unevenly, dairy roof in the lower right third.",
 light="Soft overcast light with a pale bright horizon.", people=None,
 extra="Also appears as a small pill in the scrolling headline marquees: keep a group of sheep bold and simple in the middle horizontal band.")

SW = "a flat board filling the whole frame edge to edge, photographed straight down with a 100 mm macro lens from 40 cm, the same raking daylight from the top left at a low angle across all four swatches, the grain running diagonally from lower left to upper right"
S[47] = dict(subject="A swatch of ash, hardwax-oiled, pale creamy wood with long straight grain, " + SW + ".", comp="Grain slightly irregular, one small pin knot off-centre near the right.", light="Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.", people=None)
S[48] = dict(subject="A swatch of oak, hardwax-oiled, honey-brown with ray flecks, " + SW + ".", comp="A cluster of ray flecks off-centre near the lower left.", light="Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.", people=None)
S[49] = dict(subject="A swatch of pine, soap-finished, very pale with soft amber growth rings, " + SW + ".", comp="One small dark knot off-centre near the top right.", light="Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.", people=None)
S[50] = dict(subject="A swatch of birch, clear matt lacquer, pale and fine-grained with a faint shimmer, " + SW + ".", comp="A soft flame figure off-centre on the left.", light="Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.", people=None)
