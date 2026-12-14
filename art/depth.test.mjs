import assert from 'node:assert/strict';
import * as T from '../dist/three.js';
import {cases,kinds,rule} from '../dist/cases.js';
import {camera,distribution,moveCamera,project,atScreen,axis,wall,STEP,HALF} from '../dist/depth.js';
import {World} from '../dist/world.js';
import {lining} from '../dist/canal.js';
import {makeMaterial} from '../dist/materials.js';
import {Software} from '../dist/software.js';
const cam=camera(),ray=new T.Raycaster(),scene=new T.Scene();
let checks=0,clips=0,placement=0;
for(let c=1;c<=4;c++){
 const tunnel=lining(c,true),mesh=tunnel.mesh;
 mesh.updateMatrixWorld(true);
 scene.add(mesh);
 const types=Object.keys(kinds);
 for(let id=0;id<6;id++)for(let round=0;round<70;round++){
  const list=distribution(id,round,{canal:c,types:round<60?[types[id]]:types});
  for(let zone=0;zone<3;zone++){
   moveCamera(cam,c,zone*STEP);
   for(const p of list.filter(p=>p.zone===zone)){
    project(p,cam);
    assert(p.distance>120&&p.distance<305);
    assert(Math.hypot(p.x,p.y)<177,'Every piece should be reachable with camera centered');
    assert(atScreen(cam,p.x,p.y,p.distance).distanceTo(p.center)<1e-6);
    assert(p.root.distanceTo(p.center)>3);
    assert(p.center.distanceTo(axis(c,p.s))<p.root.distanceTo(axis(c,p.s)));
    assert(p.rotation.angleTo(new T.Quaternion())>.1);
    placement++;
   }
  }
 }
 for(let i=0;i<6;i++){
  if(cases[i].canal!==c)continue;
  const list=distribution(i);tunnel.contact(list);
  for(const p of list){
   p.group=makeMaterial(p);p.group.position.copy(p.center);p.group.quaternion.copy(p.rotation);
   scene.add(p.group);
  }
  for(let zone=0;zone<3;zone++){
   moveCamera(cam,c,zone*STEP);tunnel.illuminate(cam,zone*STEP);
   assert(mesh.geometry.attributes.color.array.every(Number.isFinite));
   for(const p of list){project(p,cam);p.group.visible=!p.gone}
   const current=list.filter(p=>p.zone===zone);
   for(const p of current){
    const point=new T.Vector2(p.x/HALF,-p.y/HALF);ray.setFromCamera(point,cam);
    const walls=ray.intersectObject(mesh,false);
    const d=p.center.distanceTo(cam.position);
    if(walls[0]?.distance<d-.1){clips++;console.log('Check sight line',i,zone,p.idx,p.kind,d-walls[0].distance)}
    const hit=World.prototype.pick.call({scene,camera:cam,ray,pieces:list,tunnel},p.x,p.y,14,rule(p).tool,zone);
    assert.equal(hit?.idx,p.idx,'Pick the actual visible target at its own depth');
    checks++;
   }
   for(const p of current)p.gone=true;
  }
  for(const p of list){scene.remove(p.group);p.group.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})}
 }
 // Project geometry in the CPU renderer too, check that the viewport stays
 // covered from every section and that the orbital camera changes the image.
 const ctx={canvas:{},createImageData(n){return {data:new Uint8ClampedArray(4*n*n)}},putImageData(){}};
 const output=new Software({getContext(){return ctx}});output.resize(140);
 let version=0;
 for(let k=0;k<3;k++){
  let bytes=null;
  for(let dir of [-1,0,1]){
   moveCamera(cam,c,k*STEP,dir,0);tunnel.illuminate(cam,k*STEP);
   output.render(scene,cam,version++);
   const image=output.bytes;
   assert(image.every(Number.isFinite));
   if(bytes){let total=0;for(let i=0;i<image.length;i+=4)total+=Math.abs(bytes[i]-image[i]);assert(total>70000)}
   bytes=image.slice();
  }
 }
 tunnel.dispose();scene.remove(mesh);
}
assert.equal(clips,0,'Initial targets should be visible at their own depth');
console.log('3D placement checks:',placement,'preset hit tests:',checks,'occluded center targets:',clips);
