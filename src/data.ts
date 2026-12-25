// All copy and data for the RUTE site lives here.
// RUTE, Lysvik and everyone named below are fictional.

export type Ratio = '16/9' | '3/2' | '4/5' | '1/1' | '21/9';

export interface Img {
  id: string; // file name without extension, also the label code
  label: string; // what the final photo should show
  ratio: Ratio;
  tint: [string, string]; // top and bottom colour of the placeholder
}

const I = (n: number, label: string, ratio: Ratio, tint: [string, string]): Img => ({
  id: `img-${String(n).padStart(2, '0')}`,
  label,
  ratio,
  tint,
});

// Exactly 50 image files: public/images/img-01.jpg to img-50.jpg
export const images: Img[] = [
  I(1, 'Empty plaster wall and oak floor in morning light, backdrop behind the 3D couch', '16/9', ['#c9c6bc', '#8f8a7d']),
  I(2, 'Ask chair on the workshop floor', '4/5', ['#d8d4c8', '#a39a88']),
  I(3, 'Furu shelving wall, books and jars', '3/2', ['#e0d6c2', '#b39b74']),
  I(4, 'Eik dining table set for eight', '3/2', ['#d4cbbb', '#8c7558']),
  I(5, 'Bjørk stools stacked by a window', '4/5', ['#e3ddd0', '#b8a888']),
  I(6, 'Ull sofa, close-up of the wool weave', '3/2', ['#cfccc4', '#77746c']),
  I(7, 'Lys lamp lit on a desk at dusk', '4/5', ['#cbc5b8', '#5e5a52']),
  I(8, 'Kitchen with Eik table and Ask chairs', '3/2', ['#dcd7cc', '#9e9481']),
  I(9, 'Living room with Ull sofa and Furu shelf', '3/2', ['#d6d1c5', '#8d8574']),
  I(10, 'Bedroom with Bjørk bedside and Lys pendant', '3/2', ['#e2ded6', '#a8a091']),
  I(11, 'Hallway with Ask bench and coat rail', '4/5', ['#d9d4ca', '#8a8274']),
  I(12, 'Work corner with Bjørk desk', '3/2', ['#dad6cc', '#938b7c']),
  I(13, 'Ask dining chair, studio shot', '4/5', ['#e4e2dc', '#b9b4a8']),
  I(14, 'Ask bench, studio shot', '4/5', ['#e2e0da', '#b2ab9c']),
  I(15, 'Furu open shelf, studio shot', '4/5', ['#e6e0d2', '#c2ad86']),
  I(16, 'Furu wardrobe, studio shot', '4/5', ['#e5dfd1', '#bda67f']),
  I(17, 'Eik dining table, studio shot', '4/5', ['#e1dbd0', '#a08667']),
  I(18, 'Eik sideboard, studio shot', '4/5', ['#dfd9cd', '#957b5c']),
  I(19, 'Bjørk stool, studio shot', '4/5', ['#e8e4da', '#c6b896']),
  I(20, 'Bjørk desk, studio shot', '4/5', ['#e6e2d8', '#bfb090']),
  I(21, 'Ull three-seat sofa, studio shot', '4/5', ['#dcdad4', '#88857d']),
  I(22, 'Ull armchair, studio shot', '4/5', ['#dddbd5', '#8e8a81']),
  I(23, 'Lys floor lamp, studio shot', '4/5', ['#e0ddd6', '#6f6a61']),
  I(24, 'Lys pendant, studio shot', '4/5', ['#dfdcd4', '#6a665d']),
  I(25, 'Journal: a table made from one oak tree', '3/2', ['#d5cdbf', '#7f6a51']),
  I(26, 'Journal: the repair bench on a Tuesday', '3/2', ['#d2cec4', '#837b6c']),
  I(27, 'Journal: wool from the Havøy flock', '3/2', ['#dcd9d0', '#9a968a']),
  I(28, 'Journal: a small flat in Fjellheim', '3/2', ['#dad5ca', '#8e8576']),
  I(29, 'Journal: winter light in the showroom', '3/2', ['#d0d0cc', '#6d6f6c']),
  I(30, 'Journal: the chair that took four years', '3/2', ['#d9d3c6', '#8a7c66']),
  I(31, 'Ingrid and Tor at the bench, faces turned away', '4/5', ['#d3cec3', '#7a7264']),
  I(32, 'The Lysvik workshop from the harbour road', '3/2', ['#cfd0cc', '#6f726d']),
  I(33, 'Timber stacked to dry in the yard', '3/2', ['#d8cfbf', '#8a7454']),
  I(34, 'Hands planing an ash rail', '4/5', ['#ddd6c8', '#9b8a6d']),
  I(35, 'Oil going onto an oak top', '4/5', ['#d9cfbd', '#86684a']),
  I(36, 'The first workshop in 2009, a boat shed', '3/2', ['#cbc8bf', '#6b675e']),
  I(37, 'Lysvik showroom, main floor', '3/2', ['#dcd8cf', '#948c7d']),
  I(38, 'Fjellheim showroom, street front', '3/2', ['#d6d4ce', '#83807a']),
  I(39, 'Havøy showroom in the old dairy', '3/2', ['#ddd8cc', '#99907e']),
  I(40, 'Delivery van on a coast road', '3/2', ['#d1d3d0', '#767a77']),
  I(41, 'Two fitters assembling a wardrobe', '4/5', ['#dbd6cb', '#8f8676']),
  I(42, 'Repair bench with a re-glued chair', '4/5', ['#d7d0c2', '#85745b']),
  I(43, 'Wool and linen covers on a rail', '3/2', ['#dedbd3', '#9c978b']),
  I(44, 'Birch and spruce forest above Lysvik', '21/9', ['#cdd0c8', '#5f6659']),
  I(45, 'Offcuts sorted into bins', '4/5', ['#ddd5c6', '#9b8462']),
  I(46, 'Sheep on the Havøy hills, no people', '3/2', ['#d6d8d0', '#7c8274']),
  I(47, 'Ash swatch, oiled', '1/1', ['#e4ddcd', '#c9b994']),
  I(48, 'Oak swatch, oiled', '1/1', ['#d9c9ad', '#a2814f']),
  I(49, 'Pine swatch, soaped', '1/1', ['#ebdfc3', '#d0b37a']),
  I(50, 'Birch swatch, lacquered', '1/1', ['#efe8d8', '#d8c8a2']),
];

