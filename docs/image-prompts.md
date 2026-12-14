# RUTE: image prompts for all 50 photos

The site uses exactly 50 different photos, numbered 1 to 50. Each number below is one photo slot (`public/images/img-NN.jpg`) and each prompt is complete on its own: the shared style, the crops, the light, the people rule, the edges and the output size are written into every prompt, so you can copy one block into any generator without reading the rest of this file. Paste only the text inside the grey block.

## How the pictures are cropped

The site never shows a photo at only one shape. The same file is cropped by the layout into tall tiles (4:5), wide frames (3:2), wide strips (21:9), square thumbnails, thin accordion slivers on the home page (about 0.22:1 on desktop) and tiny pills (about 2.1:1) that sit between the words of the scrolling headlines. Every crop keeps the middle of the picture. That is why each prompt lists its crops, says how much of the frame the tightest crop keeps, and asks for the subject in the middle half, slightly off centre. When a result puts the subject near an edge, regenerate it.

## Batches

Photos are numbered in batch order, so each batch is one unbroken run of numbers. Generate each batch in one sitting with the same tool, model, version and settings. Make the first photo of a batch, pick the best result, then use it as a style or image reference for the rest of that batch (text alone will not keep a room, a building or a studio the same). Use a new seed for every photo.

| Batch | Photos | What must match |
|---|---|---|
| 1. Hero backdrop | 1 | The full-screen wall behind the 3D couch. |
| 2. Collections at home | 2 to 7 | The collections at home and in the workshop: same soft north light, oiled wood floors and pale walls. |
| 3. Five rooms | 8 to 12 | Real flats around Lysvik, same overcast late-morning daylight and camera height. |
| 4. Studio: wood pieces | 13 to 18 | Same warm-grey seamless paper, same soft key light from camera left, same 3/4 camera angle. |
| 5. Studio: birch, wool and light | 19 to 24 | Continues the studio set: identical paper, light and angle as photos 13 to 18. |
| 6. Journal stories | 25 to 30 | Documentary photos for six stories, Norwegian winter and autumn light. |
| 7. The workshop | 31 to 36 | The same workshop building and yard on Kaivegen, grey west-coast day. |
| 8. Showrooms | 37 to 39 | Three showrooms, same furniture range and late-afternoon light. |
| 9. Services and surroundings | 40 to 46 | Coast roads, fitting, repair and the landscape around Lysvik under the same overcast sky. |
| 10. Wood swatches | 47 to 50 | Four macro swatches with one identical camera, lens and raking light. |

People appear in 8 of the 50 photos (26, 28, 29, 31, 34, 35, 40, 41), always from behind, from the side at a distance or cropped at the shoulders. No faces, no portraits. None of these is used as a headline pill.

## Rules for the edges

Every picture must fill the canvas to all four edges: no white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture. Each prompt repeats this. A generator's own corner watermark or badge cannot be removed by a prompt: regenerate, or use a tool or plan that does not add one, and do not save that file. As a safety net, the import script (`npm run photos -- --trim`) cuts away a plain flat-colour border if one slips through.

## Tool settings

Midjourney: add `--ar 4:5 --style raw --q 2 --no text, logo, watermark, border, frame` (with the ratio from the prompt). Other tools: choose the ratio from the OUTPUT line, the highest quality and resolution available, and turn off any "enhance", "beautify" or style presets. If the tool tops out below the OUTPUT size, generate at its largest size and upscale once with a photographic (not painterly) upscaler.

## File names

Name every file with its number first, then a short slug, for example `1-empty-plaster-wall-and-oak-floor.jpg` or `44-birch-and-spruce-forest-above-lysvik.jpg`. The number is the slot: photo 7 becomes `img-07.jpg` on the site. Put all files in one folder and run `npm run photos -- <folder>`; the script reads only the leading number, so `7-lamp.png`, `07 lamp.webp` and `img-07.jpg` all work.

