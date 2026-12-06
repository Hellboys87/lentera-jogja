// hotspots.js — hotspot definitions and what each one does. Every interaction is completable
// with the mouse alone; using the wrong item gives a hint line, never a dead end.

import { addItem } from './state.js';
import { darnoGreeting, darnoPostEnding, startDialogue, LINES } from './dialogue.js';

export const HOTSPOTS = [
  { id: 'darno', name: 'Pak Darno', x: 545, y: 420, w: 95, h: 235, walkX: 505, walkY: 650 },
  { id: 'bench', name: 'Workbench & Oil Can', x: 355, y: 400, w: 340, h: 110, walkX: 470, walkY: 640 },
  { id: 'photo', name: 'Wall Photograph', x: 190, y: 160, w: 105, h: 130, walkX: 245, walkY: 640 },
  { id: 'crate', name: 'Crate by the Hearth', x: 865, y: 540, w: 90, h: 100, walkX: 845, walkY: 655 },
  { id: 'kettle', name: 'Hearth & Kettle', x: 950, y: 480, w: 215, h: 175, walkX: 960, walkY: 660 },
  { id: 'pulley', name: 'Pulley Wheel', x: 972, y: 84, w: 78, h: 74, walkX: 985, walkY: 640 },
  { id: 'rope', name: 'Lantern Rope', x: 1128, y: 270, w: 48, h: 90, walkX: 1095, walkY: 645 },
  { id: 'lantern', name: 'The Great Lantern', x: 928, y: 150, w: 165, h: 345, walkX: 990, walkY: 650 },
  { id: 'door', name: 'Workshop Door', x: 12, y: 84, w: 132, h: 575, walkX: 185, walkY: 650 },
];

export function hotspotAt(mx, my) {
  for (const h of HOTSPOTS) {
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}

export function interact(state, hotspot) {
  const f = state.flags;
  const item = state.selectedItem;
  state.selectedItem = null;

  if (item) {
    useItemOn(state, item, hotspot);
    return;
  }

  switch (hotspot.id) {
    case 'darno': {
      // Post-ending beat: once the lantern is lit, the ending is done, and Rara has already
      // heard Pak Darno's "there it burns" line, talking to him once more plays a warm
      // extra exchange about the gathering crowd and her mother's lantern pattern.
      if (f.lanternLit && f.finished && f.darnoFarewellHeard && !f.darnoPostEndingSeen) {
        f.darnoPostEndingSeen = true;
        f.metDarno = true;
        startDialogue(state, darnoPostEnding(state));
        break;
      }
      const lines = darnoGreeting(state);
      if (f.finished) f.darnoFarewellHeard = true;
      f.metDarno = true;
      startDialogue(state, lines);
      break;
    }
    case 'bench': {
      if (!f.hasOil) {
        f.hasOil = true;
        addItem(state, 'oil');
        startDialogue(state, LINES.takeOil);
      } else {
        startDialogue(state, LINES.benchLook);
      }
      break;
    }
    case 'photo': {
      f.sawPhoto = true;
      startDialogue(state, LINES.photo);
      break;
    }
    case 'crate': {
      if (!f.hasFlint) {
        f.hasFlint = true;
        addItem(state, 'flint');
        startDialogue(state, LINES.findFlint);
      } else {
        startDialogue(state, LINES.crateEmpty);
      }
      break;
    }
    case 'kettle': {
      f.kettleHeard = true;
      startDialogue(state, LINES.kettle);
      break;
    }
    case 'door': {
      f.doorHeard = true;
      startDialogue(state, LINES.door);
      break;
    }
    case 'pulley': {
      startDialogue(state, f.pulleyOiled ? LINES.pulleyFree : LINES.pulleyStuck);
      break;
    }
    case 'rope': {
      if (!f.pulleyOiled) {
        startDialogue(state, LINES.ropeHigh);
      } else if (!f.lanternLowered) {
        f.lanternLowered = true;
        startDialogue(state, LINES.lowerLantern);
      } else {
        startDialogue(state, LINES.ropeAgain);
      }
      break;
    }
    case 'lantern': {
      if (f.lanternLit) startDialogue(state, LINES.lanternLitAlready);
      else if (!f.lanternLowered) startDialogue(state, LINES.lanternHigh);
      else startDialogue(state, LINES.lanternDark);
      break;
    }
    default:
      startDialogue(state, LINES.noItem);
  }
}

function useItemOn(state, item, hotspot) {
  const f = state.flags;
  if (item === 'oil' && hotspot.id === 'pulley') {
    if (!f.pulleyOiled) {
      f.pulleyOiled = true;
      startDialogue(state, LINES.oilPulley);
    } else {
      startDialogue(state, LINES.pulleyFree);
    }
    return;
  }
  if (item === 'flint' && hotspot.id === 'lantern') {
    if (f.lanternLit) {
      startDialogue(state, LINES.lanternLitAlready);
    } else if (!f.lanternLowered) {
      startDialogue(state, LINES.lanternHigh);
    } else {
      f.lanternLit = true;
      f.finished = true;
      startDialogue(state, LINES.lightLantern);
    }
    return;
  }
  if (item === 'oil') {
    startDialogue(state, LINES.useOilWrong);
    return;
  }
  if (item === 'flint') {
    startDialogue(state, LINES.useFlintWrong);
    return;
  }
  startDialogue(state, LINES.noItem);
}

export function drawHotspotHints(ctx, state) {
  // Subtle warm glints on usable hotspots so they read as interactive in screenshots.
  for (const h of HOTSPOTS) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const pulse = state.frozen ? 0.5 : 0.5 + Math.sin(state.time * 2.4 + cx) * 0.2;
    ctx.fillStyle = 'rgba(255, 210, 110,' + (0.10 + pulse * 0.08).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.min(h.w, 90) / 2, Math.min(h.h, 90) / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    if (state.hoverHotspot === h) {
      ctx.strokeStyle = 'rgba(255, 233, 168, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(h.x, h.y, h.w, h.h, 8);
      ctx.stroke();
    }
  }
}

export function drawHoverLabel(ctx, state, mx, my) {
  const h = state.hoverHotspot;
  if (!h || state.dialogue) return;
  ctx.font = 'bold 17px Georgia, serif';
  const label = state.selectedItem ? 'Use on: ' + h.name : h.name;
  const w = ctx.measureText(label).width + 22;
  let x = mx + 16;
  let y = my - 38;
  if (x + w > 1270) x = mx - w - 10;
  if (y < 8) y = my + 18;
  ctx.fillStyle = 'rgba(24, 14, 8, 0.92)';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, 30, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(label, x + 11, y + 21);
}
