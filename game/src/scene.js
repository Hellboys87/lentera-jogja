// scene.js — paints the lantern workshop: dusk light through the open front, wooden beams,
// hanging paper lanterns, workbench, shelves, hearth, and the great lantern on its pulley.

export function drawScene(ctx, state, W, H) {
  const f = state.flags;
  // Back wall in warm shadow.
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#3a2115');
  wall.addColorStop(0.6, '#54301c');
  wall.addColorStop(1, '#2a170e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Dusk light spilling through the open workshop front (left).
  const dusk = ctx.createLinearGradient(0, 0, 520, 0);
  dusk.addColorStop(0, 'rgba(255,166,66,0.55)');
  dusk.addColorStop(1, 'rgba(255,166,66,0)');
  ctx.fillStyle = dusk;
  ctx.beginPath();
  ctx.moveTo(0, 90);
  ctx.lineTo(520, 300);
  ctx.lineTo(520, 640);
  ctx.lineTo(0, 700);
  ctx.closePath();
  ctx.fill();
  // Sky glimpse at the doorway.
  const sky = ctx.createLinearGradient(0, 60, 0, 660);
  sky.addColorStop(0, '#e2603c');
  sky.addColorStop(0.5, '#f59a4e');
  sky.addColorStop(1, '#7a3b5e');
  ctx.fillStyle = sky;
  ctx.fillRect(18, 90, 120, 560);
  ctx.fillStyle = '#5e2a47';
  ctx.fillRect(18, 470, 120, 26); // distant rooftops
  ctx.beginPath();
  ctx.moveTo(18, 470); ctx.lineTo(60, 430); ctx.lineTo(102, 470); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(84, 470); ctx.lineTo(122, 436); ctx.lineTo(138, 452); ctx.lineTo(138, 470); ctx.closePath(); ctx.fill();

  // Floor planks.
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(0, 650, W, 150);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 668 + i * 16);
    ctx.lineTo(W, 668 + i * 16);
    ctx.stroke();
  }

  // Beams and posts.
  ctx.fillStyle = '#33200f';
  ctx.fillRect(0, 40, W, 34);
  ctx.fillRect(150, 40, 26, 640);
  ctx.fillRect(1120, 40, 26, 640);
  ctx.fillStyle = '#241505';
  ctx.fillRect(0, 74, W, 8);

  drawShelves(ctx);
  drawHangingLanterns(ctx, state);
  drawWorkbench(ctx, state);
  drawHearth(ctx, state);
  drawPhoto(ctx);
  drawPulleyAndLantern(ctx, state);
  drawDoorGlow(ctx, state);

  if (f.lanternLit) drawWarmGlow(ctx, W, H);
}

function drawShelves(ctx) {
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(880, 150, 260, 14);
  ctx.fillRect(880, 250, 260, 14);
  const jars = ['#b5522f', '#d9a441', '#7d9b4e', '#4e7d9b', '#a44e7d', '#d97b41'];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = jars[i];
    const x = 896 + i * 40;
    const y = i % 2 === 0 ? 108 : 116;
    ctx.beginPath();
    ctx.roundRect(x, y, 30, 42 - (y - 108), 5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,235,200,0.35)';
    ctx.fillRect(x + 5, y + 6, 6, 20);
  }
  // Paper rolls and bamboo on the lower shelf.
  ctx.strokeStyle = '#e8d9b0';
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(896, 232 - i * 9);
    ctx.lineTo(1110, 226 - i * 9);
    ctx.stroke();
  }
  ctx.strokeStyle = '#9b7b4e';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(920 + i * 46, 250);
    ctx.lineTo(912 + i * 46, 208);
    ctx.stroke();
  }
}

function drawHangingLanterns(ctx, state) {
  const lit = state.flags.lanternLit;
  const spots = [ [300, 84, '#e2603c'], [520, 84, '#f5c95c'], [760, 84, '#7d9b4e'] ];
  for (const [x, y, color] of spots) {
    ctx.strokeStyle = '#1d1108';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 74); ctx.lineTo(x, y); ctx.stroke();
    const g = ctx.createRadialGradient(x, y + 30, 4, x, y + 30, 44);
    g.addColorStop(0, lit ? '#ffe9a8' : '#fff3cf');
    g.addColorStop(1, color);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y + 30, 27, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,40,10,0.6)';
    ctx.lineWidth = 2;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.ellipse(x, y + 30, 27, 34, 0, Math.PI * 0.5 + k * 0.5, Math.PI * 0.5 + k * 0.5 + 0.01);
      ctx.stroke();
    }
    ctx.fillStyle = '#7a2e1d';
    ctx.fillRect(x - 10, y - 4, 20, 8);
    ctx.fillRect(x - 10, y + 60, 20, 8);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y + 68); ctx.lineTo(x, y + 84); ctx.stroke();
  }
}

