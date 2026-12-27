const chute = c => G(S(el(1, c, 0, 0, 0), 1, .62, 1), ...N(8, i => { const a = i * PI / 4; return el(.2, 0xffffff, cos(a) * .84, -.12, sin(a) * .84, 1, .55, 1) }), ...N(4, i => { const a = i * PI / 2 + PI / 4; return tb([[cos(a) * .8, -.15, sin(a) * .8], [cos(a) * .3, -1.05, sin(a) * .3]], .022, 0x6a7280, 8) }), at(giftM(.72, .62, c, 0xffffff), 0, -1.62, 0));
const CC = [0xe5534b, 0xf2a02c, 0x4fae5a, 0x3a9ad0, 0x8a5bc9], runner = (f, a) => s => s(P(f, a ? { a: [.45, 1.1], b: [.45, -1.1], l: [-.9, .9] } : { a: [.45, -1.1], b: [.45, 1.1], l: [.9, -.9] }), 0, 0, 0, 1, 1.05);
export default {
  'ka': runner(3, 1), 'kb': runner(3, 0), 'ea': runner(8, 1), 'eb': runner(8, 0),
  'kc': s => { s.p(3, 'up ha', 0, 0, 0, 1) }, 'ec': s => { s.p(8, 'up ha', 0, 0, 0, 1) },
  'd0': s => s(chute(CC[0]), 0, 2.4, 0), 'd1': s => s(chute(CC[1]), 0, 2.4, 0), 'd2': s => s(chute(CC[2]), 0, 2.4, 0), 'd3': s => s(chute(CC[3]), 0, 2.4, 0), 'd4': s => s(chute(CC[4]), 0, 2.4, 0),
  'game': s => { s(chute(CC[0]), -1.9, 3.5, -.3, .85); s(chute(CC[3]), 1.85, 3.9, -.5, .8); s(chute(CC[1]), .1, 4.7, -.9, .7); s.p(8, 'up ha', -.75, .2, .1, 1); s.p(3, 'up oh', .85, .2, -.15, 1.05); s(giftM(.8, .7, CC[2], 0xffffff), -2.3, 0, .6) }
};