| # | File name | Ratio | Output |
|---|---|---|---|
| 1 | `1-empty-plaster-wall-and-oak-floor.jpg` | 16:9 | 5760 x 3240 |
| 2 | `2-ask-chair-on-the-workshop-floor.jpg` | 4:5 | 4800 x 6000 |
| 3 | `3-furu-shelving-wall-books-and-jars.jpg` | 3:2 | 6000 x 4000 |
| 4 | `4-eik-dining-table-set-for-eight.jpg` | 3:2 | 6000 x 4000 |
| 5 | `5-bjork-stools-stacked-by-a-window.jpg` | 4:5 | 4800 x 6000 |
| 6 | `6-ull-sofa-close-up-of-the-wool.jpg` | 3:2 | 6000 x 4000 |
| 7 | `7-lys-lamp-lit-on-a-desk.jpg` | 4:5 | 4800 x 6000 |
| 8 | `8-kitchen-with-eik-table-and-ask-chairs.jpg` | 3:2 | 6000 x 4000 |
| 9 | `9-living-room-with-ull-sofa-and-furu.jpg` | 3:2 | 6000 x 4000 |
| 10 | `10-bedroom-with-bjork-bedside-and-lys-pendant.jpg` | 3:2 | 6000 x 4000 |
| 11 | `11-hallway-with-ask-bench-and-coat-rail.jpg` | 4:5 | 4800 x 6000 |
| 12 | `12-work-corner-with-bjork-desk.jpg` | 3:2 | 6000 x 4000 |
| 13 | `13-ask-dining-chair-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 14 | `14-ask-bench-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 15 | `15-furu-open-shelf-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 16 | `16-furu-wardrobe-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 17 | `17-eik-dining-table-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 18 | `18-eik-sideboard-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 19 | `19-bjork-stool-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 20 | `20-bjork-desk-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 21 | `21-ull-three-seat-sofa-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 22 | `22-ull-armchair-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 23 | `23-lys-floor-lamp-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 24 | `24-lys-pendant-studio-shot.jpg` | 4:5 | 4800 x 6000 |
| 25 | `25-a-table-made-from-one-oak-tree.jpg` | 3:2 | 6000 x 4000 |
| 26 | `26-the-repair-bench-on-a-tuesday.jpg` | 3:2 | 6000 x 4000 |
| 27 | `27-wool-from-the-havoy-flock.jpg` | 3:2 | 6000 x 4000 |
| 28 | `28-a-small-flat-in-fjellheim.jpg` | 3:2 | 6000 x 4000 |
| 29 | `29-winter-light-in-the-showroom.jpg` | 3:2 | 6000 x 4000 |
| 30 | `30-the-chair-that-took-four-years.jpg` | 3:2 | 6000 x 4000 |
| 31 | `31-ingrid-and-tor-at-the-bench-faces.jpg` | 4:5 | 4800 x 6000 |
| 32 | `32-the-lysvik-workshop-from-the-harbour-road.jpg` | 3:2 | 6000 x 4000 |
| 33 | `33-timber-stacked-to-dry-in-the-yard.jpg` | 3:2 | 6000 x 4000 |
| 34 | `34-hands-planing-an-ash-rail.jpg` | 4:5 | 4800 x 6000 |
| 35 | `35-oil-going-onto-an-oak-top.jpg` | 4:5 | 4800 x 6000 |
| 36 | `36-the-first-workshop-in-2009-a-boat.jpg` | 3:2 | 6000 x 4000 |
| 37 | `37-lysvik-showroom-main-floor.jpg` | 3:2 | 6000 x 4000 |
| 38 | `38-fjellheim-showroom-street-front.jpg` | 3:2 | 6000 x 4000 |
| 39 | `39-havoy-showroom-in-the-old-dairy.jpg` | 3:2 | 6000 x 4000 |
| 40 | `40-delivery-van-on-a-coast-road.jpg` | 3:2 | 6000 x 4000 |
| 41 | `41-two-fitters-assembling-a-wardrobe.jpg` | 4:5 | 4800 x 6000 |
| 42 | `42-repair-bench-with-a-re-glued-chair.jpg` | 4:5 | 4800 x 6000 |
| 43 | `43-wool-and-linen-covers-on-a-rail.jpg` | 3:2 | 6000 x 4000 |
| 44 | `44-birch-and-spruce-forest-above-lysvik.jpg` | 21:9 | 7000 x 3000 |
| 45 | `45-offcuts-sorted-into-bins.jpg` | 4:5 | 4800 x 6000 |
| 46 | `46-sheep-on-the-havoy-hills-no-people.jpg` | 3:2 | 6000 x 4000 |
| 47 | `47-ash-swatch-oiled.jpg` | 1:1 | 5000 x 5000 |
| 48 | `48-oak-swatch-oiled.jpg` | 1:1 | 5000 x 5000 |
| 49 | `49-pine-swatch-soaped.jpg` | 1:1 | 5000 x 5000 |
| 50 | `50-birch-swatch-lacquered.jpg` | 1:1 | 5000 x 5000 |

# Batch 1: Hero backdrop (photo 1)

The full-screen wall behind the 3D couch.

### 1. Empty plaster wall and oak floor in morning light, backdrop behind the 3D couch

File: `1-empty-plaster-wall-and-oak-floor.jpg`. Used on: home page. Generate at 16:9.

```text
A realistic photograph. An empty corner of a living room in an old timber house in Lysvik on the Norwegian west coast: a lime-plastered wall in warm pale grey with a soft uneven trowel texture, a wide-plank oiled oak floor, a low skirting board, and on the far left edge a tall window throwing a long, soft patch of morning light across the wall and floor. The room is deliberately bare so a 3D couch can be placed over the middle later: nothing stands in the centre of the frame.

COMPOSITION: Camera at seated eye height, about 110 cm, angled roughly 20 degrees off the wall so the skirting line runs gently downhill from left to right; the window light falls off-centre to the left and fades unevenly toward the right; a single dried grass stem in a stoneware jug stands at the far right edge, half cut by the frame.

LIGHT: Low, cool-white Nordic morning sun diffused through a thin linen curtain, with soft-edged light and gentle falloff into a darker right side.

CROPS: the website shows this one picture in several shapes: a 0.49:1 full-screen hero on phones (keeps the middle 28% of the width); a 1.45:1 full-screen hero on desktop (keeps the middle 82% of the width). So the tallest crop keeps only the middle 28% of the width: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Phones show only the middle 28% of the width: let that strip hold plain wall, the floor line and the soft edge of the window light, with no object in it. Leave the middle third calm and empty from floor to ceiling; white HVERDAG and RUTE lettering will sit over the top-left and bottom-right areas, so keep those areas low in detail and mid-toned.

COLOUR: overall tones running from about #c9c6bc at the top to about #8f8a7d at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 16:9 landscape, 5760 x 3240 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 2: Collections at home (photos 2 to 7)

The collections at home and in the workshop: same soft north light, oiled wood floors and pale walls.

### 2. Ask chair on the workshop floor

File: `2-ask-chair-on-the-workshop-floor.jpg`. Used on: home page, Workshop, Collections, Product, Journal, Showrooms, Sustainability, Gallery, Contact. Generate at 4:5. Same batch as: 3, 4, 5, 6, 7.

```text
A realistic photograph. The Ask dining chair, a light stackable chair in pale oiled ash with a steam-bent back rail and a woven paper-cord seat, standing alone on the swept concrete floor of a small furniture workshop, with a workbench, clamps on a wall rack and a few ash offcuts softly out of focus behind it.

COMPOSITION: Three-quarter view from slightly above, the chair placed a little right of centre and turned about 30 degrees, one back leg nearer the camera than the other; a few wood shavings lie unevenly on the floor to the left; the background bench runs at an angle, not parallel to the frame. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast daylight from tall workshop windows on the left, gentle shadow under the seat.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.00:1 square thumbnail on desktop and phones (keeps the middle 80% of the height); a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #d8d4c8 at the top to about #a39a88 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 3. Furu shelving wall, books and jars

File: `3-furu-shelving-wall-books-and-jars.jpg`. Used on: home page, Collections, Gallery. Generate at 3:2. Same batch as: 2, 4, 5, 6, 7.

```text
A realistic photograph. A Furu shelving wall in a family home: a modular open shelf system in soaped pine, filled in a lived-in way with paperbacks lying and standing, glass storage jars of oats, lentils and coffee beans, a stack of plates, a small plant in a clay pot and a folded wool blanket.

COMPOSITION: Shot from a step to the side at an angle of about 25 degrees so the shelves recede slightly; the busiest group of objects sits just left of centre, one shelf is noticeably fuller than the others, a book leans crookedly, and one jar is half empty. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft north-facing window light from the right, gentle and even with mild falloff.

CROPS: the website shows this one picture in several shapes: a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e0d6c2 at the top to about #b39b74 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 4. Eik dining table set for eight

File: `4-eik-dining-table-set-for-eight.jpg`. Used on: home page, Collections, Product, Gallery. Generate at 3:2. Same batch as: 2, 3, 5, 6, 7.

