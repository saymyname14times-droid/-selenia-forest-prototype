import test from 'node:test';import assert from 'node:assert/strict';import{makeForest,normalizeVector,clamp}from'../src/world.js';
test('seeded forest is repeatable',()=>assert.deepEqual(makeForest(7),makeForest(7)));
test('different seeds produce different forests',()=>assert.notDeepEqual(makeForest(7),makeForest(8)));
test('forest has dense tree and flower populations',()=>{const w=makeForest();assert.ok(w.trees.length>150);assert.equal(w.flowers.length,110)});
test('diagonal movement is normalized',()=>{const v=normalizeVector(1,1);assert.ok(Math.abs(Math.hypot(v.x,v.y)-1)<1e-10);assert.deepEqual(normalizeVector(0,0),{x:0,y:0})});
test('clamp respects bounds',()=>{assert.equal(clamp(-2,0,5),0);assert.equal(clamp(3,0,5),3);assert.equal(clamp(9,0,5),5)});