import fs from 'node:fs';
import {raster} from '../dist/raster.js';
import {buildTool,nugget} from '../dist/models.js';
import {execFileSync} from 'node:child_process';
function dump(g,s,path){
 const {w,h,rgb}=raster(g,s);
 execFileSync('convert',['-size',w+'x'+h,'-depth','8','RGBA:-','-resize','50%',path],{input:rgb});
}
for(let i=0;i<=2;i++){
 const special=buildTool(i,true);special.scale.set(.42,1.2,1.2);special.rotation.z=.50;dump(special,2,'dist/special'+i+'.webp');
 const tool=buildTool(i);
 dump(tool,2,'/tmp/t'+i+'.png');
 tool.scale.set(.42,1.2,1.2);tool.rotation.z=.50;
 dump(tool,2,'dist/i'+i+'.webp');
}
for(let i=0;i<6;i++) dump(nugget(301+i*101,i),120,'/tmp/w'+i+'.png')