```text
A realistic photograph. A long Eik dining table in oiled oak set for eight on a weekday evening: mismatched stoneware plates, plain water glasses, a breadboard with a half-cut sourdough loaf, a jug of water, cutlery laid casually, linen napkins in different states of folding, with Ask chairs pulled out at different angles.

COMPOSITION: Viewed from a standing position at one corner of the table looking along its length at an angle, the table running diagonally from lower left toward the upper right; the bread and jug form the busiest area slightly left of centre; one chair is pushed back as if someone just stood up. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Late-afternoon window light from the left mixed with a warm pendant overhead, natural and slightly uneven.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #d4cbbb at the top to about #8c7558 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 5. Bjørk stools stacked by a window

File: `5-bjork-stools-stacked-by-a-window.jpg`. Used on: home page, Our story, Collections, Product, Services, Gallery. Generate at 4:5. Same batch as: 2, 3, 4, 6, 7.

```text
A realistic photograph. Five Bjørk stools in pale birch with round seats, stacked loosely by a tall window in a timber house; one stool stands apart beside the stack holding a mug and a folded newspaper with no readable text.

COMPOSITION: Low camera at knee height, three-quarter angle; the stack sits right of centre and leans very slightly, the lone stool is nearer the camera on the left; window frame cuts diagonally through the upper part of the frame. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Bright but soft side light from the window, leaving the far side of the stack in gentle shade.

CROPS: the website shows this one picture in several shapes: a 0.80:1 hover preview card on desktop and phones (keeps the full frame); a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height); a 2.33:1 photo frame on desktop and phones (keeps the middle 34% of the height). So the widest crop keeps only the middle 34% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e3ddd0 at the top to about #b8a888 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 6. Ull sofa, close-up of the wool weave

File: `6-ull-sofa-close-up-of-the-wool.jpg`. Used on: home page, Collections, Gallery. Generate at 3:2. Same batch as: 2, 3, 4, 5, 7.

```text
A realistic photograph. A close-up of the Ull sofa's cover in heavy moss-green Havøy wool twill: the diagonal weave, a seam with visible stitching, the rounded front edge of a seat cushion and a fold where the cushion meets the arm.

COMPOSITION: Macro-like close view at a raking angle, the seam running diagonally from lower left to upper right, sharp focus on a band across the middle with soft falloff to the edges; a single loose wool fibre on the surface. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Low side light from the right that brings out the twill texture.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame). So the tallest crop keeps only the middle 53% of the width: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #cfccc4 at the top to about #77746c at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 7. Lys lamp lit on a desk at dusk

File: `7-lys-lamp-lit-on-a-desk.jpg`. Used on: home page, Collections, Gallery. Generate at 4:5. Same batch as: 2, 3, 4, 5, 6.

```text
A realistic photograph. The Lys table lamp, a simple lamp with a pale ash stem and a pleated off-white linen shade, switched on and glowing on a small oak desk at dusk, next to an open notebook with blank pages, a pencil and a cold cup of tea.

COMPOSITION: Three-quarter view from standing height, lamp placed left of centre, desk edge running at an angle; the window behind shows deep blue dusk; the pencil lies crooked across the notebook. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Blue hour outside with warm lamplight inside, the lamp the brightest point, natural exposure with soft shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 0.80:1 hover preview card on desktop and phones (keeps the full frame); a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height). So the widest crop keeps only the middle 53% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #cbc5b8 at the top to about #5e5a52 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 3: Five rooms (photos 8 to 12)

Real flats around Lysvik, same overcast late-morning daylight and camera height.

### 8. Kitchen with Eik table and Ask chairs

File: `8-kitchen-with-eik-table-and-ask-chairs.jpg`. Used on: home page, Collections, Product, Rooms, Gallery. Generate at 3:2. Same batch as: 9, 10, 11, 12.

```text
A realistic photograph. A real family kitchen in a Lysvik flat with an Eik table in oiled oak and four Ask chairs: a fruit bowl, a child's drawing paper with no readable marks, a coffee press and two mugs on the table, white kitchen units and a tiled splashback behind.

COMPOSITION: From the kitchen doorway at an angle, the table sitting right of centre and running diagonally; one chair turned outward; a tea towel hangs unevenly on the oven door at the left edge. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Overcast late-morning daylight from a window on the right, soft and even.

CROPS: the website shows this one picture in several shapes: a 0.63:1 photo frame on phones (keeps the middle 42% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 0.97:1 photo frame on desktop (keeps the middle 65% of the width); a 1.00:1 square thumbnail on desktop and phones (keeps the middle 67% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 84% of the height). So the tallest crop keeps only the middle 42% of the width and the widest crop keeps only the middle 84% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #dcd7cc at the top to about #9e9481 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 9. Living room with Ull sofa and Furu shelf

File: `9-living-room-with-ull-sofa-and-furu.jpg`. Used on: home page, Collections, Rooms, Gallery. Generate at 3:2. Same batch as: 8, 10, 11, 12.

```text
A realistic photograph. A living room in a 1950s flat with the Ull three-seat sofa in moss-green wool and a Furu shelf against a pale wall, a worn rug, a reading lamp, a blanket thrown over one arm and a stack of magazines with no readable covers.

COMPOSITION: Wide view from a corner at standing height, the sofa running at an angle from left to right just below centre, the shelf off to the right; one cushion slumped, the rug slightly crooked. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast daylight from windows on the left, gentle falloff toward the right.

CROPS: the website shows this one picture in several shapes: a 0.22:1 photo frame on desktop (keeps the middle 15% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 84% of the height); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height); a 4.61:1 photo frame on phones (keeps the middle 33% of the height). So the tallest crop keeps only the middle 15% of the width and the widest crop keeps only the middle 33% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

This photo is used as a tall narrow sliver in the home page accordion, so place the sofa arm and blanket, the most recognisable detail, in the middle vertical band.

COLOUR: overall tones running from about #d6d1c5 at the top to about #8d8574 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 10. Bedroom with Bjørk bedside and Lys pendant

File: `10-bedroom-with-bjork-bedside-and-lys-pendant.jpg`. Used on: home page, Collections, Product, Rooms, Gallery. Generate at 3:2. Same batch as: 8, 9, 11, 12.

