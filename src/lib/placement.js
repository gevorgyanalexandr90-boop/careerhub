const GAP = 8;
const EDGE = 16;
const HEADER = 72;
const FULL_HEIGHT = 320;
const COMFORTABLE = 260;

/**
 * Where the list of a dropdown fits: under its field, or above it when the
 * field sits near the bottom of the screen. Called at the moment it opens.
 */
export function placeList(field) {
  const { top, bottom } = field.getBoundingClientRect();
  const below = window.innerHeight - bottom - GAP - EDGE;
  const above = top - HEADER - GAP - EDGE;
  const up = below < COMFORTABLE && above > below;
  return { up, maxHeight: Math.max(176, Math.min(FULL_HEIGHT, up ? above : below)) };
}

export const LIST_BELOW = { up: false, maxHeight: FULL_HEIGHT };

export const listSide = (place) => (place.up ? 'bottom-full mb-2' : 'top-full mt-2');
