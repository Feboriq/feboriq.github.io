import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const ctx = {};
runInNewContext(readFileSync('catalog.js','utf8'), ctx);
class Element {
  children = [];
  append(node) { this.children.push(node); }
}
ctx.document = {createElement: () => new Element()};
const data = ['chess','fivemok','janggi','slotdefense','autorun','nextapp'].map((id,i) =>
  ({id,kind:i<4?'game':'utility',title:id,featured:[1,0,0,2,3,0][i],badge:i===5?'new':''}));
assert.deepEqual(Array.from(ctx.selectApps(data,'featured'), a=>a.id),['slotdefense','autorun']);
assert.deepEqual(Array.from(ctx.selectApps([...data].reverse(),'featured'), a=>a.id),['slotdefense','autorun']);
assert.deepEqual(Array.from(ctx.selectApps(data.slice(0,4),'featured'), a=>a.id),['slotdefense']);
assert.equal(ctx.selectApps(data,'all').length,data.length);
assert.equal(ctx.selectApps(data,'utility').length,2);
assert.equal(ctx.selectApps(data,'game').length,4);
assert.equal(ctx.selectApps(data,'all')[0].id,'nextapp');
for (const app of data) {
  const [intro,links] = ctx.card(app,false).children;
  const base = '/document/'+app.id+'/';
  assert.equal(intro.href,base+'intro/');
  assert.equal(intro.children[0].src,base+'icon.png');
  assert.deepEqual(links.children.map(a=>a.href),[base+'policy/',base+'policy/terms/']);
}
assert.throws(()=>ctx.card({id:'../escape'}));
assert.equal(ctx.card({...data[0],play:'com.feboriq.chess'}).children[1].children.length,3);
