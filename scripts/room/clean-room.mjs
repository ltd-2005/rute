// Removes the free-standing furniture from the scan: triangles whose centre lies in a
// clearing box, above the floor and below head height. Writes room-clean.glb.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, weld } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('/tmp/room/room.glb');
const FLOOR = 0.27;
const BOXES = JSON.parse(process.argv[2]); // [[x0,x1,z0,z1], ...]
let removed = 0, kept = 0;
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh(); if (!mesh) continue;
  const M = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); const idx = prim.getIndices();
    const ia = idx.getArray(); const out = [];
    const v = [0, 0, 0]; const w = (i) => { pos.getElement(i, v); return [M[0]*v[0]+M[4]*v[1]+M[8]*v[2]+M[12], M[1]*v[0]+M[5]*v[1]+M[9]*v[2]+M[13], M[2]*v[0]+M[6]*v[1]+M[10]*v[2]+M[14]]; };
    for (let t = 0; t < ia.length; t += 3) {
      const a = w(ia[t]), b = w(ia[t + 1]), c = w(ia[t + 2]);
      const x = (a[0] + b[0] + c[0]) / 3, y = (a[1] + b[1] + c[1]) / 3, z = (a[2] + b[2] + c[2]) / 3;
      const hit = y > FLOOR + 0.035 && y < FLOOR + 1.75 && BOXES.some(([x0, x1, z0, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
      if (hit) removed++; else { out.push(ia[t], ia[t + 1], ia[t + 2]); kept++; }
    }
    idx.setArray(new Uint32Array(out));
  }
}
await doc.transform(prune());
await io.write('/tmp/room/room-clean.glb', doc);
console.log('removed', removed, 'kept', kept);
