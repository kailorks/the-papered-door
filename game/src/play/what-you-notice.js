// What you think when you look at a thing, by year. The clues are in here, in plain words, if you read them.
const LOOKS = {
  wardrobe: ['A tailor\'s sample, still smelling of cedar. The coat was hung this morning.', 'His coat. Nobody has liked to move it. The lining is stiff, as if something were sewn in.', 'The coat again. Mothballs in every pocket. Somebody is afraid of moths.', 'Still the coat. Something hard is sewn in the lining, with a surgeon\'s stitches.'],
  pot: ['Good earth, never planted. The foot of the pot is too heavy for its size.', 'An empty pot. Something was baked into the clay, and I have no hammer.', 'They keep umbrellas in it on Sundays. Something shifts in the base.', 'A pot of dust. If only something had been growing in it all this time.'],
  hearth: ['A coal fire. Beside it a crack in the skirting, and something shining at the back.', 'Scratching behind the crack at night. Mice, and hungry ones.', 'The crack is still there. Whatever shines in it is longer than my finger can reach.', 'Boarded up. In the crack beside it something catches the light.'],
  sink: ['A tap with no handle. The plaster beside it sounds hollow.', 'Still no handle. A square spindle, bone dry. The wall beside it sounds hollow.', 'No handle, no drip, no damp. The driest wall in the house.', 'Dry for eighty years. That wall has never had a reason to come down.'],
  crock: ['A pickling jar with a green lump in it. That is verdigris: there is metal inside.', 'The same green lump. Lemon would shift it in a week; vinegar would need years.', 'Nobody has washed this jar. The lump has gone nowhere.', 'The green lump, greener.'],
  clock: ['An eight-day clock with no key. The hands hang loose.', 'It has not gone since anyone can remember. The day card is blank.', 'Stopped, but not at any time. It was never wound to begin with.', 'If somebody had wound it once, it would have stopped once, and it would still say when.'],
  window: ['Sun all morning on this sill. Everything on it fades.', 'The curtains have gone pale where the sun gets them.', 'South facing. Newspapers turn yellow here in a week and white in a year.', 'Bricked up. No sun will ever fade anything here again.'],
  bracket: ['A gas bracket with no mantle. Somebody has been fingering the wall above it.', 'There is a greasy mark on the paper above the bracket. Writing, perhaps, if there were soot to show it.', 'Electric now. The wall above it is a little shiny in places.', 'A dead fitting. The wall above has a greasy shine, like writing with nothing to write in.'],
  safe: ['A painting of a horse. The wall behind it is solid.', 'Miss Cope\'s safe. Three numbers, turning back the other way after each.', 'The safe is still here, and still shut. The dial turns sweetly.', 'Rusted into one piece. It would have opened in Miss Cope\'s day.'],
  trunk: ['An umbrella stand and a chair. The trunk has not come yet.', 'Miss Cope\'s tin trunk, stamped T.C. Locked.', 'Her trunk is still here, though she is not. Locked.', 'The lock is rust all through. No key would turn in that.'],
  door: ['The door. Three wheels under three little pictures, and a square hole where the knob goes.', 'She nailed the door up and papered over it. What was she keeping in?', 'There is a ridge under this paper, the shape of a door.', 'The paper is not quite flat here. A line up, a line across, a line down.'],
};
const AFTER = {
  begun: ['Done. It only needs leaving alone.', 'Nothing yet. Give it a paper or two.'],
  working: ['Coming along. It wants another paper.', 'Not finished. Another paper on top should do it.'],
  gone: ['Too late: somebody has cleared up. It was here in the paper underneath.', 'All tidied away by now. Try one paper back.'],
  emptied: ['Empty. I have what was in it.', 'Nothing more here.'],
};
export function whatYouNotice(offer, layer, state) {
  if (offer.why === 'late') return 'Nothing left on top of this will have time to happen. I need an older paper.';
  if (offer.why === 'gas') return offer.on === 'door' ? 'Too dark to read the wheels. The gas has to reach this lamp: every drop from the meter to here in 1911.' : 'No gas at this bracket. The pipe only runs through drops that show the same year, all the way from the meter.';
  if (offer.far && AFTER[offer.far]) return AFTER[offer.far][state.moves % 2];
  if (offer.words === 'Empty now') return 'Open, and empty. I have what was in it.';
  if (/Still (locked|shut)/.test(offer.words)) return 'I opened it later than this, so here it is still shut.';
  return LOOKS[offer.on][layer];
}
export const PAPER_SAYS = ['1911. Every bird faces the window. Nearly every bird.', '1938. Miss Cope chose it to cheer the place up.', '1962. The Lamb brothers hung it over a weekend.', '1987. Whoever hung this was in a hurry to cover the last one.'];
