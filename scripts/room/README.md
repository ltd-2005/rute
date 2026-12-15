# Hero room

`public/models/room.glb` is Đạt's scanned smoking room with the free-standing furniture removed.

1. `node clean-room.mjs '[[-3.0,-1.5,-0.8,0.7],[-1.55,1.2,-0.5,1.55],[-2.25,-1.15,0.55,1.6],[1.8,2.85,0.05,1.05]]'`
   removes every triangle whose centre lies in one of those x/z boxes (metres), between 3.5 cm above the
   floor and 1.75 m above it. Reads `/tmp/room/room.glb` and writes `/tmp/room/room-clean.glb`.
2. Packed with glTF-Transform: `weld`, `simplify --ratio 0.25 --error 0.0008`, `webp --quality 88`, `meshopt --level medium`.
3. The floor under the removed pieces was never scanned. `public/models/room-floor.webp` is a top-down render of
   the floor with the holes filled from nearby parquet and rug; `src/hero-room.ts` lays it just under the scan.