function drawWorkbench(ctx, state) {
  // Bench top and legs.
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(360, 470, 330, 22);
  ctx.fillStyle = '#54331a';
  ctx.fillRect(376, 492, 20, 110);
  ctx.fillRect(654, 492, 20, 110);
  ctx.fillStyle = '#7d5230';
  ctx.fillRect(360, 462, 330, 10);
  // Paper sheets and bamboo ribs.
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath(); ctx.roundRect(392, 428, 96, 36, 3); ctx.fill();
  ctx.fillStyle = '#e8d3a5';
  ctx.beginPath(); ctx.roundRect(500, 436, 80, 28, 3); ctx.fill();
  ctx.strokeStyle = '#9b7b4e';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(596, 462); ctx.lineTo(640 + i * 12, 420); ctx.stroke();
  }
  // Brush jar.
  ctx.fillStyle = '#4e7d9b';
  ctx.beginPath(); ctx.roundRect(648, 424, 30, 40, 4); ctx.fill();
  ctx.strokeStyle = '#33200f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(656, 424); ctx.lineTo(650, 398); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(666, 424); ctx.lineTo(670, 396); ctx.stroke();
  // Oil can on the bench (gone once taken).
  if (!state.flags.hasOil) {
    ctx.fillStyle = '#8f9aa2';
    ctx.beginPath(); ctx.roundRect(418, 420, 34, 42, 5); ctx.fill();
    ctx.fillStyle = '#6d777f';
    ctx.fillRect(428, 406, 14, 16);
    ctx.strokeStyle = '#565f66';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(452, 428); ctx.lineTo(474, 408); ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.arc(476, 406, 5, 0, Math.PI * 2); ctx.fill();
  }
}

