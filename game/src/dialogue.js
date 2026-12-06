// dialogue.js — dialogue lines and the dialogue box. Pak Darno remembers what Rara has done:
// his lines are chosen from the flags in state.js, so he comments on her progress.

export function darnoGreeting(state) {
  const f = state.flags;
  if (f.finished) return [['Pak Darno', 'There it burns, Rara. The market can open now — and you lit it.']];
  if (f.lanternLit) return [['Pak Darno', 'It burns! Lower it gently... no — raise it high, let all of Jogja see it!']];
  if (f.lanternLowered) return [['Pak Darno', 'The great lantern hangs low and waits. Its wick is dry — it needs a spark, girl.']];
  if (f.pulleyOiled) return [['Pak Darno', 'The pulley turns sweetly now. Pull the rope and bring the great lantern down.']];
  if (f.hasOil && f.sawPhoto) return [['Pak Darno', 'You looked at the old photograph, I saw. Your grandmother lit that lantern too. Now — the pulley, Rara. Oil it.']];
  if (f.hasOil) return [['Pak Darno', 'Good, you have the oil can. The pulley above the great lantern has not turned in a year. Oil it.']];
  if (f.sawPhoto) return [['Pak Darno', 'That photograph? Sekaten, forty years ago. I was small, holding the rope. Tonight the rope is yours.']];
  if (!f.metDarno) {
    return [
      ['Pak Darno', 'Rara! There you are. The Sekaten night market opens at dusk, and the Lentera Agung still hangs dark.'],
      ['Rara', 'I will light it, Pak. Where do I start?'],
      ['Pak Darno', 'The pulley is jammed stiff. Take the oil can from my workbench, and find a spark for the wick. Go on, girl.'],
    ];
  }
  return [['Pak Darno', 'The oil can sits on my workbench, Rara. And check the crate by the hearth — old things hide there.']];
}

// Post-ending beat: played once when Rara talks to Pak Darno again after the great lantern
// is lit, the ending exchange is done, and he has already given his "there it burns" line.
export function darnoPostEnding(state) {
  return [
    ['Pak Darno', 'Hear that, Rara? The gamelan is tuning up and the crowd is already drifting in, all of them walking toward your light.'],
    ['Pak Darno', 'Look close at the paper panels — that ring of little stars was painted by your mother, the year she turned your age. She said a lantern should carry its keeper\'s family in it.'],
    ['Rara', 'Then she is here tonight too, Pak. In the light.'],
    ['Pak Darno', 'She is, girl. She is. Now go — stand where they can see you. The keeper of the Lentera Agung should greet her market.'],
  ];
}

export const LINES = {
  takeOil: [
    ['Rara', 'The oil can. Still warm from the sun.'],
    ['Pak Darno', 'Mind you do not spill it. That oil cost me two chickens.'],
  ],
  oilAgain: [['Rara', 'I already have the oil can.']],
  findFlint: [
    ['Rara', 'Under the crate lid... a flint striker! Dented, but the edge is sharp.'],
    ['Rara', 'This will spark the wick.'],
  ],
  crateEmpty: [['Rara', 'Just straw and mouse dreams in here now.']],
  oilPulley: [
    ['Rara', 'Easy... easy... there! The oil runs into the wheel.'],
    ['Pak Darno', 'Hear that? It sighs like an old man standing up. The pulley is free, Rara.'],
  ],
  pulleyStuck: [['Rara', 'The pulley wheel will not budge. It needs oil — the can on the workbench.']],
  pulleyFree: [['Rara', 'The pulley turns smoothly now.']],
  lowerLantern: [
    ['Rara', 'Heave... heave... down she comes, slow and grand.'],
    ['Pak Darno', 'Steady hands. She has never fallen in sixty years. Do not make tonight the first.'],
  ],
  ropeHigh: [['Rara', 'The rope raises and lowers the great lantern. First, the pulley must turn — it is jammed.']],
  ropeAgain: [['Rara', 'The lantern is already down, wick within reach.']],
  lightLantern: [
    ['Rara', 'Flint to wick... strike... strike... THERE!'],
    ['Pak Darno', 'Ahh. Look at her glow. Lentera Agung wakes again.'],
    ['Rara', 'It is beautiful, Pak.'],
    ['Pak Darno', 'You lit it, Rara. When the market crowds come, tell them the lantern-keeper of Jogja is you now.'],
  ],
  lanternHigh: [['Rara', 'The great lantern hangs too high. I must lower it with the rope first.']],
  lanternDark: [['Rara', 'The wick is dry and dark. I need a spark — a flint would do.']],
  lanternLitAlready: [['Rara', 'The Lentera Agung burns bright. The market can open.']],
  photo: [
    ['Rara', 'A photograph, yellow at the edges. A boy holds a rope under a huge lantern.'],
    ['Rara', 'On the back, in pencil: "Sekaten, forty years ago. Darno, age nine."'],
  ],
  kettle: [
    ['Rara', 'The kettle sings over the hearth. Pak Darno\'s ginger tea, strong enough to wake the lantern itself.'],
  ],
  door: [
    ['Rara', 'Beyond the door: gamelan tuning up, vendors shouting, the smell of sate and rain.'],
    ['Rara', 'The whole night market is waiting for our light.'],
  ],
  benchLook: [['Rara', 'Pak Darno\'s workbench: bamboo ribs, rice paper, brushes in a jar of cloudy water.']],
  noItem: [['Rara', 'That does not work.']],
  useOilWrong: [['Rara', 'Oiling that would only make a mess.']],
  useFlintWrong: [['Rara', 'No sparks here — I might set the workshop alight!']],
  darnoBusy: [['Pak Darno', 'One thing at a time, Rara. Finish what your hands are doing.']],
};

export function startDialogue(state, lines) {
  state.dialogue = lines;
  state.dialogueIndex = 0;
}

export function advanceDialogue(state) {
  if (!state.dialogue) return;
  state.dialogueIndex += 1;
  if (state.dialogueIndex >= state.dialogue.length) {
    state.dialogue = null;
    state.dialogueIndex = 0;
  }
}

export function drawDialogue(ctx, state, W, H) {
  if (!state.dialogue) return;
  const line = state.dialogue[state.dialogueIndex];
  const speaker = line[0];
  const text = line[1];
  const boxY = H - 218;
  ctx.fillStyle = 'rgba(24, 14, 8, 0.92)';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(28, boxY, W - 56, 108, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f5c95c';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, 52, boxY + 34);
  ctx.fillStyle = '#fdf3dd';
  ctx.font = '21px Georgia, serif';
  wrapText(ctx, text, 52, boxY + 66, W - 130, 26);
  ctx.fillStyle = '#c9a876';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▸', W - 48, boxY + 96);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}
