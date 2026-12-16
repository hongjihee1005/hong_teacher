import {makeScene2D, Circle, Line, Txt, Node} from '@motion-canvas/2d';
import {all, createRef, easeOutCubic, easeOutBack, linear, waitFor} from '@motion-canvas/core';

/* 풍선이 터질 때 퍼지는 효과 (배경 없음, 400×400, 1초). HyperFrames 장면이 풍선 자리에 얹어 씀 */
const COR = '#E4785E', MUS = '#E8B44C', SAG = '#7DAE8B', SKY = '#6B9BD3', LAV = '#9A8AD6', INK = '#33384A';
const COLS = [COR, MUS, SAG, SKY, LAV];

export default makeScene2D(function* (view) {
  const ring = createRef<Circle>(), word = createRef<Txt>();
  const rays: Line[] = [], bits: Circle[] = [];
  const N = 10;
  view.add(
    <Node>
      <Circle ref={ring} size={40} stroke={COR} lineWidth={10} opacity={0.9} />
      {Array.from({length: N}, (_, i) => {
        const a = (i / N) * Math.PI * 2;
        return <Line ref={(n: Line) => (rays[i] = n)} points={[[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 40, Math.sin(a) * 40]]}
                     stroke={COLS[i % 5]} lineWidth={9} lineCap="round" />;
      })}
      {Array.from({length: 14}, (_, i) => (
        <Circle ref={(n: Circle) => (bits[i] = n)} size={12 + (i % 3) * 4} fill={COLS[(i + 2) % 5]} />
      ))}
      <Txt ref={word} text="정답!" fontFamily="Jua" fontSize={64} fill={INK} y={20} opacity={0} scale={0.6} />
    </Node>,
  );
  const ang = (i: number) => (i / 14) * Math.PI * 2 + 0.3;
  yield* all(
    ring().size(300, 0.45, easeOutCubic),
    ring().lineWidth(0, 0.45, easeOutCubic),
    ...rays.map((r, i) => {
      const a = (i / N) * Math.PI * 2;
      return all(
        r.points([[Math.cos(a) * 70, Math.sin(a) * 70], [Math.cos(a) * 150, Math.sin(a) * 150]], 0.35, easeOutCubic),
        r.opacity(0, 0.5, linear),
      );
    }),
    ...bits.map((b, i) => all(
      b.position([Math.cos(ang(i)) * (110 + (i % 4) * 22), Math.sin(ang(i)) * (110 + (i % 4) * 22) + 30], 0.8, easeOutCubic),
      b.opacity(0, 0.9, linear),
    )),
    word().opacity(1, 0.25),
    word().scale(1, 0.3, easeOutBack),
    word().y(-10, 0.6, easeOutCubic),
  );
  yield* word().opacity(0, 0.12);
});
