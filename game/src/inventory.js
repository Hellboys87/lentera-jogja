// inventory.js — the bottom inventory strip and the hand-drawn item icons (oil can, flint).

export const ITEM_NAMES = {
  oil: 'Oil Can',
  flint: 'Flint Striker',
};

export function drawInventory(ctx, state, W, H) {
  const stripY = H - 96;
  ctx.fillStyle = 'rgba(30, 18, 10, 0.95)';
  ctx.fillRect(0, stripY, W, 96);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, stripY); ctx.lineTo(W, stripY); ctx.stroke();
  ctx.fillStyle = '#c9a876';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('INVENTORY', 22, stripY + 24);
  const slots = 6;
  for (let i = 0; i < slots; i++) {
    const x = 22 + i * 84;
    const y = stripY + 32;
    const item = state.inventory[i];
    ctx.fillStyle = '#241610';
    ctx.strokeStyle = item && state.selectedItem === item ? '#ffe9a8' : '#6e4525';
    ctx.lineWidth = item && state.selectedItem === item ? 3 : 2;
    ctx.beginPath(); ctx.roundRect(x, y, 68, 54, 7); ctx.fill(); ctx.stroke();
    if (item) drawItemIcon(ctx, item, x + 34, y + 27);
  }
  if (state.selectedItem) {
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '16px Georgia, serif';
    ctx.fillText('Using: ' + ITEM_NAMES[state.selectedItem] + ' — click a place to use it, or click it again to put it away.', 560, stripY + 58);
  } else {
    ctx.fillStyle = '#8a7455';
    ctx.font = '16px Georgia, serif';
    ctx.fillText('Goal: light the Lentera Agung before the Sekaten night market opens.', 560, stripY + 58);
  }
}

export function inventoryHit(state, mx, my, W, H) {
  const stripY = H - 96;
  if (my < stripY + 32 || my > stripY + 86) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const x = 22 + i * 84;
    if (mx >= x && mx <= x + 68) return state.inventory[i];
  }
  return null;
}

export function drawItemIcon(ctx, item, cx, cy) {
  if (item === 'oil') {
    ctx.fillStyle = '#9aa5ad';
    ctx.beginPath(); ctx.roundRect(cx - 13, cy - 12, 26, 26, 4); ctx.fill();
    ctx.fillStyle = '#78828a';
    ctx.fillRect(cx - 5, cy - 20, 10, 9);
    ctx.strokeStyle = '#59636b';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 12, cy - 6); ctx.lineTo(cx + 24, cy - 18); ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.arc(cx + 25, cy - 19, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e2603c';
    ctx.fillRect(cx - 13, cy + 1, 26, 7);
  } else if (item === 'flint') {
    ctx.fillStyle = '#c7ccd1';
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 12); ctx.lineTo(cx - 4, cy - 16); ctx.lineTo(cx + 8, cy + 2); ctx.lineTo(cx + 18, cy - 10); ctx.lineTo(cx + 16, cy + 12);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7d858d';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffdf7e';
    ctx.beginPath();
    ctx.moveTo(cx + 12, cy - 20); ctx.lineTo(cx + 15, cy - 12); ctx.lineTo(cx + 20, cy - 15); ctx.lineTo(cx + 16, cy - 8); ctx.lineTo(cx + 19, cy - 4); ctx.lineTo(cx + 11, cy - 10);
    ctx.closePath(); ctx.fill();
  }
}
