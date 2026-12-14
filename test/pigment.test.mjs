import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHex,rgbToHsl,hslToHex,palette,mixLight,cssPalette} from '../pigment-core.js';
test('pigment conversion preserves base sample',()=>{for(const color of ['#000000','#FFFFFF','#8A563B','#B7BA77','#3B7E80'])assert.equal(hslToHex(...rgbToHsl(parseHex(color))),color);});
test('complement and triad produce deterministic, varied colors',()=>{assert.deepEqual(palette('#FF0000','complement'),['#FF0000','#09F6F6']);assert.equal(new Set(palette('#D9A449','triad')).size,3);assert.throws(()=>palette('#000000','unknown'));});
test('studio light changes image only and exports retain original swatch',()=>{assert.notEqual(mixLight('#8A563B',.7),'#8A563B');assert.match(cssPalette(['#8A563B']),/--pigment-1: #8A563B/);assert.throws(()=>cssPalette(['not a pigment']));});