```text
A realistic photograph. A bedroom under a sloping timber ceiling with a Bjørk bedside table in pale birch, a Lys pendant lamp hanging low beside the bed, rumpled linen bedding in oat and grey, a glass of water and a paperback on the bedside table.

COMPOSITION: From the foot of the bed at an angle, the bedside table and pendant sitting in the middle vertical band slightly left of centre; the duvet half pulled back; the ceiling slope cutting diagonally across the top. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft morning light from a small roof window, cool and gentle.

CROPS: the website shows this one picture in several shapes: a 0.22:1 photo frame on desktop (keeps the middle 15% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 84% of the height); a 4.61:1 photo frame on phones (keeps the middle 33% of the height). So the tallest crop keeps only the middle 15% of the width and the widest crop keeps only the middle 33% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Used as a tall narrow sliver in the home page accordion: keep the pendant and bedside table in the middle vertical band.

COLOUR: overall tones running from about #e2ded6 at the top to about #a8a091 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 11. Hallway with Ask bench and coat rail

File: `11-hallway-with-ask-bench-and-coat-rail.jpg`. Used on: home page, Collections, Product, Rooms, Gallery. Generate at 4:5. Same batch as: 8, 9, 10, 12.

```text
A realistic photograph. A narrow hallway in an old house with an Ask bench in pale ash and a simple wall coat rail above it: two wool coats, a knitted hat, rubber boots on a mat and a canvas tote bag on the bench.

COMPOSITION: View down the hallway at a slight angle so the walls converge unevenly; the bench is in the middle vertical band; one boot has fallen over; coats hang at different heights. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Daylight from a glazed front door at the far end, mixing with darker foreground.

CROPS: the website shows this one picture in several shapes: a 0.22:1 photo frame on desktop (keeps the middle 27% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the full frame); a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 45% of the height); a 4.61:1 photo frame on phones (keeps the middle 17% of the height). So the tallest crop keeps only the middle 27% of the width and the widest crop keeps only the middle 17% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Used as a tall narrow sliver in the home page accordion: keep the bench, coats and boots in the middle vertical band.

COLOUR: overall tones running from about #d9d4ca at the top to about #8a8274 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 12. Work corner with Bjørk desk

File: `12-work-corner-with-bjork-desk.jpg`. Used on: home page, Collections, Rooms, Gallery. Generate at 3:2. Same batch as: 8, 9, 10, 11.

```text
A realistic photograph. A small work corner under a window with a Bjørk desk in birch, a laptop closed, a ceramic pen pot, a stack of papers with no readable text, a desk lamp and a wool cardigan over the back of an Ask chair.

COMPOSITION: Three-quarter view from behind and to the side of the chair, desk and chair in the middle vertical band; the chair pushed back at an angle; a plant on the windowsill partly cut by the frame. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Grey overcast daylight from the window, soft and even.

CROPS: the website shows this one picture in several shapes: a 0.22:1 photo frame on desktop (keeps the middle 15% of the width); a 0.80:1 hover preview card on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 84% of the height); a 4.61:1 photo frame on phones (keeps the middle 33% of the height). So the tallest crop keeps only the middle 15% of the width and the widest crop keeps only the middle 33% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Used as a tall narrow sliver in the home page accordion: keep desk and chair in the middle vertical band.

COLOUR: overall tones running from about #dad6cc at the top to about #938b7c at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 4: Studio: wood pieces (photos 13 to 18)

Same warm-grey seamless paper, same soft key light from camera left, same 3/4 camera angle.

### 13. Ask dining chair, studio shot

File: `13-ask-dining-chair-studio-shot.jpg`. Used on: home page, Workshop, Collections, Product, Rooms, Journal story, Showrooms, Sustainability, Gallery. Generate at 4:5. Same batch as: 14, 15, 16, 17, 18.

```text
A realistic photograph. The Ask dining chair in pale oiled ash with a steam-bent back rail and a woven natural paper-cord seat, photographed alone in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view, chair turned about 35 degrees to the right, camera at seat height; chair placed slightly left of centre with more space on the right; real wood grain and slight colour variation between the parts. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.00:1 square thumbnail on desktop and phones (keeps the middle 80% of the height); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e4e2dc at the top to about #b9b4a8 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 14. Ask bench, studio shot

File: `14-ask-bench-studio-shot.jpg`. Used on: home page, Collections, Product. Generate at 4:5. Same batch as: 13, 15, 16, 17, 18.

```text
A realistic photograph. The Ask bench, a 140 cm bench in pale oiled ash with tapered legs and a solid seat, photographed alone in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view from slightly above, the bench running diagonally from lower left to upper right, set a little right of centre so the near end is larger. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e2e0da at the top to about #b2ab9c at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 15. Furu open shelf, studio shot

File: `15-furu-open-shelf-studio-shot.jpg`. Used on: home page, Collections, Gallery. Generate at 4:5. Same batch as: 13, 14, 16, 17, 18.

```text
A realistic photograph. The Furu open shelf, a tall freestanding shelf in soaped pine with four shelves and visible finger joints, empty, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 30 degrees, camera at chest height, shelf slightly right of centre; knots in the pine visible. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #e6e0d2 at the top to about #c2ad86 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 16. Furu wardrobe, studio shot

File: `16-furu-wardrobe-studio-shot.jpg`. Used on: home page, Our story, Workshop, Collections, Journal, Services, Showrooms, Sustainability, Contact. Generate at 4:5. Same batch as: 13, 14, 15, 17, 18.

```text
A realistic photograph. The Furu wardrobe, a two-door wardrobe in soaped pine with simple turned wooden knobs, one door slightly ajar showing a hanging rail, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 25 degrees, wardrobe slightly left of centre; the open door breaks the outline on one side only. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e5dfd1 at the top to about #bda67f at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 17. Eik dining table, studio shot

File: `17-eik-dining-table-studio-shot.jpg`. Used on: home page, Collections, Product, Gallery. Generate at 4:5. Same batch as: 13, 14, 15, 16, 18.

```text
A realistic photograph. The Eik dining table in oiled oak, 220 by 90 cm, with a thick top and square legs set in from the corners, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view from standing height so the top recedes diagonally; table slightly right of centre; strong oak grain and a few natural medullary flecks. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #e1dbd0 at the top to about #a08667 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 18. Eik sideboard, studio shot

File: `18-eik-sideboard-studio-shot.jpg`. Used on: home page, Collections. Generate at 4:5. Same batch as: 13, 14, 15, 16, 17.

```text
A realistic photograph. The Eik sideboard in oiled oak, low and long with three sliding doors and a plinth base, one door slid half open, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 30 degrees, camera at hip height, sideboard slightly left of centre, the open door on the far side only. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #dfd9cd at the top to about #957b5c at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 5: Studio: birch, wool and light (photos 19 to 24)

Continues the studio set: identical paper, light and angle as photos 13 to 18.

### 19. Bjørk stool, studio shot

File: `19-bjork-stool-studio-shot.jpg`. Used on: home page, Collections, Product, Rooms, Journal story, Gallery. Generate at 4:5. Same batch as: 20, 21, 22, 23, 24.

```text
A realistic photograph. The Bjørk stool in pale birch with a round dished seat and three splayed legs joined by a ring, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view from slightly above, stool slightly right of centre, turned so the three legs fall unevenly. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e8e4da at the top to about #c6b896 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 20. Bjørk desk, studio shot

