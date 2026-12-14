import assert from 'node:assert/strict';
import {distribution,axis,wall} from '../dist/depth.js';
import {makeMaterial} from '../dist/materials.js';
import * as T from '../dist/three.js';
let closest=500,maxIntrusion=0,n=0;
for(let id=0;id<6;id++)for(let r=0;r<5;r++){
 const list=distribution(id,r);
 for(const p of list){
  const mat=makeMaterial(p);
  mat.position.copy(p.center);mat.quaternion.copy(p.rotation);mat.updateMatrixWorld(true);
  let d=Infinity;
  for(const m of mat.children){
   const vertices=m.geometry.attributes.position;
   for(let v=0;v<vertices.count;v+=7){
    const sample=new T.Vector3().fromBufferAttribute(vertices,v).applyMatrix4(m.matrixWorld);
    const center=axis(p.canal,-sample.z);
    const delta=sample.sub(center);
    let a=Math.atan2(delta.y,delta.x);
    for(let k=0;k<4;k++){
     let offset=wall(p.canal,-center.z,a).sub(center);
     a+=Math.atan2(offset.x*delta.y-offset.y*delta.x,offset.x*delta.x+offset.y*delta.y);
    }
    const gap=wall(p.canal,-center.z,a).distanceTo(center)-delta.length();
    d=Math.min(d,gap);
    maxIntrusion=Math.max(maxIntrusion,-gap);
    assert(gap>-.8);
   }
  }
  assert(d<6,'unattached '+p.kind+' '+d);n++;
  for(const q of list)if(q.idx<p.idx&&q.zone===p.zone){
   closest=Math.min(closest,Math.hypot(p.x-q.x,p.y-q.y));
  }
 }
}
console.log({n,closest,maxIntrusion});
assert(closest>42,'separate tappable centers');
