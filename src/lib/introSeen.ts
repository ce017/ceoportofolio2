/**
 * Remembers that the terminal intro is over for as long as the site stays open.
 * A plain module variable on purpose: it survives moving between pages, and a
 * refresh or a new visit starts the intro again. Only set it from the browser
 * (effects and handlers), never while rendering on the server.
 */
let seen = false

export const introSeen = () => seen
export const markIntroSeen = () => { seen = true }
