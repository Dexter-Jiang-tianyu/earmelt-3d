import {raster} from '../dist/raster.js';
import {makeMaterial} from '../dist/materials.js';
import {kinds} from '../dist/cases.js';
import {execFileSync} from 'node:child_process';
for(let [i,kind] of Object.keys(kinds).entries()){
 const {w,h,rgb}=raster(makeMaterial({kind,rx:35,ry:kind==='flake'||kind==='lint'?16:26,seed:i*493+123}),5);
 execFileSync('convert',['-size',w+'x'+h,'-depth','8','RGBA:-','-resize','194x146','-gravity','center','-background','none','-extent','202x154','dist/'+kind+'.webp'],{input:rgb});
}