File: `20-bjork-desk-studio-shot.jpg`. Used on: home page, Collections. Generate at 4:5. Same batch as: 19, 21, 22, 23, 24.

```text
A realistic photograph. The Bjørk desk in birch with a slim top, one shallow drawer and splayed legs, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 35 degrees, camera at seated eye height, desk slightly left of centre, drawer pulled out a few centimetres. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e6e2d8 at the top to about #bfb090 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 21. Ull three-seat sofa, studio shot

File: `21-ull-three-seat-sofa-studio-shot.jpg`. Used on: Workshop, Collections, Product, Journal, Showrooms, Sustainability, Gallery, Contact. Generate at 4:5. Same batch as: 19, 20, 22, 23, 24.

```text
A realistic photograph. The Ull three-seat sofa with a pine frame and loose cushions covered in heavy moss-green Havøy wool twill, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 30 degrees, camera at seated eye height, sofa slightly right of centre; the cushions slightly uneven, one seat cushion pushed back a little. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #dcdad4 at the top to about #88857d at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 22. Ull armchair, studio shot

File: `22-ull-armchair-studio-shot.jpg`. Used on: Collections. Generate at 4:5. Same batch as: 19, 20, 21, 23, 24.

```text
A realistic photograph. The Ull armchair with a pine frame and loose cushions in moss-green Havøy wool twill, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view turned about 40 degrees, armchair slightly left of centre, back cushion leaning very slightly. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #dddbd5 at the top to about #8e8a81 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 23. Lys floor lamp, studio shot

File: `23-lys-floor-lamp-studio-shot.jpg`. Used on: Our story, Collections, Rooms, Journal story, Services, Gallery. Generate at 4:5. Same batch as: 19, 20, 21, 22, 24.

```text
A realistic photograph. The Lys floor lamp, a tall slim ash stem on a round blackened steel base with a pleated off-white linen shade, switched off, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Three-quarter view, lamp slightly right of centre, shade tilted a few degrees. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, an even studio daylight balance, soft natural shadows.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e0ddd6 at the top to about #6f6a61 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 24. Lys pendant, studio shot

File: `24-lys-pendant-studio-shot.jpg`. Used on: Collections, Product, Gallery. Generate at 4:5. Same batch as: 19, 20, 21, 22, 23.

```text
A realistic photograph. The Lys pendant, a pleated off-white linen shade with an ash crown hanging from a fabric cord, switched on with a gentle glow, photographed in a studio on a seamless warm-grey paper backdrop (about #d9d6cf) that curves into the floor, one large soft key light from camera left at 45 degrees, a white bounce on the right, a soft natural contact shadow under the piece and the faint curve of the paper visible behind.

COMPOSITION: Viewed from slightly below and to the side, pendant slightly left of centre, the cord running off the top edge at a small angle. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: One large soft key light from camera left at 45 degrees and a white bounce on the right, with the bulb adding a soft warm glow inside the shade.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #dfdcd4 at the top to about #6a665d at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 6: Journal stories (photos 25 to 30)

Documentary photos for six stories, Norwegian winter and autumn light.

### 25. Journal: a table made from one oak tree

File: `25-a-table-made-from-one-oak-tree.jpg`. Used on: home page, Journal, Journal story. Generate at 3:2. Same batch as: 26, 27, 28, 29, 30.

```text
A realistic photograph. A long new dining table made from a single storm-felled oak, standing in a timber barn workshop; the top shows dark blue-black iron streaks in the grain where old fence wire grew into the tree, raw boards stacked behind.

COMPOSITION: Low three-quarter view along the table, top running diagonally, the darkest streaks just left of centre; an old fence staple lies on the top. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Grey daylight from a barn door on the right, soft and directional.

CROPS: the website shows this one picture in several shapes: a 0.46:1 photo frame on phones (keeps the middle 31% of the width); a 1.48:1 photo frame on desktop (keeps the full frame); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 1.78:1 photo frame on desktop and phones (keeps the middle 84% of the height). So the tallest crop keeps only the middle 31% of the width and the widest crop keeps only the middle 84% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Also used as a tall full-height crop on phones: keep the table's front corner and streaks inside the middle third of the width.

COLOUR: overall tones running from about #d5cdbf at the top to about #7f6a51 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 26. Journal: the repair bench on a Tuesday

File: `26-the-repair-bench-on-a-tuesday.jpg`. Used on: home page, Journal. Generate at 3:2. Same batch as: 25, 27, 28, 29, 30.

```text
A realistic photograph. The repair bench on a Tuesday: a cluttered workbench with a dismantled old chair, glue bottles, clamps, a chisel roll and a cup of coffee, in the RUTE workshop.

COMPOSITION: Three-quarter view across the bench from slightly above, the chair parts right of centre, tools strewn unevenly. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Overcast window light from the left, warm task lamp on the right.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop (keeps the full frame). So the tallest crop keeps only the middle 53% of the width: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #d2cec4 at the top to about #837b6c at the bottom.

PEOPLE: One craftsman, seen from behind and the side at arm's length, his face out of frame above the shoulders, in a canvas apron, gluing a chair rung; only his back, arm and hands are visible. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 27. Journal: wool from the Havøy flock

File: `27-wool-from-the-havoy-flock.jpg`. Used on: home page, Journal, Gallery. Generate at 3:2. Same batch as: 25, 26, 28, 29, 30.

```text
A realistic photograph. A flock of white and grey sheep with thick wool grazing on steep green coastal hills on Havøy, low stone walls and the grey sea behind.

COMPOSITION: Wide view from a hillside path, sheep scattered unevenly, the nearest one off-centre on the right, the stone wall running diagonally. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast light with a brighter band near the horizon.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #dcd9d0 at the top to about #9a968a at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 28. Journal: a small flat in Fjellheim

File: `28-a-small-flat-in-fjellheim.jpg`. Used on: home page, Journal. Generate at 3:2. Same batch as: 25, 26, 27, 29, 30.

