// The keyboard, for the same six drops.
export function keysOnTheKeyboard(game) {
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.code;
    if (k === 'KeyM') return void game.sound();
    if (k === 'Escape') return void game.stepBack();
    if (game.near) { if (game.near.key(k)) e.preventDefault(); return; }
    if (!game.playing) return;
    const plain = {
      ArrowLeft: () => game.choose((game.now ?? 1) - 1), ArrowRight: () => game.choose((game.now ?? -1) + 1),
      ArrowDown: () => game.pull(game.now ?? 0, 'tear'), ArrowUp: () => game.pull(game.now ?? 0, 'paste'),
      KeyA: () => game.choose((game.now ?? 1) - 1), KeyD: () => game.choose((game.now ?? -1) + 1), KeyS: () => game.pull(game.now ?? 0, 'tear'), KeyW: () => game.pull(game.now ?? 0, 'paste'),
      Enter: () => game.useWhatIsHere(), Space: () => game.useWhatIsHere(), KeyE: () => game.useWhatIsHere(),
      KeyH: () => game.hint(), KeyN: () => game.notebook(), KeyK: () => game.keys(),
    }[k];
    const slot = /^Digit([1-4])$/.exec(k);
    if (plain) { e.preventDefault(); plain(); } else if (slot) game.holdSlot(+slot[1] - 1);
  });
}
