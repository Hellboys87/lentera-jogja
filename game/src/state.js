// state.js — game state: flags, inventory contents and puzzle progress for Lentera Jogja.

export function createState() {
  return {
    flags: {
      metDarno: false,
      sawPhoto: false,
      hasOil: false,
      hasFlint: false,
      pulleyOiled: false,
      lanternLowered: false,
      lanternLit: false,
      kettleHeard: false,
      doorHeard: false,
      finished: false,
      darnoFarewellHeard: false,
      darnoPostEndingSeen: false,
    },
    inventory: [],
    selectedItem: null,
    rara: { x: 430, y: 640, targetX: 430, targetY: 640, walking: false, face: 1, bob: 0 },
    pendingAction: null,
    dialogue: null,
    dialogueIndex: 0,
    hoverHotspot: null,
    frozen: false,
    time: 0,
  };
}

export function addItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}
