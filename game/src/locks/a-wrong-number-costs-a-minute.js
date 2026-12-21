// Guessing is allowed and never pays: every wrong number, the paste sets a minute sooner.
export const MINUTE = 60;
export const setsSooner = (session) => { session.elapsed += session.untimed ? 0 : MINUTE; session.state = { ...session.state, wrong: session.state.wrong + 1 }; };
