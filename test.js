const test = require('node:test')
const assert = require('node:assert/strict')
const calc = require('./geometry')
const run = (tilt, speed=1.5, ms=5) => calc(3,tilt,60,90,speed,ms,1920)
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-9)
test('45 degrees', () => {
  const r = run(45)
  close(r.near,3*(2-Math.sqrt(3)))
  close(r.far,3*(2+Math.sqrt(3)))
  close(r.width,6*Math.sqrt(2))
  close(r.blur,1.2*Math.sqrt(2))
})
test('horizon', () => {
  assert.equal(run(30).far, Infinity)
  assert.equal(run(20).far, Infinity)
})
test('nadir', () => {
  assert.equal(run(60).near,0)
  assert.equal(run(90).near,0)
  close(run(90).width,6)
})
test('lateral motion', () => {
  close(run(45,0).blur,0)
  close(run(45,1.5,10).blur,2*run(45).blur)
})
test('invalid input', () => {
  for(const angle of [NaN,0,-5,91]) assert.throws(()=>run(angle),RangeError)
})
for (const [name,index,bad] of [
  ['height',0,[0,-1]], ['speed',4,[-1]], ['exposure',5,[0,-1]],
  ['pixels',6,[0,-1,1.5]]
]) {
  test('reject invalid '+name, () => {
    for (const value of [...bad,NaN,Infinity]) {
      const args = [3,45,60,90,1.5,5,1920]
      args[index] = value
      assert.throws(()=>calc(...args),RangeError)
    }
  })
}
test('visible interval contains optical axis', () => {
  for(let t=5;t<=90;t++) for(let v=10;v<=120;v++) {
    const r=calc(3,t,v,90,1,5,1920)
    assert.ok(0<=r.near && r.near<=r.center && r.center<r.far)
  }
})