```text
A realistic photograph. A small one-bedroom flat in Fjellheim furnished with only nine pieces: an Ull sofa, a Bjørk desk, an Ask chair, a Furu shelf, a rug and books, lived-in and tidy-ish.

COMPOSITION: Wide view from the doorway at an angle, sofa left of centre, desk by the window on the right. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Late-autumn afternoon light, low and soft from the window.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #dad5ca at the top to about #8e8576 at the bottom.

PEOPLE: One person curled up reading on the sofa, seen from behind over the sofa back, only hair and shoulders visible, face fully turned away. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 29. Journal: winter light in the showroom

File: `29-winter-light-in-the-showroom.jpg`. Used on: home page, Journal, Gallery. Generate at 3:2. Same batch as: 25, 26, 27, 28, 30.

```text
A realistic photograph. The Lysvik showroom on a winter afternoon: big windows onto a grey harbour, Ull sofas and Lys lamps switched on, wide pine floorboards.

COMPOSITION: Wide view from inside at an angle toward the windows, furniture grouped unevenly, lamps glowing left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Blue winter daylight outside with warm lamplight inside, natural mixed light.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame). So the tallest crop keeps only the middle 53% of the width: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #d0d0cc at the top to about #6d6f6c at the bottom.

PEOPLE: Two visitors in winter coats seen from behind at mid-distance, one sitting on a sofa, one standing looking out of the window; no faces visible. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 30. Journal: the chair that took four years

File: `30-the-chair-that-took-four-years.jpg`. Used on: home page, Journal, Gallery. Generate at 3:2. Same batch as: 25, 26, 27, 28, 29.

```text
A realistic photograph. Twenty-three hand-made prototype versions of a dining chair in raw ash, in slightly different shapes, crowded together on a workshop floor and shelves, some unfinished, one with a paper template taped to it.

COMPOSITION: Three-quarter view from standing height, chairs clustered unevenly with the densest group left of centre, no two at the same angle. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast daylight from high workshop windows.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #d9d3c6 at the top to about #8a7c66 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 7: The workshop (photos 31 to 36)

The same workshop building and yard on Kaivegen, grey west-coast day.

### 31. Ingrid and Tor at the bench, faces turned away

File: `31-ingrid-and-tor-at-the-bench-faces.jpg`. Used on: Our story. Generate at 4:5. Same batch as: 32, 33, 34, 35, 36.

```text
A realistic photograph. The two founders of a small furniture workshop at a long workbench, marking out a chair back on a sheet of ash with a pencil and a square.

COMPOSITION: Three-quarter view from behind and slightly above, the pair right of centre, bench running diagonally. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Grey daylight from big workshop windows on the left.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #d3cec3 at the top to about #7a7264 at the bottom.

PEOPLE: A woman and a man in work clothes seen from behind and the side, heads turned down to the work and cropped so no face is visible; natural, mid-task. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 32. The Lysvik workshop from the harbour road

File: `32-the-lysvik-workshop-from-the-harbour-road.jpg`. Used on: Our story. Generate at 3:2. Same batch as: 31, 33, 34, 35, 36.

```text
A realistic photograph. The RUTE workshop from the harbour road in Lysvik: a long black-stained timber building with a metal roof and big workshop doors, a stack of timber under a lean-to, small fishing boats in the harbour beside it.

COMPOSITION: View from the road at an angle so the building recedes from left to right, building in the middle band, a crooked lamp post on the left edge. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Overcast west-coast day with soft even light and a pale sky.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 2.33:1 photo frame on desktop and phones (keeps the middle 64% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 64% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Also used as a wide 21:9 strip and a 4:5 crop: keep the building's doors in the middle band.

COLOUR: overall tones running from about #cfd0cc at the top to about #6f726d at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 33. Timber stacked to dry in the yard

File: `33-timber-stacked-to-dry-in-the-yard.jpg`. Used on: Workshop, Collections, Product, Rooms, Journal, Journal story, Showrooms, Sustainability, Gallery, Contact. Generate at 3:2. Same batch as: 31, 32, 34, 35, 36.

```text
A realistic photograph. Ash and oak boards stacked with spacer sticks to air-dry in the workshop yard under a simple tin roof, moss on the stack ends and puddles on the gravel.

COMPOSITION: Three-quarter view from the side of the stack, the stack running diagonally, the nearest end left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft grey daylight after rain, wet surfaces with gentle highlights.

CROPS: the website shows this one picture in several shapes: a 0.46:1 photo frame on phones (keeps the middle 31% of the width); a 0.80:1 photo frame on desktop (keeps the middle 53% of the width); a 1.48:1 photo frame on desktop (keeps the full frame); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 31% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

Also appears as a small pill in the scrolling headline marquees: keep the stack ends bold and simple in the middle horizontal band.

COLOUR: overall tones running from about #d8cfbf at the top to about #8a7454 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 34. Hands planing an ash rail

File: `34-hands-planing-an-ash-rail.jpg`. Used on: Our story, Workshop, Product, Gallery. Generate at 4:5. Same batch as: 31, 32, 33, 35, 36.

```text
A realistic photograph. A craftsman's hands pushing a hand plane along an ash chair rail clamped in a bench vice, curled shavings falling.

COMPOSITION: Close three-quarter view, hands and plane left of centre, rail running diagonally, shavings on the bench. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft side light from a window on the right.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.00:1 square thumbnail on desktop and phones (keeps the middle 80% of the height); a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height). So the widest crop keeps only the middle 53% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #ddd6c8 at the top to about #9b8a6d at the bottom.

PEOPLE: Only forearms and hands of one craftsman, cropped at the elbows, no face. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 35. Oil going onto an oak top

File: `35-oil-going-onto-an-oak-top.jpg`. Used on: Workshop, Journal story, Gallery. Generate at 4:5. Same batch as: 31, 32, 33, 34, 36.

```text
A realistic photograph. Hardwax oil being wiped onto an oak table top with a cotton cloth, the freshly oiled part darker and glossier than the raw part.

COMPOSITION: Close view from slightly above, the line between oiled and raw wood running diagonally; the cloth and hand right of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overhead workshop light with a gentle sheen on the wet oil.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height). So the widest crop keeps only the middle 53% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #d9cfbd at the top to about #86684a at the bottom.

PEOPLE: Only one hand and forearm of the finisher, no face. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 36. The first workshop in 2009, a boat shed

File: `36-the-first-workshop-in-2009-a-boat.jpg`. Used on: Our story, Collections, Product, Rooms, Journal story, Gallery. Generate at 3:2. Same batch as: 31, 32, 33, 34, 35.

