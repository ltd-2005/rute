// Long-form copy for each product page. RUTE and every person named here are fictional.
// Keyed by product name from data.ts; a gallery lists image numbers (studio shot, room shot, then process and material shots).

export interface OptionChoice {
  name: string;
  delta: number; // kr added to the base price
}
export interface ProductDetail {
  designer: string;
  year: number;
  tagline: string;
  intro: string[];
  options: { label: string; choices: OptionChoice[] }[];
  gallery: [number, number, number, number];
  highlights: [string, string][]; // [title, text]
  table: [string, string][];
  panels: [string, string][]; // accordion: dimensions first
  made: { title: string; text: string[]; img: number };
  stock: string;
  related: string[];
}

const care = (what: string) => `${what} We send a small tin of oil or soap with every piece, and you can bring it to the Lysvik workshop for a free service in its first year.`;
const delivery = (days: string, fee: string) => `In stock in Lysvik. Delivered in ${days} working days from ${fee} kr, carried in and set up where you want it. Or collect it free from any of our three showrooms. 30 days to change your mind.`;

export const details: Record<string, ProductDetail> = {
  'Ask dining chair': {
    designer: 'Ingrid Aasheim',
    year: 2013,
    tagline: 'The light chair that stacks, and outlives the kitchen.',
    intro: [
      'A stackable dining chair with a steam-bent back rail. Drawn by Ingrid Aasheim in 2013, sold since 2017, and <strong>still the thing people come in for.</strong>',
      'It weighs 4.2 kilos, so a child can pull it out and a grandparent can lift it. Every joint is a wedged mortise, so it will not rack loose.',
    ],
    options: [
      { label: 'Wood', choices: [{ name: 'Ash', delta: 0 }, { name: 'Oak', delta: 600 }, { name: 'Black ash', delta: 300 }] },
      { label: 'Seat', choices: [{ name: 'Paper cord', delta: 0 }, { name: 'Havøy wool', delta: 450 }] },
    ],
    gallery: [13, 8, 34, 47],
    highlights: [
      ['Steam-bent back rail', 'One strip of ash, bent in a steam box for 40 minutes and held in a jig for two days, so the grain follows the curve.'],
      ['Woven by hand', 'The seat takes 92 metres of Danish paper cord and about three hours. It is strong enough to stand on and can be re-woven.'],
      ['Stacks four high', 'The back legs splay just enough to nest. Four chairs take the floor space of one table end.'],
      ['Built to be repaired', 'Every part is a standard size we keep in stock for at least 25 years.'],
    ],
    table: [['Width', '46 cm'], ['Depth', '52 cm'], ['Height', '79 cm'], ['Seat height', '45 cm'], ['Weight', '4.2 kg'], ['Load', 'Up to 150 kg'], ['Finish', 'Hard-wax oil'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 46 cm, depth 52 cm, height 79 cm. Seat height 45 cm. Weight 4.2 kg. Stacks four high.'],
      ['Materials', 'Solid ash from Telemark, oiled. Seat woven by hand from 92 metres of Danish paper cord, or upholstered in Havøy wool.'],
      ['Care', care('Wipe with a damp cloth. Re-oil once a year. Paper cord can be vacuumed.')],
      ['Delivery', delivery('5-10', '490')],
    ],
    made: { title: 'Made at the bench by Tor and Mia', text: ['Tor Nilsen cuts the parts from air-dried ash, and Mia Haugen weaves every seat. A chair takes two people about a day and a half, spread over a week while the glue and the oil cure.', 'The first Ask chair was a prototype for Ingrid\'s own kitchen. It is still in use and sits by the workshop door.'], img: 34 },
    stock: 'In stock, 14 in Lysvik',
    related: ['Eik table 220', 'Ask bench 140', 'Lys pendant', 'Bjørk stool'],
  },
  'Ask bench 140': {
    designer: 'Ingrid Aasheim',
    year: 2015,
    tagline: 'A seat for the hallway, the dinner table and the end of the bed.',
    intro: [
      'A solid ash bench with the same bent rail detail as the Ask chair. It takes three adults on one side of a table or four pairs of boots in a hallway.',
      'The top is one board 36 centimetres wide, with two slim legs on each side and a stretcher that doubles as a foot rest. <strong>It carries more than it looks like it can.</strong>',
    ],
    options: [
      { label: 'Wood', choices: [{ name: 'Ash', delta: 0 }, { name: 'Oak', delta: 900 }, { name: 'Black ash', delta: 400 }] },
      { label: 'Length', choices: [{ name: '140 cm', delta: 0 }, { name: '180 cm', delta: 1200 }] },
    ],
    gallery: [14, 11, 35, 47],
    highlights: [
      ['One board top', 'Cut from a single plank, so there are no glue lines across the seat.'],
      ['Wedged joints', 'Through-tenons wedged from above. They tighten as the wood moves with the seasons.'],
      ['Footrest stretcher', 'Set 14 cm off the floor, strong enough for a child to stand on.'],
      ['Takes a cushion', 'Pairs with the Ull wool cushion, sold separately at 590 kr.'],
    ],
    table: [['Width', '140 cm'], ['Depth', '36 cm'], ['Height', '45 cm'], ['Weight', '9.6 kg'], ['Load', 'Up to 300 kg'], ['Finish', 'Hard-wax oil'], ['Assembly', 'Delivered built'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 140 cm, depth 36 cm, height 45 cm. Weight 9.6 kg. A 180 cm version is made to order.'],
      ['Materials', 'Solid ash from Telemark, finished with hard-wax oil that can be refreshed at home.'],
      ['Care', care('Wipe with a damp cloth. Re-oil once a year, more often in a hallway with wet boots.')],
      ['Delivery', delivery('5-10', '490')],
    ],
    made: { title: 'The bench that grew out of a chair', text: ['Ingrid drew the bench two years after the chair because customers kept asking for a long version. It uses exactly the same leg section, so the two can share a table.', 'The 180 cm version is cut to order in about three weeks.'], img: 35 },
    stock: 'In stock, 6 in Lysvik',
    related: ['Ask dining chair', 'Furu shelf, 3 bays', 'Eik table 220', 'Bjørk stool'],
  },
  'Furu shelf, 3 bays': {
    designer: 'Tor Nilsen',
    year: 2011,
    tagline: 'Shelving that grows one module at a time.',
    intro: [
      'Three bays of soaped pine shelving, 240 centimetres wide and 200 high, with adjustable shelves on a 32 mm pin grid. <strong>Buy one bay today and add two more when the books arrive.</strong>',
      'Every bay is the same size, so a shelf from 2011 still fits one from this year. Moving flat? It comes apart with a single hex key.',
    ],
    options: [
      { label: 'Bays', choices: [{ name: '3 bays', delta: 0 }, { name: '2 bays', delta: -1900 }, { name: '4 bays', delta: 1900 }] },
      { label: 'Finish', choices: [{ name: 'Soaped pine', delta: 0 }, { name: 'White-soaped', delta: 300 }] },
    ],
    gallery: [15, 3, 49, 45],
    highlights: [
      ['Adjustable shelves', 'Five shelves per bay, moved in 32 mm steps. Each shelf carries 35 kg.'],
      ['Add a bay later', 'Bays share their uprights, so adding one costs 1 900 kr and takes ten minutes.'],
      ['Knock-down', 'Held with hardwood dowels and one hex key. It flat-packs to 20 cm.'],
      ['Local pine', 'Slow-grown pine from the hills above Lysvik, kiln-dried in our own yard.'],
    ],
    table: [['Width', '240 cm'], ['Depth', '32 cm'], ['Height', '200 cm'], ['Shelves', '15 included'], ['Shelf load', '35 kg each'], ['Finish', 'Soap and wax'], ['Assembly', 'About 30 min, 1 person'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 240 cm (80 cm per bay), depth 32 cm, height 200 cm. Shelf spacing adjusts in 32 mm steps.'],
      ['Materials', 'Solid pine, soaped. Hardwood dowels and powder-coated steel pins. No chipboard anywhere.'],
      ['Care', care('Dust with a dry cloth. Re-soap once a year; the wood will go a warm honey colour with time.')],
      ['Delivery', delivery('5-12', '690')],
    ],
    made: { title: 'The first thing the workshop ever sold', text: ['Tor built the first Furu shelf in the boat shed in 2011 for a neighbour\'s sheet music. That shelf is still in Lysvik, now with four bays.', 'We keep the offcuts for the Bjørk stools and for the repair bench.'], img: 45 },
    stock: 'In stock, 9 in Lysvik',
    related: ['Furu wardrobe', 'Ask bench 140', 'Ull sofa, 3 seats', 'Lys floor lamp'],
  },
  'Furu wardrobe': {
    designer: 'Tor Nilsen',
    year: 2014,
    tagline: 'Closes quietly at six in the morning.',
    intro: [
      'A tall two-door wardrobe in soaped pine with linen pulls. Inside, one hanging rail, three shelves and a drawer deep enough for jumpers. <strong>The doors are hung on soft-close hinges and shut without a sound.</strong>',
      'It is 200 cm high, so there is room on top for a suitcase, and the back is solid pine so it will not bow.',
    ],
    options: [
      { label: 'Finish', choices: [{ name: 'Soaped pine', delta: 0 }, { name: 'White-soaped', delta: 400 }] },
      { label: 'Pulls', choices: [{ name: 'Linen', delta: 0 }, { name: 'Brass', delta: 250 }] },
    ],
    gallery: [16, 10, 49, 41],
    highlights: [
      ['Linen pulls', 'Cut from Havøy-grown linen webbing, stitched by hand in the workshop.'],
      ['Soft-close hinges', 'Tested to 80 000 openings, which is about 50 years.'],
      ['Flexible inside', 'Move the rail, shelves and drawer to suit what you own.'],
      ['Fitted for you', 'Our two fitters carry it up and assemble it in your room.'],
    ],
    table: [['Width', '100 cm'], ['Depth', '60 cm'], ['Height', '200 cm'], ['Weight', '58 kg'], ['Rail load', '40 kg'], ['Finish', 'Soap and wax'], ['Assembly', 'Fitted by us'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 100 cm, depth 60 cm, height 200 cm. Interior depth 54 cm. Weight 58 kg.'],
      ['Materials', 'Solid pine frame and doors, solid pine back, linen pulls, steel soft-close hinges.'],
      ['Care', care('Dust with a dry cloth. Re-soap once a year. A cedar block in the drawer is a good idea.')],
      ['Delivery', delivery('10-20', '890') + ' Fitting included.'],
    ],
    made: { title: 'Carried up the stairs by two people', text: ['Wardrobes are the heaviest thing we make, so Sander and Elin from our fitting team deliver every one personally and put it together in the room it will live in.', 'They take the packaging away with them.'], img: 41 },
    stock: 'Made to order, 4-6 weeks',
    related: ['Furu shelf, 3 bays', 'Bjørk stool', 'Lys pendant', 'Ask bench 140'],
  },
  'Eik table 220': {
    designer: 'Ingrid Aasheim',
    year: 2012,
    tagline: 'For long dinners, homework and the occasional spilled glass.',
    intro: [
      'A dining table in oiled oak that seats eight, ten when it has to. The top is 32 mm thick, planed from three boards and hand-finished with oil that soaks in rather than sits on top.',
      '<strong>Marks and rings are part of it.</strong> A table meant to be used gets a patina; a quick sand and a coat of oil takes the worst away.',
    ],
    options: [
      { label: 'Length', choices: [{ name: '220 cm', delta: 0 }, { name: '260 cm', delta: 2400 }, { name: '180 cm', delta: -2200 }] },
      { label: 'Oil', choices: [{ name: 'Natural', delta: 0 }, { name: 'Smoked', delta: 800 }] },
    ],
    gallery: [17, 4, 35, 48],
    highlights: [
      ['32 mm solid top', 'Three boards, book-matched so the grain runs in one direction.'],
      ['Seats eight', 'Slim legs set in from the corners so nobody ends up next to one.'],
      ['Moves with the weather', 'Screwed through slotted holes, so the top can breathe with the seasons.'],
      ['Repairable', 'Any mark can be sanded out at home, or free in our workshop in the first year.'],
    ],
    table: [['Width', '220 cm'], ['Depth', '90 cm'], ['Height', '74 cm'], ['Top', '32 mm solid oak'], ['Weight', '48 kg'], ['Seats', '8, up to 10'], ['Finish', 'Hard-wax oil'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 220 cm, depth 90 cm, height 74 cm. Top thickness 32 mm. Leg clearance 68 cm.'],
      ['Materials', 'Solid oak from southern Norway, FSC-certified. Hard-wax oil with no solvents.'],
      ['Care', care('Wipe spills quickly. Use a damp cloth, never a wet one. Re-oil twice in the first year, then once a year.')],
      ['Delivery', delivery('10-20', '790') + ' Table is delivered in three parts and fitted by us.'],
    ],
    made: { title: 'A table from one tree', text: ['We buy oak by the tree rather than by the board, so a table\'s three planks come from the same trunk and match in colour. Oiling takes three coats over a week.', 'Read the Journal story about a table made from one oak tree.'], img: 35 },
    stock: 'Made to order, 6-8 weeks',
    related: ['Ask dining chair', 'Eik sideboard', 'Lys pendant', 'Ask bench 140'],
  },
  'Eik sideboard': {
    designer: 'Mia Haugen',
    year: 2016,
    tagline: 'Long, low and deeper than it looks.',
    intro: [
      'A 180 cm sideboard in oiled oak with three doors and two drawers. Behind the doors there is room for a dinner service for twelve; the drawers take cutlery, candles and every cable you own.',
      '<strong>The doors sit flush and open with a light push.</strong> Inside, the shelves are adjustable, and the drawers run on solid wood runners rather than plastic.',
    ],
    options: [
      { label: 'Oil', choices: [{ name: 'Natural', delta: 0 }, { name: 'Smoked', delta: 700 }] },
      { label: 'Legs', choices: [{ name: 'Oak, tapered', delta: 0 }, { name: 'Black steel', delta: 350 }] },
    ],
    gallery: [18, 9, 35, 48],
    highlights: [
      ['Push-to-open', 'No handles to catch on, no holes in the front. Doors open with a push and close with a soft stop.'],
      ['Solid wood drawers', 'Dovetailed corners and wooden runners, waxed to glide.'],
      ['Adjustable inside', 'Two shelves move on pins to fit taller bottles.'],
      ['Cable hole', 'A discreet slot in the back for a lamp or a record player.'],
    ],
    table: [['Width', '180 cm'], ['Depth', '45 cm'], ['Height', '78 cm'], ['Weight', '52 kg'], ['Shelf load', '25 kg each'], ['Doors', '3, push-to-open'], ['Drawers', '2, dovetailed'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 180 cm, depth 45 cm, height 78 cm. Interior height 52 cm. Weight 52 kg.'],
      ['Materials', 'Solid oak front and top, oak veneer on birch plywood carcase, solid oak drawer sides.'],
      ['Care', care('Dust with a dry cloth. Use a coaster under hot dishes. Re-oil once a year.')],
      ['Delivery', delivery('10-20', '790') + ' Delivered fully built.'],
    ],
    made: { title: 'Mia\'s first full design', text: ['Mia Haugen started as the person who wove the chair seats and drew this sideboard at the workshop bench in her second year. The drawer fronts are cut from the same plank as the doors so the grain runs across the whole front.', 'It is the piece we most often see in the background of customers\' photos.'], img: 35 },
    stock: 'Made to order, 6-8 weeks',
    related: ['Eik table 220', 'Ull sofa, 3 seats', 'Lys floor lamp', 'Ask dining chair'],
  },
  'Bjørk stool': {
    designer: 'Mia Haugen',
    year: 2018,
    tagline: 'A small useful thing, cut from the offcuts.',
    intro: [
      'A round stool in lacquered birch, turned from the offcuts that the larger pieces leave behind. It is a side table, a step, a plant stand, and a seat for guests when the sofa is full.',
      '<strong>It costs 890 kr and will outlast most furniture that costs ten times more.</strong> Three stack neatly for storing, and the stool is light enough to carry in one hand.',
    ],
    options: [
      { label: 'Height', choices: [{ name: '46 cm', delta: 0 }, { name: '60 cm', delta: 200 }] },
      { label: 'Finish', choices: [{ name: 'Clear lacquer', delta: 0 }, { name: 'Black stain', delta: 150 }] },
    ],
    gallery: [19, 5, 45, 50],
    highlights: [
      ['From offcuts', 'We turn each stool from birch left over from the workshop, so nothing is thrown away.'],
      ['Three legs, no wobble', 'Three legs always find the floor, even on an uneven plank.'],
      ['Stacks', 'Nest up to four in the space of two.'],
      ['Hand-sized', 'A cut-out in the seat to carry it one-handed.'],
    ],
    table: [['Diameter', '32 cm'], ['Height', '46 cm'], ['Weight', '1.8 kg'], ['Load', 'Up to 120 kg'], ['Finish', 'Water-based lacquer'], ['Assembly', 'None, delivered built'], ['Stacks', 'Up to 4'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Diameter 32 cm, height 46 cm. A 60 cm bar-height version is made to order. Weight 1.8 kg.'],
      ['Materials', 'Solid birch from our own offcuts, finished with water-based lacquer.'],
      ['Care', care('Wipe with a damp cloth. Avoid soaking. A drop of oil on the legs now and then keeps the joints happy.')],
      ['Delivery', delivery('3-7', '190') + ' Fits in a standard parcel.'],
    ],
    made: { title: 'Nothing goes in the bin', text: ['Every offcut over 10 cm gets sorted into a bin by species. On Fridays Mia turns the birch ones into stools, usually twenty at a time.', 'It is the cheapest thing we sell, and the one we are proudest of.'], img: 45 },
    stock: 'In stock, 40+ in Lysvik',
    related: ['Bjørk desk', 'Ask dining chair', 'Lys floor lamp', 'Furu shelf, 3 bays'],
  },
  'Bjørk desk': {
    designer: 'Mia Haugen',
    year: 2019,
    tagline: 'Fits under a window, with a drawer for the mess.',
    intro: [
      'A compact desk in lacquered birch, 120 centimetres wide and just 60 deep, made to fit under a window or at the end of a hallway. <strong>One shallow drawer takes pens, chargers and the things you never use.</strong>',
      'The legs are splayed outwards a few degrees, which keeps it steady when you lean on it. Cable slots at the back keep a laptop and a lamp tidy.',
    ],
    options: [
      { label: 'Finish', choices: [{ name: 'Clear lacquer', delta: 0 }, { name: 'Black stain', delta: 300 }] },
      { label: 'Drawer', choices: [{ name: 'One drawer', delta: 0 }, { name: 'No drawer', delta: -600 }] },
    ],
    gallery: [20, 12, 45, 50],
    highlights: [
      ['Window-sized', 'At 60 cm deep it fits a laptop, a lamp and a mug, but not a mess.'],
      ['Cable slots', 'Two slots at the back, so nothing hangs over the edge.'],
      ['Splayed legs', 'Steady enough to lean on and light enough to move.'],
      ['Soft-edge top', 'Rounded corners that are kind to wrists and forearms.'],
    ],
    table: [['Width', '120 cm'], ['Depth', '60 cm'], ['Height', '73 cm'], ['Weight', '17 kg'], ['Drawer', '1, solid birch'], ['Finish', 'Water-based lacquer'], ['Assembly', 'About 15 min'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 120 cm, depth 60 cm, height 73 cm. Leg clearance 66 cm. Drawer interior 42 x 28 x 6 cm.'],
      ['Materials', 'Solid birch top and legs, birch plywood drawer, steel runner.'],
      ['Care', care('Wipe with a damp cloth. Lacquer resists coffee rings, but not hot pans.')],
      ['Delivery', delivery('5-10', '490') + ' Legs screw on in about fifteen minutes.'],
    ],
    made: { title: 'Drawn for a window in Fjellheim', text: ['Mia drew the first desk for a friend\'s one-room flat in Fjellheim. It fit, so we made a few more.', 'Journal: a small flat in Fjellheim shows the desk in use.'], img: 45 },
    stock: 'In stock, 8 in Lysvik',
    related: ['Bjørk stool', 'Lys floor lamp', 'Furu shelf, 3 bays', 'Ask dining chair'],
  },
  'Ull sofa, 3 seats': {
    designer: 'Ingrid Aasheim and Tor Nilsen',
    year: 2016,
    tagline: 'Deep enough to sleep on, with covers you can take off.',
    intro: [
      'Our one big upholstered piece. A pine frame, a seat of coil springs and wool-wrapped foam, and covers of Havøy wool that lift off and go in the washing machine. <strong>When the cover wears out, you buy a cover, not a sofa.</strong>',
      'At 92 centimetres deep it takes a lying-down nap, and the arms are broad enough for a book and a cup.',
    ],
    options: [
      { label: 'Cover', choices: [{ name: 'Oat', delta: 0 }, { name: 'Stone', delta: 0 }, { name: 'Fjord blue', delta: 1200 }, { name: 'Moss', delta: 1200 }] },
      { label: 'Legs', choices: [{ name: 'Pine', delta: 0 }, { name: 'Black pine', delta: 400 }] },
    ],
    gallery: [21, 9, 43, 6],
    highlights: [
      ['Removable covers', 'Every cover zips off and goes in the machine at 30 degrees. Spare covers cost 4 900 kr.'],
      ['Havøy wool', 'Spun from the flock on the island of Havøy, woven in Telemark.'],
      ['Springs and wool', 'A coil spring seat under a wool and foam wrap. Firm, not hard.'],
      ['Fully repairable', 'Frames come with a 25-year guarantee, and we re-spring them at cost.'],
    ],
    table: [['Width', '214 cm'], ['Depth', '92 cm'], ['Height', '76 cm'], ['Seat height', '43 cm'], ['Weight', '64 kg'], ['Frame', 'Solid pine'], ['Cover', '100% Havøy wool'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 214 cm, depth 92 cm, height 76 cm. Seat height 43 cm, seat depth 62 cm. Weight 64 kg.'],
      ['Materials', 'Kiln-dried pine frame, coil springs, wool and foam wrap. Cover in 100% Havøy wool, certified to Oeko-Tex.'],
      ['Care', care('Vacuum monthly. Zip off the covers and machine wash at 30 degrees, then dry flat.')],
      ['Delivery', delivery('20-30', '990') + ' Fitted by two people, who take the packaging with them.'],
    ],
    made: { title: 'Wool from an island flock', text: ['The wool comes from the Havøy flock, woven in Telemark and cut and sewn in our own workshop. A cover takes one person two days.', 'Journal: wool from the Havøy flock tells the whole story.'], img: 43 },
    stock: 'Made to order, 8-10 weeks',
    related: ['Ull armchair', 'Furu shelf, 3 bays', 'Lys floor lamp', 'Eik sideboard'],
  },
  'Ull armchair': {
    designer: 'Ingrid Aasheim and Tor Nilsen',
    year: 2017,
    tagline: 'The sofa\'s smaller sibling, for the corner by the window.',
    intro: [
      'The same pine frame, springs and wool as the Ull sofa, in a chair you can curl up in. <strong>It is wider than most armchairs, so you can sit sideways with your legs over an arm.</strong>',
      'It is the most reupholstered thing we make, because people keep them for decades.',
    ],
    options: [
      { label: 'Cover', choices: [{ name: 'Oat', delta: 0 }, { name: 'Stone', delta: 0 }, { name: 'Fjord blue', delta: 700 }, { name: 'Moss', delta: 700 }] },
      { label: 'Legs', choices: [{ name: 'Pine', delta: 0 }, { name: 'Black pine', delta: 300 }] },
    ],
    gallery: [22, 6, 43, 9],
    highlights: [
      ['Wide seat', '84 cm across, enough to sit sideways with your feet up.'],
      ['Removable covers', 'Zips off for the machine. A spare cover is 2 900 kr.'],
      ['Matches the sofa', 'Same cover, same frame, same height.'],
      ['Footstool', 'Add the Bjørk stool for 890 kr, which is the right height.'],
    ],
    table: [['Width', '84 cm'], ['Depth', '88 cm'], ['Height', '76 cm'], ['Seat height', '43 cm'], ['Weight', '28 kg'], ['Frame', 'Solid pine'], ['Cover', '100% Havøy wool'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Width 84 cm, depth 88 cm, height 76 cm. Seat height 43 cm. Weight 28 kg.'],
      ['Materials', 'Kiln-dried pine frame, coil springs, wool and foam wrap. Cover in 100% Havøy wool.'],
      ['Care', care('Vacuum monthly. Zip off the cover and machine wash at 30 degrees, then dry flat.')],
      ['Delivery', delivery('20-30', '690') + ' Delivered fully built.'],
    ],
    made: { title: 'Made by the same hands as the sofa', text: ['Armchairs and sofas are sewn in the same week by the same two upholsterers, so covers and frames match to the millimetre.', 'You can see a cover being fitted on the workshop page.'], img: 43 },
    stock: 'Made to order, 6-8 weeks',
    related: ['Ull sofa, 3 seats', 'Lys floor lamp', 'Bjørk stool', 'Furu shelf, 3 bays'],
  },
  'Lys floor lamp': {
    designer: 'Mia Haugen',
    year: 2018,
    tagline: 'A lamp for the dark half of the year.',
    intro: [
      'A slender ash stem on a round foot, topped by a pleated linen shade that gives a soft, warm light. <strong>It is built to be left on a long time, so the bulb is warm and low at 2 200 kelvin.</strong>',
      'A dimmer on the cord, a three-metre textile cable and a fitting for any E27 bulb. It stands in the corner next to the sofa and does its job quietly.',
    ],
    options: [
      { label: 'Wood', choices: [{ name: 'Ash', delta: 0 }, { name: 'Oak', delta: 300 }] },
      { label: 'Shade', choices: [{ name: 'Natural linen', delta: 0 }, { name: 'Oat linen', delta: 0 }, { name: 'Charcoal linen', delta: 150 }] },
    ],
    gallery: [23, 7, 47, 10],
    highlights: [
      ['Warm light', 'Comes with a 2 200 K filament bulb that glows like a candle.'],
      ['Cord dimmer', 'A rolling dimmer on a three metre textile cable.'],
      ['Washable shade', 'The linen shade lifts off and can be hand-washed.'],
      ['Stable foot', 'A turned ash foot with a steel weight, so it will not tip.'],
    ],
    table: [['Diameter', '40 cm'], ['Height', '150 cm'], ['Weight', '3.4 kg'], ['Cable', '3 m textile'], ['Bulb', 'E27, up to 40 W'], ['Dimmer', 'Cord dimmer'], ['Shade', 'Pleated linen'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Diameter 40 cm, height 150 cm. Foot diameter 28 cm. Cable length 3 m. Weight 3.4 kg.'],
      ['Materials', 'Turned ash stem and foot, linen shade, steel weight, textile cable. Bulb included.'],
      ['Care', care('Dust the shade with a soft brush. The shade can be hand-washed at 30 degrees.')],
      ['Delivery', delivery('3-7', '190') + ' Delivered with the shade in a separate box. Rated CE and for Norwegian mains.'],
    ],
    made: { title: 'Light made for long winters', text: ['Mia sketched the lamp in January with a candle on the bench. Linen was the only shade material that gave that colour.', 'The shades are pleated by hand, one every forty minutes.'], img: 47 },
    stock: 'In stock, 12 in Lysvik',
    related: ['Lys pendant', 'Ull armchair', 'Bjørk desk', 'Ull sofa, 3 seats'],
  },
  'Lys pendant': {
    designer: 'Mia Haugen',
    year: 2019,
    tagline: 'One round shade of birch veneer, hung low over the table.',
    intro: [
      'A single pendant made from thin rings of birch veneer, bent and glued in a drum. The light shines through the wood and gives off a soft, honey-coloured glow. <strong>Hung 70 cm above a table, it makes a room feel smaller and kinder.</strong>',
      'It comes with a 2 metre cable and a white ceiling rose, and it is fitted with a bulb you can dim.',
    ],
    options: [
      { label: 'Veneer', choices: [{ name: 'Birch', delta: 0 }, { name: 'Smoked oak', delta: 350 }] },
      { label: 'Cable', choices: [{ name: 'White', delta: 0 }, { name: 'Black', delta: 0 }, { name: 'Natural linen', delta: 120 }] },
    ],
    gallery: [24, 10, 50, 8],
    highlights: [
      ['Glowing veneer', 'A 0.6 mm sheet of birch, thin enough for the light to pass through.'],
      ['Hung low', 'Made to hang 70 cm above a table, with an adjustable cable.'],
      ['Dimmable', 'Works with any trailing-edge dimmer.'],
      ['Flat-packed', 'Ships in a box the size of a pizza, assembles in a minute.'],
    ],
    table: [['Diameter', '45 cm'], ['Height', '30 cm'], ['Weight', '0.9 kg'], ['Cable', '2 m, adjustable'], ['Bulb', 'E27, up to 25 W'], ['Dimmable', 'Yes'], ['Shade', 'Birch veneer'], ['Made in', 'Lysvik, Norway']],
    panels: [
      ['Dimensions', 'Diameter 45 cm, height 30 cm. Cable adjustable to 2 m. Weight 0.9 kg.'],
      ['Materials', 'Birch veneer with a water-based finish, white powder-coated ceiling rose, textile cable.'],
      ['Care', care('Dust with a soft, dry brush. Do not use a wet cloth on the veneer.')],
      ['Delivery', delivery('3-7', '190') + ' Ships flat. Needs a licensed electrician in Norway to hardwire.'],
    ],
    made: { title: 'A shade that nearly burned', text: ['The first veneer shades got too hot. Mia moved to a cooler bulb, cut the vents, and tested for two winters. The result runs cold enough to touch.', 'It is our best seller to first-time customers.'], img: 50 },
    stock: 'In stock, 20 in Lysvik',
    related: ['Eik table 220', 'Ask dining chair', 'Lys floor lamp', 'Bjørk desk'],
  },
};
