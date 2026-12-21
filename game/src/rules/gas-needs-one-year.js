// Gas was laid in the first paper and taken out after the second. It runs along the wall from the meter, and only
// through drops that are showing the same year: a pipe cannot cross from 1911 into 1962.
export const hasGas = (layer) => layer <= 1;

export function dropsBetween(a, b) {
  const [from, to] = a < b ? [a, b] : [b, a], run = [];
  for (let i = from; i <= to; i++) run.push(i);
  return run;
}

/** True when gas reaches drop `to` from the meter at the year that drop is showing. */
export function gasReaches(room, shows, to) {
  const layer = shows[to];
  return hasGas(layer) && dropsBetween(room.meter, to).every((d) => shows[d] === layer);
}

/** The drops gas has got to so far, walking out from the meter. */
export function litRun(room, shows) {
  const layer = shows[room.meter], run = [];
  if (!hasGas(layer)) return run;
  for (const step of [-1, 1]) for (let d = room.meter; d >= 0 && d < shows.length && shows[d] === layer; d += step) if (!run.includes(d)) run.push(d);
  return run;
}
