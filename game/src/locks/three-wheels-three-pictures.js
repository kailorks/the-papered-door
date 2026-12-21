// The door's lock. Each wheel stands under a picture of something in the room, and wants to know how many birds down
// from the ceiling the wrong-way bird sits, above that thing, in the 1911 paper.
export const WHEEL_TOP = 6;
export const freshWheels = () => [1, 1, 1];
export const turnWheel = (wheels, which, by) => wheels.map((n, i) => (i === which ? ((n - 1 + by + WHEEL_TOP) % WHEEL_TOP) + 1 : n));
export const wheelsOpen = (wheels, room) => room.wheels.every((w, i) => w.row === wheels[i]);