function drawHearth(ctx, state) {
  // Stone hearth, right side, with kettle and the crate beside it.
  ctx.fillStyle = '#5a4a42';
  ctx.beginPath(); ctx.roundRect(950, 520, 210, 130, 8); ctx.fill();
  ctx.fillStyle = '#3a2f2a';
  ctx.beginPath(); ctx.roundRect(985, 556, 140, 94, 40); ctx.fill();
  const flick = state.frozen ? 0 : Math.sin(state.time * 6) * 4;
  const fire = ctx.createRadialGradient(1055, 640, 4, 1055, 640, 62 + flick);
  fire.addColorStop(0, '#ffe9a8');
  fire.addColorStop(0.4, '#f5822f');
  fire.addColorStop(1, 'rgba(180,50,20,0)');
  ctx.fillStyle = fire;
  ctx.beginPath(); ctx.ellipse(1055, 632, 66, 34, 0, 0, Math.PI * 2); ctx.fill();
  // Kettle.
  ctx.fillStyle = '#2e2a28';
  ctx.beginPath(); ctx.ellipse(1055, 556, 40, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#191514';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(1055, 540, 26, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(1078, 522, 7, 12, 0.4, 0, Math.PI * 2); ctx.fill();
  // Crate by the hearth.
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath(); ctx.roundRect(872, 566, 76, 66, 4); ctx.fill();
  ctx.strokeStyle = '#5d3a1e';
  ctx.lineWidth = 4;
  ctx.strokeRect(872, 566, 76, 66);
  ctx.beginPath(); ctx.moveTo(872, 588); ctx.lineTo(948, 588); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(872, 610); ctx.lineTo(948, 610); ctx.stroke();
  if (!state.flags.hasFlint) {
    ctx.fillStyle = '#c7ccd1';
    ctx.beginPath(); ctx.moveTo(892, 566); ctx.lineTo(916, 548); ctx.lineTo(928, 566); ctx.closePath(); ctx.fill();
  }
}

function drawPhoto(ctx) {
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(196, 168, 92, 116);
  ctx.fillStyle = '#8a97a5';
  ctx.fillRect(206, 178, 72, 66);
  ctx.fillStyle = '#f5c95c';
  ctx.beginPath(); ctx.arc(242, 200, 15, 0, Math.PI * 2); ctx.fill(); // the lantern in the photo
  ctx.fillStyle = '#3a2f2a';
  ctx.fillRect(232, 244, 20, 22); // the boy
  ctx.beginPath(); ctx.arc(242, 240, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b5a44';
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Sekaten', 216, 276);
}

function drawPulleyAndLantern(ctx, state) {
  const f = state.flags;
  const wheelX = 1010;
  const wheelY = 120;
  // Rope from ceiling beam down to the lantern, and the pull-rope to the wall cleat.
  const lanternY = f.lanternLowered ? 330 : 168;
  ctx.strokeStyle = '#c9a876';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(wheelX, 74); ctx.lineTo(wheelX, wheelY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wheelX, wheelY); ctx.lineTo(wheelX, lanternY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wheelX, wheelY); ctx.lineTo(1150, 300); ctx.stroke(); // pull rope
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(1144, 292); ctx.lineTo(1156, 308); ctx.stroke(); // cleat
  // Pulley wheel.
  ctx.fillStyle = f.pulleyOiled ? '#a4713a' : '#6e4525';
  ctx.beginPath(); ctx.arc(wheelX, wheelY, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#33200f';
  ctx.beginPath(); ctx.arc(wheelX, wheelY, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241505';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(wheelX, wheelY);
    ctx.lineTo(wheelX + Math.cos(a) * 28, wheelY + Math.sin(a) * 28);
    ctx.stroke();
  }
  if (!f.pulleyOiled) {
    ctx.fillStyle = '#b5522f';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('rusted stiff', wheelX - 38, wheelY - 42);
  }
  drawGreatLantern(ctx, wheelX, lanternY, f.lanternLit);
}

function drawGreatLantern(ctx, cx, topY, lit) {
  const cy = topY + 74;
  if (lit) {
    // Stepped flat-alpha halo (compresses cleanly, still reads as warm glow).
    const halo = [ [235, 'rgba(255,150,50,0.10)'], [180, 'rgba(255,170,60,0.12)'], [128, 'rgba(255,195,80,0.16)'], [88, 'rgba(255,215,110,0.20)'] ];
    for (const [r, color] of halo) {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  const g = ctx.createRadialGradient(cx - 16, cy - 20, 8, cx, cy, 96);
  if (lit) {
    g.addColorStop(0, '#fff6cf');
    g.addColorStop(0.55, '#ffc44e');
    g.addColorStop(1, '#e2603c');
  } else {
    g.addColorStop(0, '#f7e8c8');
    g.addColorStop(0.6, '#e8b96a');
    g.addColorStop(1, '#b5522f');
  }
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(cx, cy, 74, 76, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(110,40,15,0.55)';
  ctx.lineWidth = 2;
  for (let k = -2; k <= 2; k++) {
    ctx.beginPath();
    ctx.ellipse(cx + k * 26, cy, 16, 76, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(cx, cy, 74, 76, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#7a2e1d';
  ctx.fillRect(cx - 26, topY - 8, 52, 14);
  ctx.fillRect(cx - 26, cy + 72, 52, 14);
  // Painted batik motif band.
  ctx.fillStyle = lit ? '#a33c14' : '#8a4a6b';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦ Lentera Agung ✦', cx, cy + 7);
  ctx.textAlign = 'left';
  // Wick.
  ctx.fillStyle = '#2e2015';
  ctx.fillRect(cx - 3, cy + 84, 6, 14);
  if (lit) {
    ctx.fillStyle = '#ffdf7e';
    ctx.beginPath(); ctx.ellipse(cx, cy + 80, 7, 13, 0, 0, Math.PI * 2); ctx.fill();
  }
}

function drawDoorGlow(ctx, state) {
  if (state.flags.lanternLit) return;
  ctx.fillStyle = 'rgba(255,170,80,0.10)';
  ctx.fillRect(18, 90, 120, 560);
}

function drawWarmGlow(ctx, W, H) {
  ctx.fillStyle = 'rgba(255,170,70,0.07)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,185,80,0.06)';
  ctx.beginPath(); ctx.ellipse(W / 2, 320, 520, 300, 0, 0, Math.PI * 2); ctx.fill();
}
