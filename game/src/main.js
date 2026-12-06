// main.js — boot, game loop, walking to clicked hotspots, hover labels, cursor changes,
// and the deterministic ?shot=N screenshot states used for the entry renders.

import { createState, addItem } from './state.js';
import { drawScene } from './scene.js';
import { drawDarno, drawRara } from './characters.js';
import { drawDialogue, advanceDialogue, startDialogue, darnoGreeting, LINES } from './dialogue.js';
import { drawInventory, inventoryHit } from './inventory.js';
import { HOTSPOTS, hotspotAt, interact, drawHotspotHints, drawHoverLabel } from './hotspots.js';

const W = 1280;
const H = 800;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
let mouseX = -1;
let mouseY = -1;

function setupShot(n) {
  state.frozen = true;
  state.flags.metDarno = true;
  state.flags.hasOil = true;
  state.flags.hasFlint = true;
  addItem(state, 'oil');
  addItem(state, 'flint');
  if (n === 1) {
    state.rara.x = 430; state.rara.y = 640; state.rara.targetX = 430; state.rara.targetY = 640;
    state.rara.face = 1;
    startDialogue(state, [['Pak Darno', 'The pulley is jammed stiff, Rara. Oil it well — the whole night market waits on our light.']]);
  } else if (n === 2) {
    state.flags.pulleyOiled = false;
    state.rara.x = 955; state.rara.y = 640; state.rara.targetX = 955; state.rara.targetY = 640;
    state.rara.face = 1;
    state.selectedItem = 'oil';
    startDialogue(state, [['Rara', 'The pulley is stiff with rust — hold still, old wheel, here comes the oil.']]);
  } else if (n === 3) {
    state.flags.pulleyOiled = true;
    state.flags.lanternLowered = true;
    state.flags.lanternLit = true;
    state.flags.finished = true;
    state.rara.x = 880; state.rara.y = 645; state.rara.targetX = 880; state.rara.targetY = 645;
    state.rara.face = 1;
    startDialogue(state, [['Pak Darno', 'You lit it, Rara. When the crowds come, tell them the lantern-keeper of Jogja is you now.']]);
  }
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  setupShot(parseInt(shot, 10) || 1);
} else {
  startDialogue(state, darnoGreeting(state));
  state.flags.metDarno = true;
}

function toGameCoords(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((evt.clientX - rect.left) / rect.width) * W,
    y: ((evt.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('mousemove', (evt) => {
  const p = toGameCoords(evt);
  mouseX = p.x;
  mouseY = p.y;
  state.hoverHotspot = hotspotAt(p.x, p.y);
  canvas.style.cursor = state.hoverHotspot || inventoryHit(state, p.x, p.y, W, H) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (evt) => {
  if (state.frozen) return;
  const p = toGameCoords(evt);
  if (state.dialogue) {
    advanceDialogue(state);
    return;
  }
  const item = inventoryHit(state, p.x, p.y, W, H);
  if (item) {
    state.selectedItem = state.selectedItem === item ? null : item;
    return;
  }
  if (p.y > H - 96) return;
  const h = hotspotAt(p.x, p.y);
  if (h) {
    state.rara.targetX = h.walkX;
    state.rara.targetY = h.walkY;
    state.rara.face = h.walkX >= state.rara.x ? 1 : -1;
    state.rara.walking = true;
    state.pendingAction = h;
  } else {
    state.rara.targetX = Math.max(60, Math.min(W - 60, p.x));
    state.rara.targetY = Math.max(600, Math.min(690, p.y));
    state.rara.face = state.rara.targetX >= state.rara.x ? 1 : -1;
    state.rara.walking = true;
    state.pendingAction = null;
  }
});

const SPEED = 260;
let last = performance.now();

function step(now) {
  const dt = state.frozen ? 0 : Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  const r = state.rara;
  if (r.walking && dt > 0) {
    const dx = r.targetX - r.x;
    const dy = r.targetY - r.y;
    const dist = Math.hypot(dx, dy);
    const move = SPEED * dt;
    if (dist <= move || dist < 4) {
      r.x = r.targetX;
      r.y = r.targetY;
      r.walking = false;
      if (state.pendingAction) {
        const h = state.pendingAction;
        state.pendingAction = null;
        r.face = h.walkX <= 700 ? 1 : -1;
        interact(state, h);
      }
    } else {
      r.x += (dx / dist) * move;
      r.y += (dy / dist) * move;
      r.face = dx >= 0 ? 1 : -1;
    }
  }
  draw();
  requestAnimationFrame(step);
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, state, W, H);
  drawHotspotHints(ctx, state);
  drawDarno(ctx, state);
  drawRara(ctx, state);
  drawInventory(ctx, state, W, H);
  drawDialogue(ctx, state, W, H);
  if (!state.frozen) drawHoverLabel(ctx, state, mouseX, mouseY);
  if (!state.dialogue && !state.frozen) {
    ctx.fillStyle = 'rgba(253, 243, 221, 0.85)';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('Lentera Jogja — light the great lantern before the Sekaten market opens.', 22, 30);
  }
}

requestAnimationFrame(step);