export const img = (n: number): Img => images[n - 1];

/** Generation batches for the photo prompts (docs/image-prompts.md). Each batch is one
 *  unbroken run of photo numbers that share a setting or light and must match. */
export const BATCHES: { name: string; from: number; to: number; note: string }[] = [
  { name: 'Hero backdrop', from: 1, to: 1, note: 'The full-screen wall behind the 3D couch.' },
  { name: 'Collections at home', from: 2, to: 7, note: 'The collections at home and in the workshop: same soft north light, oiled wood floors and pale walls.' },
  { name: 'Five rooms', from: 8, to: 12, note: 'Real flats around Lysvik, same overcast late-morning daylight and camera height.' },
  { name: 'Studio: wood pieces', from: 13, to: 18, note: 'Same warm-grey seamless paper, same soft key light from camera left, same 3/4 camera angle.' },
  { name: 'Studio: birch, wool and light', from: 19, to: 24, note: 'Continues the studio set: identical paper, light and angle as photos 13 to 18.' },
  { name: 'Journal stories', from: 25, to: 30, note: 'Documentary photos for six stories, Norwegian winter and autumn light.' },
  { name: 'The workshop', from: 31, to: 36, note: 'The same workshop building and yard on Kaivegen, grey west-coast day.' },
  { name: 'Showrooms', from: 37, to: 39, note: 'Three showrooms, same furniture range and late-afternoon light.' },
  { name: 'Services and surroundings', from: 40, to: 46, note: 'Coast roads, fitting, repair and the landscape around Lysvik under the same overcast sky.' },
  { name: 'Wood swatches', from: 47, to: 50, note: 'Four macro swatches with one identical camera, lens and raking light.' },
];

export const brand = {
  name: 'RUTE',
  full: 'RUTE Møbelverksted',
  town: 'Lysvik',
  since: 2009,
  tagline: 'Plain furniture for everyday homes, built on the west coast since 2009.',
  email: 'hei@rute.no',
  phone: '+47 55 31 20 09',
  address: 'Kaivegen 14, 5970 Lysvik',
};

export const nav = [
  { label: 'Collections', href: 'collections.html' },
  { label: 'Rooms', href: 'rooms.html' },
  { label: 'Journal', href: 'journal.html' },
  { label: 'Showrooms', href: 'showrooms.html' },
];

