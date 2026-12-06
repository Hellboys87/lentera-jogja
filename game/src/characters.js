// characters.js — draws Rara (apprentice, bright kebaya) and Pak Darno (master, blangkon
// headcloth), with a simple walk bob. Both are painted with shapes, no images.

export function drawDarno(ctx, state) {
  const x = 590;
  const groundY = 648;
  const bob = state.frozen ? 0 : Math.sin(state.time * 1.4) * 1.5;
  const y = groundY + bob * 0.3;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, groundY + 8, 40, 9, 0, 0, Math.PI * 2); ctx.fill();
  // Legs in dark sarong trousers.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x - 20, y - 78, 15, 78);
  ctx.fillRect(x + 6, y - 78, 15, 78);
  // Batik sarong skirt panel.
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 118); ctx.lineTo(x + 26, y - 118); ctx.lineTo(x + 21, y - 74); ctx.lineTo(x - 21, y - 74);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 24, y - 100); ctx.lineTo(x + 24, y - 100); ctx.stroke();
  // Shirt (beskap jacket, deep indigo).
  ctx.fillStyle = '#2e3a5e';
  ctx.beginPath(); ctx.roundRect(x - 27, y - 168, 54, 56, 9); ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 2, y - 168, 4, 50);
  // Arms.
  ctx.strokeStyle = '#2e3a5e';
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(x - 26, y - 158); ctx.lineTo(x - 40, y - 112); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, y - 158); ctx.lineTo(x + 42, y - 118); ctx.stroke();
  ctx.fillStyle = '#a06a42';
  ctx.beginPath(); ctx.arc(x - 41, y - 110, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 43, y - 116, 7, 0, Math.PI * 2); ctx.fill();
  // Head.
  ctx.fillStyle = '#a06a42';
  ctx.beginPath(); ctx.arc(x, y - 188, 21, 0, Math.PI * 2); ctx.fill();
  // Grey moustache.
  ctx.strokeStyle = '#cfc8bd';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y - 180, 10, 0.25, Math.PI - 0.25); ctx.stroke();
  // Blangkon headcloth (batik brown with gold knot).
  ctx.fillStyle = '#6e4525';
  ctx.beginPath();
  ctx.moveTo(x - 23, y - 196);
  ctx.quadraticCurveTo(x, y - 226, x + 23, y - 196);
  ctx.lineTo(x + 23, y - 188);
  ctx.lineTo(x - 23, y - 188);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(x + 20, y - 200, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#54331a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 22, y - 192); ctx.lineTo(x + 22, y - 192); ctx.stroke();
  nameTag(ctx, x, y - 238, 'Pak Darno');
}

export function drawRara(ctx, state) {
  const r = state.rara;
  const bob = r.walking && !state.frozen ? Math.abs(Math.sin(state.time * 10)) * 5 : 0;
  const x = r.x;
  const y = r.y - bob;
  const face = r.face;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(r.x, r.y + 8, 36, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Legs and shoes.
  ctx.fillStyle = '#5e2a47';
  const stride = r.walking && !state.frozen ? Math.sin(state.time * 10) * 9 : 0;
  ctx.fillRect(x - 16 + stride * 0.4, y - 62, 12, 62);
  ctx.fillRect(x + 5 - stride * 0.4, y - 62, 12, 62);
  ctx.fillStyle = '#33200f';
  ctx.fillRect(x - 19 + stride * 0.4, y - 6, 17, 6);
  ctx.fillRect(x + 3 - stride * 0.4, y - 6, 17, 6);
  // Batik skirt (parang pattern, plum and gold).
  const skirt = ctx.createLinearGradient(x, y - 128, x, y - 56);
  skirt.addColorStop(0, '#8a2e5e');
  skirt.addColorStop(1, '#5e2a47');
  ctx.fillStyle = skirt;
  ctx.beginPath();
  ctx.moveTo(x - 25, y - 128); ctx.lineTo(x + 25, y - 128); ctx.lineTo(x + 31, y - 56); ctx.lineTo(x - 31, y - 56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#f5c95c';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 26, y - 106); ctx.lineTo(x + 27, y - 92); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 28, y - 84); ctx.lineTo(x + 29, y - 70); ctx.stroke();
  // Kebaya top (bright coral red with gold sash).
  ctx.fillStyle = '#d94f30';
  ctx.beginPath(); ctx.roundRect(x - 24, y - 172, 48, 48, 8); ctx.fill();
  ctx.fillStyle = '#f5c95c';
  ctx.fillRect(x - 24, y - 134, 48, 7);
  // Arms (one reaches forward in facing direction).
  ctx.strokeStyle = '#d94f30';
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(x - 22, y - 162); ctx.lineTo(x - 34, y - 122); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 22, y - 162); ctx.lineTo(x + 22 + face * 14, y - 126); ctx.stroke();
  ctx.fillStyle = '#b57a4e';
  ctx.beginPath(); ctx.arc(x - 35, y - 120, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 22 + face * 15, y - 124, 6, 0, Math.PI * 2); ctx.fill();
  // Head with hair bun and a frangipani flower.
  ctx.fillStyle = '#b57a4e';
  ctx.beginPath(); ctx.arc(x, y - 192, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241505';
  ctx.beginPath(); ctx.arc(x, y - 200, 19, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 14, y - 210, 8, 0, Math.PI * 2); ctx.fill(); // bun
  ctx.fillStyle = '#fdf3dd';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(x + 20 + Math.cos(a) * 5, y - 206 + Math.sin(a) * 5, 4, 2.4, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f5c95c';
  ctx.beginPath(); ctx.arc(x + 20, y - 206, 2.4, 0, Math.PI * 2); ctx.fill();
  // Face: eye looking in facing direction.
  ctx.fillStyle = '#241505';
  ctx.beginPath(); ctx.arc(x + face * 6, y - 192, 2.4, 0, Math.PI * 2); ctx.fill();
  nameTag(ctx, x, y - 232, 'Rara');
}

function nameTag(ctx, x, y, text) {
  ctx.font = '13px Georgia, serif';
  const w = ctx.measureText(text).width + 14;
  ctx.fillStyle = 'rgba(24,14,8,0.65)';
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 12, w, 19, 6); ctx.fill();
  ctx.fillStyle = '#f2e3c2';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 2);
  ctx.textAlign = 'left';
}