```text
A realistic photograph. An old wooden boat shed on the Lysvik harbour kept as it was in 2009 when it was the first workshop: a small room with one table saw, sawdust, a workbench and an open door to grey water.

COMPOSITION: View from inside toward the open door at an angle, saw left of centre, door light off to the right. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Cold grey daylight through the open door, interior falling into soft shadow.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

Also appears as a small pill in the scrolling headline marquees: keep the open door and saw as a bold, simple shape in the middle horizontal band.

COLOUR: overall tones running from about #cbc8bf at the top to about #6b675e at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 8: Showrooms (photos 37 to 39)

Three showrooms, same furniture range and late-afternoon light.

### 37. Lysvik showroom, main floor

File: `37-lysvik-showroom-main-floor.jpg`. Used on: home page, Showrooms, Gallery, Contact. Generate at 3:2. Same batch as: 38, 39.

```text
A realistic photograph. The main floor of the Lysvik showroom in an old harbour warehouse: whitewashed brick, wide pine floor, Ull sofas, Eik tables, Furu shelves and Lys lamps arranged in loose room-like groups.

COMPOSITION: Wide view from a corner at standing height, groups arranged unevenly, the nearest sofa left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Late-afternoon daylight from tall windows plus a few lamps on.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #dcd8cf at the top to about #948c7d at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 38. Fjellheim showroom, street front

File: `38-fjellheim-showroom-street-front.jpg`. Used on: home page, Showrooms, Contact. Generate at 3:2. Same batch as: 37, 39.

```text
A realistic photograph. The Fjellheim showroom seen from the street: a ground-floor shop window in an old stone city building, a sofa, a table and lamps visible inside, a bicycle parked outside, wet pavement.

COMPOSITION: View from across the pavement at an angle so the facade recedes, window in the middle band, the bicycle off to the left. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Dusk with warm light inside and cool blue outside, natural mixed light.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #d6d4ce at the top to about #83807a at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 39. Havøy showroom in the old dairy

File: `39-havoy-showroom-in-the-old-dairy.jpg`. Used on: home page, Our story, Showrooms, Gallery, Contact. Generate at 3:2. Same batch as: 37, 38.

```text
A realistic photograph. The Havøy showroom in a converted old dairy: white timber building with a red-brown door, inside furniture visible through the open door, stone steps and grass around.

COMPOSITION: Three-quarter view from the yard, building in the middle band, the open door left of centre, a crooked bench outside on the right. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast afternoon light.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #ddd8cc at the top to about #99907e at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 9: Services and surroundings (photos 40 to 46)

Coast roads, fitting, repair and the landscape around Lysvik under the same overcast sky.

### 40. Delivery van on a coast road

File: `40-delivery-van-on-a-coast-road.jpg`. Used on: Services. Generate at 3:2. Same batch as: 41, 42, 43, 44, 45, 46.

```text
A realistic photograph. A plain dark-grey delivery van with no lettering on a narrow coast road between rocks and the sea, heading toward a small village.

COMPOSITION: View from a slight rise behind and to the side, road curving diagonally, van in the middle band right of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast light with a brighter patch over the sea.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.33:1 photo frame on desktop and phones (keeps the middle 64% of the height). So the widest crop keeps only the middle 64% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

Also used as a wide 21:9 strip: keep the van and road in the middle horizontal band.

COLOUR: overall tones running from about #d1d3d0 at the top to about #767a77 at the bottom.

PEOPLE: Two delivery workers carrying a wrapped sofa from the open back of the van toward a house, seen from behind at a distance, faces not visible. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 41. Two fitters assembling a wardrobe

File: `41-two-fitters-assembling-a-wardrobe.jpg`. Used on: Services. Generate at 4:5. Same batch as: 40, 42, 43, 44, 45, 46.

```text
A realistic photograph. A Furu wardrobe being assembled in a bedroom, panels leaning on the wall, a toolbox and a cordless drill on a dust sheet.

COMPOSITION: Three-quarter view from the door, wardrobe frame left of centre, tools scattered unevenly. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft daylight from a window on the right.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height). So the widest crop keeps only the middle 53% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

COLOUR: overall tones running from about #dbd6cb at the top to about #8f8676 at the bottom.

PEOPLE: Two fitters in work clothes seen from behind and the side, one holding a door panel, one tightening a hinge, faces turned to the work and not visible. Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; the person is seen from behind, from the side at a distance, or cropped at the shoulders.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 42. Repair bench with a re-glued chair

File: `42-repair-bench-with-a-re-glued-chair.jpg`. Used on: home page, Our story, Services, Gallery. Generate at 4:5. Same batch as: 40, 41, 43, 44, 45, 46.

```text
A realistic photograph. A re-glued Ask chair held in a strap clamp on a repair bench, glue beads at the joint, a repair tag with no readable text tied to the leg.

COMPOSITION: Three-quarter view from slightly above, chair right of centre, bench edge running diagonally. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft window light from the left.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 1.50:1 photo frame on desktop and phones (keeps the middle 53% of the height); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

Also appears as a small pill in the scrolling headline marquees: keep the chair back and clamp bold and simple in the middle horizontal band.

COLOUR: overall tones running from about #d7d0c2 at the top to about #85745b at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 43. Wool and linen covers on a rail

File: `43-wool-and-linen-covers-on-a-rail.jpg`. Used on: Our story, Workshop, Collections, Product, Journal, Services, Showrooms, Sustainability, Contact. Generate at 3:2. Same batch as: 40, 41, 42, 44, 45, 46.

```text
A realistic photograph. Removable sofa covers in moss-green wool and oat linen hanging on a simple steel rail in a workshop, slightly creased.

COMPOSITION: Three-quarter view along the rail at an angle, covers bunched unevenly, the greenest cover left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast light from high windows.

CROPS: the website shows this one picture in several shapes: a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #dedbd3 at the top to about #9c978b at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 44. Birch and spruce forest above Lysvik

File: `44-birch-and-spruce-forest-above-lysvik.jpg`. Used on: home page, Our story, Workshop, Collections, Product, Rooms, Journal, Journal story, Services, Showrooms, Sustainability, Gallery, Contact. Generate at 21:9. Same batch as: 40, 41, 42, 43, 45, 46.