export const menu = [
  { n: '01', label: 'Our story', href: 'story.html' },
  { n: '02', label: 'Workshop', href: 'workshop.html' },
  { n: '03', label: 'Collections', href: 'collections.html' },
  { n: '04', label: 'Ask chair', href: 'product.html?p=ask-dining-chair' },
  { n: '05', label: 'Rooms', href: 'rooms.html' },
  { n: '06', label: 'Journal', href: 'journal.html' },
  { n: '07', label: 'Services', href: 'services.html' },
  { n: '08', label: 'Showrooms', href: 'showrooms.html' },
  { n: '09', label: 'Sustainability', href: 'sustainability.html' },
  { n: '10', label: 'Gallery', href: 'gallery.html' },
  { n: '11', label: 'Contact', href: 'contact.html' },
];

export interface Collection {
  n: string;
  name: string;
  wood: string;
  line: [string, string, string];
  count: number;
  img: number;
  from: string;
}

export const collections: Collection[] = [
  { n: '01', name: 'Ask', wood: 'Ash', line: ['Ask:', 'Chairs and benches', 'that take a beating'], count: 9, img: 2, from: '2 450' },
  { n: '02', name: 'Furu', wood: 'Pine', line: ['Furu:', 'Shelving that grows', 'one module at a time'], count: 14, img: 3, from: '1 190' },
  { n: '03', name: 'Eik', wood: 'Oak', line: ['Eik:', 'Tables for long', 'dinners and homework'], count: 7, img: 4, from: '8 900' },
  { n: '04', name: 'Bjørk', wood: 'Birch', line: ['Bjørk:', 'Stools, desks and', 'small useful things'], count: 11, img: 5, from: '890' },
  { n: '05', name: 'Ull', wood: 'Wool', line: ['Ull:', 'Sofas with covers', 'you can take off'], count: 6, img: 6, from: '14 500' },
  { n: '06', name: 'Lys', wood: 'Light', line: ['Lys:', 'Lamps for the', 'dark half of the year'], count: 8, img: 7, from: '1 650' },
];

export interface Product {
  name: string;
  collection: string;
  kind: string;
  price: string;
  dims: string;
  material: string;
  img: number;
  alt: number; // room shot shown on hover
}

export const products: Product[] = [
  { name: 'Ask dining chair', collection: 'Ask', kind: 'Seating', price: '2 450', dims: 'W 46 x D 52 x H 79 cm', material: 'Oiled ash, paper cord seat', img: 13, alt: 8 },
  { name: 'Ask bench 140', collection: 'Ask', kind: 'Seating', price: '4 900', dims: 'W 140 x D 36 x H 45 cm', material: 'Oiled ash', img: 14, alt: 11 },
  { name: 'Furu shelf, 3 bays', collection: 'Furu', kind: 'Storage', price: '5 700', dims: 'W 240 x D 32 x H 200 cm', material: 'Soaped pine', img: 15, alt: 3 },
  { name: 'Furu wardrobe', collection: 'Furu', kind: 'Storage', price: '9 800', dims: 'W 100 x D 60 x H 200 cm', material: 'Soaped pine, linen pulls', img: 16, alt: 10 },
  { name: 'Eik table 220', collection: 'Eik', kind: 'Tables', price: '18 400', dims: 'W 220 x D 90 x H 74 cm', material: 'Oiled oak', img: 17, alt: 4 },
  { name: 'Eik sideboard', collection: 'Eik', kind: 'Storage', price: '13 900', dims: 'W 180 x D 45 x H 78 cm', material: 'Oiled oak', img: 18, alt: 9 },
  { name: 'Bjørk stool', collection: 'Bjørk', kind: 'Seating', price: '890', dims: 'Ø 32 x H 46 cm', material: 'Lacquered birch', img: 19, alt: 5 },
  { name: 'Bjørk desk', collection: 'Bjørk', kind: 'Tables', price: '6 200', dims: 'W 120 x D 60 x H 73 cm', material: 'Lacquered birch', img: 20, alt: 12 },
  { name: 'Ull sofa, 3 seats', collection: 'Ull', kind: 'Seating', price: '24 900', dims: 'W 214 x D 92 x H 76 cm', material: 'Pine frame, Havøy wool cover', img: 21, alt: 9 },
  { name: 'Ull armchair', collection: 'Ull', kind: 'Seating', price: '12 400', dims: 'W 84 x D 88 x H 76 cm', material: 'Pine frame, Havøy wool cover', img: 22, alt: 6 },
  { name: 'Lys floor lamp', collection: 'Lys', kind: 'Lighting', price: '3 300', dims: 'Ø 40 x H 150 cm', material: 'Ash stem, linen shade', img: 23, alt: 7 },
  { name: 'Lys pendant', collection: 'Lys', kind: 'Lighting', price: '1 650', dims: 'Ø 45 x H 30 cm', material: 'Birch veneer', img: 24, alt: 10 },
];

