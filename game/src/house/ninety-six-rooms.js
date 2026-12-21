// Mrs Pell's house: eight floors of twelve rooms. Each floor adds one way of hiding things.
export const FLOORS = 8;
export const ROOMS_A_FLOOR = 12;
export const ROOMS = FLOORS * ROOMS_A_FLOOR;
export const FLOOR_NAMES = ['Ground floor', 'First floor', 'Second floor', 'Third floor', 'Fourth floor', 'Fifth floor', 'Sixth floor', 'The attics'];

export const numberOnTheDoor = (i) => (Math.floor(i / ROOMS_A_FLOOR) + 1) * 100 + (i % ROOMS_A_FLOOR) + 1;
export const indexOfNumber = (n) => (Math.floor(n / 100) - 1) * ROOMS_A_FLOOR + (n % 100) - 1;
export const floorOf = (i) => Math.floor(i / ROOMS_A_FLOOR) + 1;

export function todaysRoom(day = Math.floor(Date.now() / 86400000)) {
  return (day * 37 + 11) % ROOMS;
}
