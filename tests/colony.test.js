import {test} from 'node:test';import assert from 'node:assert/strict';import {Colony,wrap} from '../src/colony.js';
const fixed=()=>.5;
test('population is conserved through capture and release',()=>{const c=new Colony(400,300,72,fixed);assert.equal(c.capture(200,150),6);assert.equal(c.held.length,6);assert.equal(c.wild.length,66);assert.equal(c.release(),6);assert.equal(c.wild.length,72);assert.equal(c.held.length,0);});
test('capture outside radius does not remove fireflies',()=>{const c=new Colony(400,300,12,fixed);assert.equal(c.capture(0,0),0);});
test('population can shrink even when fireflies are held',()=>{const c=new Colony(400,300,12,fixed);c.capture(200,150);c.setPopulation(2);assert.equal(c.wild.length+c.held.length,2);});
test('motion stays finite and inside bounds',()=>{const c=new Colony(400,300,72);for(let i=0;i<500;i++)c.step(1,{pointer:{x:200,y:150},mode:'scatter',sound:1});for(const f of c.wild){assert.ok(Number.isFinite(f.x)&&f.x>=0&&f.x<400);assert.ok(Number.isFinite(f.y)&&f.y>=0&&f.y<300);assert.ok(c.glow(f)>=0&&c.glow(f)<=1);}});
test('resize preserves relative location',()=>{const c=new Colony(400,300,1,fixed);c.resize(800,600);assert.equal(c.wild[0].x,400);assert.equal(c.wild[0].y,300);assert.equal(wrap(-1,10),9);});
test('lure and scatter exert opposing forces',()=>{const a=new Colony(400,300,1,fixed),b=new Colony(400,300,1,fixed);const pointer={x:250,y:150};a.step(1,{pointer,mode:'lure'});b.step(1,{pointer,mode:'scatter'});assert.ok(a.wild[0].vx>b.wild[0].vx);});
