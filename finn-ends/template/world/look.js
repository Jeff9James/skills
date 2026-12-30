// THE LOOK OF YOUR HERO. Change this file first: one colour and one kind of hair, and the film is yours.
'use strict';
const LOOK = {
  hair: 'curl', // 'curl' | 'spikes' | 'bun' | 'tuft' | your own function (see HAIR in chars.js)
  // darkest to lightest: outline, clothes, skin, trousers, shoes. This colour belongs to YOU and to nothing else in the film
  you: ['#13246b', '#2447c9', '#4f7df3', '#bcd2ff', '#e9f0ff'], // blue ball pen
  // you: ['#6b0f45', '#c2247f', '#f05fae', '#ffc9e4', '#fff0f8'], // pink
  // you: ['#4a1470', '#7d2fc0', '#ad6cf0', '#e0c8ff', '#f4ecff'], // purple
  // Green, orange and yellow are all over the places and props, so a hero in those colours gets lost. Blue, purple and pink stand out
};
LOOK.you.forEach((c, i) => (C['B' + i] = c));