```text
A realistic photograph. A hillside forest of birch and spruce above a small Norwegian fjord town, autumn birch leaves turning yellow among dark spruce, low cloud on the ridge.

COMPOSITION: Wide view from a forest path at the edge of the trees, the slope running diagonally down to the right, a small clearing left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast light with mist in the upper trees.

CROPS: the website shows this one picture in several shapes: a 0.56:1 slow-moving footer background on phones (keeps the middle 24% of the width); a 0.80:1 photo frame on desktop (keeps the middle 34% of the width); a 1.43:1 slow-moving footer background on desktop (keeps the middle 61% of the width); a 2.33:1 photo frame on desktop and phones (keeps the full frame). So the tallest crop keeps only the middle 24% of the width: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

This photo moves slowly behind the site's footer and is cropped to a near-square on phones (only the middle 24% of the width) and to 4:5 on the workshop page: keep the most interesting trees in the middle third of the width.

COLOUR: overall tones running from about #cdd0c8 at the top to about #5f6659 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 21:9 wide panoramic landscape, 7000 x 3000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 45. Offcuts sorted into bins

File: `45-offcuts-sorted-into-bins.jpg`. Used on: home page, Sustainability. Generate at 4:5. Same batch as: 40, 41, 42, 43, 44, 46.

```text
A realistic photograph. Wooden offcuts in ash, oak and pine sorted into three plywood bins by size, a small hand broom beside them.

COMPOSITION: Three-quarter view from above, bins in an uneven row running diagonally, the fullest bin left of centre. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast workshop light.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 38% of the height). So the widest crop keeps only the middle 38% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Lysvik Fjellheim Havøy Free coffee Sit on everything Open six days". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #ddd5c6 at the top to about #9b8462 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 4:5 portrait, 4800 x 6000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 46. Sheep on the Havøy hills, no people

File: `46-sheep-on-the-havoy-hills-no-people.jpg`. Used on: Our story, Rooms, Journal story, Services, Sustainability, Gallery. Generate at 3:2. Same batch as: 40, 41, 42, 43, 44, 45.

```text
A realistic photograph. Sheep grazing on the green Havøy hills above an old white dairy building, the sea beyond.

COMPOSITION: Wide view from higher up the hill, sheep scattered unevenly, dairy roof in the lower right third. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Soft overcast light with a pale bright horizon.

CROPS: the website shows this one picture in several shapes: a 0.80:1 photo frame on desktop and phones (keeps the middle 53% of the width); a 1.50:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 71% of the height). So the tallest crop keeps only the middle 53% of the width and the widest crop keeps only the middle 71% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

Also appears as a small pill in the scrolling headline marquees: keep a group of sheep bold and simple in the middle horizontal band.

COLOUR: overall tones running from about #d6d8d0 at the top to about #7c8274 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 3:2 landscape, 6000 x 4000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

# Batch 10: Wood swatches (photos 47 to 50)

Four macro swatches with one identical camera, lens and raking light.

### 47. Ash swatch, oiled

File: `47-ash-swatch-oiled.jpg`. Used on: home page, Workshop. Generate at 1:1. Same batch as: 48, 49, 50.

```text
A realistic photograph. A swatch of ash, hardwax-oiled, pale creamy wood with long straight grain, a flat board filling the whole frame edge to edge, photographed straight down with a 100 mm macro lens from 40 cm, the same raking daylight from the top left at a low angle across all four swatches, the grain running diagonally from lower left to upper right.

COMPOSITION: Grain slightly irregular, one small pin knot off-centre near the right. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.

CROPS: the website shows this one picture in several shapes: a 1.00:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 48% of the height). So the widest crop keeps only the middle 48% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in "Plain furniture for everyday homes made in Lysvik since 2009". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #e4ddcd at the top to about #c9b994 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 1:1 square, 5000 x 5000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 48. Oak swatch, oiled

File: `48-oak-swatch-oiled.jpg`. Used on: Workshop. Generate at 1:1. Same batch as: 47, 49, 50.

```text
A realistic photograph. A swatch of oak, hardwax-oiled, honey-brown with ray flecks, a flat board filling the whole frame edge to edge, photographed straight down with a 100 mm macro lens from 40 cm, the same raking daylight from the top left at a low angle across all four swatches, the grain running diagonally from lower left to upper right.

COMPOSITION: A cluster of ray flecks off-centre near the lower left. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.

CROPS: the website shows this one picture in several shapes: a 1.00:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #d9c9ad at the top to about #a2814f at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 1:1 square, 5000 x 5000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 49. Pine swatch, soaped

File: `49-pine-swatch-soaped.jpg`. Used on: Our story, Workshop, Journal, Services, Contact. Generate at 1:1. Same batch as: 47, 48, 50.

```text
A realistic photograph. A swatch of pine, soap-finished, very pale with soft amber growth rings, a flat board filling the whole frame edge to edge, photographed straight down with a 100 mm macro lens from 40 cm, the same raking daylight from the top left at a low angle across all four swatches, the grain running diagonally from lower left to upper right.

COMPOSITION: One small dark knot off-centre near the top right. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.

CROPS: the website shows this one picture in several shapes: a 1.00:1 photo frame on desktop and phones (keeps the full frame); a 2.10:1 small photo pill inside a scrolling headline on desktop and phones (keeps the middle 48% of the height). So the widest crop keeps only the middle 48% of the height: keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.

PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in the page-end marquees of short words such as "Ask", "Made in Lysvik", "Furu", "Oiled by hand", "Eik", "Repaired for ten years". So the middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.

COLOUR: overall tones running from about #ebdfc3 at the top to about #d0b37a at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 1:1 square, 5000 x 5000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```

### 50. Birch swatch, lacquered

File: `50-birch-swatch-lacquered.jpg`. Used on: Workshop. Generate at 1:1. Same batch as: 47, 48, 49.

```text
A realistic photograph. A swatch of birch, clear matt lacquer, pale and fine-grained with a faint shimmer, a flat board filling the whole frame edge to edge, photographed straight down with a 100 mm macro lens from 40 cm, the same raking daylight from the top left at a low angle across all four swatches, the grain running diagonally from lower left to upper right.

COMPOSITION: A soft flame figure off-centre on the left. Keep the main subject within the middle half of the frame but slightly off the centre line, with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged.

LIGHT: Low raking daylight from the top left across the board, the same for all four swatches, soft and even with no hotspots.

CROPS: the website shows this one picture in several shapes: a 1.00:1 photo frame on desktop and phones (keeps the full frame). Keep the outer edges calm.

COLOUR: overall tones running from about #efe8d8 at the top to about #d8c8a2 at the bottom.

PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.

STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, no teal-and-orange grade, no artificial hyper-sharpness.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed, framed or on-screen picture.

No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away.

OUTPUT: 1:1 square, 5000 x 5000 pixels, highest quality and highest resolution setting, sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.

Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood joints, impossible furniture legs, extra or fused fingers, garbled shapes.
```