export interface Room {
  name: string;
  en: string;
  text: string;
  img: number;
  items: string[];
}

export const rooms: Room[] = [
  { name: 'Kjøkken', en: 'Kitchen', text: 'One long table, chairs that stack, and nothing that minds a spilled glass of milk.', img: 8, items: ['Eik table 220', 'Ask dining chair', 'Lys pendant'] },
  { name: 'Stue', en: 'Living room', text: 'A sofa deep enough to sleep on and a shelf that can follow you to the next flat.', img: 9, items: ['Ull sofa, 3 seats', 'Furu shelf, 3 bays', 'Lys floor lamp'] },
  { name: 'Soverom', en: 'Bedroom', text: 'Fewer things, closer to the bed. A wardrobe that shuts quietly at six in the morning.', img: 10, items: ['Furu wardrobe', 'Bjørk stool', 'Lys pendant'] },
  { name: 'Gang', en: 'Hallway', text: 'Somewhere to sit and pull boots off, and a rail for four wet jackets.', img: 11, items: ['Ask bench 140', 'Furu shelf, 3 bays'] },
  { name: 'Arbeidsrom', en: 'Work corner', text: 'A desk that fits under a window and a stool you can push away when the day is done.', img: 12, items: ['Bjørk desk', 'Bjørk stool', 'Lys floor lamp'] },
];

export interface Story {
  n: string;
  title: string;
  dek: string;
  date: string;
  read: string;
  img: number;
}

export const stories: Story[] = [
  { n: '01', title: 'One oak, eleven tables', dek: 'A storm took down a 180-year-old oak near Vossestrand. <strong>We bought the whole tree.</strong>', date: '28 Nov 2026', read: '7 min', img: 25 },
  { n: '02', title: 'Tuesdays at the repair bench', dek: 'Every Tuesday, Tor fixes chairs people bring back. Some are <strong>ours from 2010.</strong>', date: '9 Nov 2026', read: '5 min', img: 26 },
  { n: '03', title: 'Wool from the Havøy flock', dek: 'Our sofa covers start with <strong>140 sheep</strong> and a farmer called Sigrun Lid.', date: '17 Oct 2026', read: '6 min', img: 27 },
  { n: '04', title: '38 square metres in Fjellheim', dek: 'How a nurse and a teacher furnished a one-bedroom flat with <strong>nine pieces.</strong>', date: '2 Oct 2026', read: '4 min', img: 28 },
  { n: '05', title: 'Lamps for the dark half', dek: 'From October to March, Lysvik gets about <strong>six hours of daylight</strong>. Here is how we light rooms for it.', date: '12 Sep 2026', read: '5 min', img: 29 },
  { n: '06', title: 'The chair that took four years', dek: 'Ingrid drew the Ask chair in 2013. It reached the shop floor in 2017. What changed.', date: '20 Aug 2026', read: '8 min', img: 30 },
];

export const showrooms = [
  { name: 'Lysvik', role: 'Workshop and flagship', address: 'Kaivegen 14, 5970 Lysvik', hours: [10, 18], sat: [10, 16], img: 37, x: 0.28, y: 0.62 },
  { name: 'Fjellheim', role: 'City showroom', address: 'Torggata 3, 5016 Fjellheim', hours: [11, 19], sat: [10, 17], img: 38, x: 0.55, y: 0.4 },
  { name: 'Havøy', role: 'Showroom in the old dairy', address: 'Meierivegen 2, 5960 Havøy', hours: [11, 17], sat: [11, 15], img: 39, x: 0.18, y: 0.3 },
];

export const services = [
  { n: '01', name: 'Delivery', price: 'From 490 kr', text: 'We bring it in, unwrap it and take the cardboard away. Two people, a van, a booked two-hour window. Anywhere between Stavanger and Ålesund in our own vans, the rest of Norway with a partner.', img: 40 },
  { n: '02', name: 'Assembly', price: 'From 690 kr', text: 'Wardrobes, beds and shelving walls put together and fixed to the wall. Usually done in under two hours.', img: 41 },
  { n: '03', name: 'Repairs', price: 'Free for 10 years', text: 'Loose joints, broken cord seats, worn oil. Bring it to any showroom. Ten years free on everything we make, fair prices after that.', img: 42 },
  { n: '04', name: 'New covers', price: 'From 2 900 kr', text: 'Every Ull sofa and armchair cover zips off. Order a new one in wool or linen when the old one has done its job.', img: 43 },
];

