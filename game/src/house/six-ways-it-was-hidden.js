// Who hid what inside what. Each plan is a chain from the first thing you find to the door.
//   a, b: the two slow works that give you a thing    t: the slow work that tells you the safe's numbers
//   lying: what is out in the room    gives / trunk / safe: what each of them holds    door: what the door wants fitted
export const PLANS = {
  oneThing: { floor: 1, lying: ['t'], gives: {}, safe: ['key'], trunk: ['knob'], door: ['knob'] },
  trunkFirst: { floor: 1, lying: ['a'], gives: { a: 'key', b: 't' }, trunk: ['b'], safe: ['knob'], door: ['knob'] },
  safeFirst: { floor: 2, lying: ['a'], gives: { a: 't', b: 'knob' }, safe: ['key'], trunk: ['b'], door: ['knob'] },
  twoHalves: { floor: 3, lying: ['a', 'b'], gives: { a: 'key', b: 'spindle' }, trunk: ['t'], safe: ['knob'], door: ['knob', 'spindle'] },
  crossed: { floor: 4, lying: ['a', 't'], gives: { a: 'key', b: 'spindle' }, trunk: ['knob'], safe: ['b'], door: ['knob', 'spindle'] },
  longWay: { floor: 5, lying: ['b'], gives: { b: 't', a: 'spindle' }, safe: ['key', 'knob'], trunk: ['a'], door: ['spindle', 'knob'] },
};
