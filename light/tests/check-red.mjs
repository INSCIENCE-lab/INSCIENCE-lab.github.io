import assert from 'node:assert/strict';
import {colour,spectralRGB} from '../physics.js';
for(let nm=610;nm<=780;nm++){
 const [r,g,b]=spectralRGB([[nm,1]]);
 assert(r>g&&r>b,'Expected red at '+nm+' nm');
 assert.equal(colour(nm),'rgb('+[r,g,b].join(',')+')');
}
assert.equal(colour(750),'rgb(255,0,0)');
console.log('Monochromatic red edge, 610–780 nm, passed.');
