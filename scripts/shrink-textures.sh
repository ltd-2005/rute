#!/usr/bin/env bash
# One-off pass that cut every 3D texture by 20% per side (run once on the masters, do not repeat).
# glb textures: resize, then meshopt last (re-encoding textures after meshopt would decode the geometry again).
set -euo pipefail
cd "$(dirname "$0")/../public/models"
shrink() { # file size
  npx --yes @gltf-transform/cli resize "$1.glb" "/tmp/$1.r.glb" --width "$2" --height "$2"
  npx --yes @gltf-transform/cli meshopt "/tmp/$1.r.glb" "$1.glb" --level medium
}
shrink sofa 410
shrink chair 820
shrink table-set 820
node -e "
const sharp=require('sharp');
const jobs=[['room-floor',1638,1638],['room-wall',1638,819],['room-wall-bump',819,410]];
(async()=>{for(const [n,w,h] of jobs){const b=await sharp(n+'.webp').resize(w,h,{kernel:'lanczos3'}).webp({quality:n.includes("bump")?80:86}).toBuffer();require('fs').writeFileSync(n+'.webp',b);console.log(n,w,h,b.length)}})()"
