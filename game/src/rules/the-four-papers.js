// The room was papered four times. Index 0 is the oldest paper, 3 is the one on top when you arrive.
export const YEARS = [1911, 1938, 1962, 1987];
export const OLDEST = 0;
export const TOP = 3;
export const DROPS = 6; // a "drop" is one hung length of wallpaper, ceiling to skirting

export const yearOf = (layer) => YEARS[layer];
export const everyDrop = [0, 1, 2, 3, 4, 5];
