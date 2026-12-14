import {strict as assert} from 'node:assert';
import {buildTool,nugget,buildStrand} from '../dist/models.js';
import {raster} from '../dist/raster.js';
import {readFileSync,existsSync} from 'node:fs';
const doc=readFileSync('dist/index.html','utf8');
assert(doc.includes('id="scene"'));assert(!doc.includes('<iframe'));
for(const [,file] of doc.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert(existsSync('dist/'+file),file);
for(let i=0;i<3;i++){
 const t=buildTool(i);
 if(!i)t.userData.close(1);
 const data=raster(t,.9);assert(data.w>535&&data.h>38);
}
for(let i=0;i<6;i++){
 const m=nugget(301+i*101,i);
 m.geometry.computeBoundingSphere();
 assert(m.geometry.boundingSphere.radius>1&&m.geometry.boundingSphere.radius<1.8);
 const img=raster(m,54);assert(img.rgb.some(v=>v===255));
}
assert(raster(buildStrand()).w>90);
console.log("All game assets and mesh checks passed");