export const timeline = [
  { year: '2009', title: 'A boat shed', text: 'Ingrid Aasheim and Tor Brekke rent a boat shed on the Lysvik harbour and make kitchen tables for neighbours.', img: 36 },
  { year: '2012', title: 'The first shop', text: 'A front room on Kaivegen becomes a shop. Eleven products, all in pine and ash.', img: 32 },
  { year: '2017', title: 'The Ask chair', text: 'After four years of drawings and 23 prototypes, the Ask chair goes on sale. It is still our best seller.', img: 34 },
  { year: '2021', title: 'Havøy wool', text: 'Sofa covers move to wool from one flock on Havøy, spun 40 km away.', img: 46 },
  { year: '2024', title: 'Three showrooms', text: 'Fjellheim and the old dairy on Havøy open. The workshop grows to 26 people.', img: 39 },
  { year: '2026', title: 'Ten-year repairs', text: 'Free repairs extend to ten years on everything we have ever made.', img: 42 },
];

export const process = [
  { n: '01', name: 'Choose the tree', text: 'Ash, oak, pine and birch from Norwegian and Swedish forests, bought as logs whenever we can.', img: 33 },
  { n: '02', name: 'Dry it slowly', text: 'Boards air-dry in the yard for up to two years, then finish in a kiln at 8% moisture.', img: 44 },
  { n: '03', name: 'Cut and join', text: 'Mortise and tenon, dowels and wedges. Screws only where you will want to take it apart.', img: 34 },
  { n: '04', name: 'Oil and soap', text: 'Three coats of hardwax oil on oak and ash. Pine gets soap flakes, the old Norwegian way.', img: 35 },
];

export const materials = [
  { name: 'Ash', no: 'Ask', text: 'Bends without breaking. Chairs and benches.', img: 47 },
  { name: 'Oak', no: 'Eik', text: 'Heavy, slow, almost indestructible. Tables.', img: 48 },
  { name: 'Pine', no: 'Furu', text: 'Light and soft, ages to honey. Shelving.', img: 49 },
  { name: 'Birch', no: 'Bjørk', text: 'Pale and even. Small pieces and lamps.', img: 50 },
];

export const numbers = [
  { v: 26, unit: '', label: 'people in the workshop' },
  { v: 92, unit: '%', label: 'of our wood from within 600 km' },
  { v: 10, unit: ' yrs', label: 'of free repairs on everything' },
  { v: 1840, unit: '', label: 'pieces repaired in 2025' },
];

export const quotes = [
  { q: 'We bought the Eik table when our first child was born. <strong>She is fourteen now and does her homework on it.</strong>', who: 'Marit Hovland, Fjellheim' },
  { q: 'Tor fixed a chair leg I broke standing on it to change a bulb. <strong class="hl">He did not even sigh.</strong>', who: 'Even Sæther, Lysvik' },
  { q: 'The sofa cover went in the wash after a party. <strong>It came out fine.</strong> So did we, mostly.', who: 'Aud and Kristoffer Nes, Havøy' },
];

export const faq = [
  { q: 'How long does delivery take?', a: 'Items in stock arrive in 5-10 working days. Made-to-order pieces take 6-8 weeks, and we tell you the week when you order.' },
  { q: 'Can I see a piece before I buy it?', a: 'Yes. All three showrooms carry the full range of chairs and sofas. Tables and wardrobes are shown in at least two sizes.' },
  { q: 'What does the ten-year repair cover?', a: '<strong>Joints, seats, drawers, hinges and the finish.</strong> It does not cover burns or damage from moving it yourself, but we will still quote a fair price.' },
  { q: 'Do you buy back old RUTE furniture?', a: 'We take back any RUTE piece, repair it and sell it in the Havøy showroom. You get <strong>a credit of 30%</strong> of what you paid.' },
];

/** URL slug of a product, e.g. "Ask dining chair" becomes "ask-dining-chair". */
export const slugOf = (name: string) =>
  name.toLowerCase().replace(/ø/g, 'o').replace(/å/g, 'a').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Address of a product page. All 12 products share product.html and pick their content from ?p=. */
export const productHref = (p: Product | string) => `product.html?p=${slugOf(typeof p === 'string' ? p : p.name)}`;
