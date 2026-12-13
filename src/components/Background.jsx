import { useEffect, useMemo, useRef } from 'react';
import { IMAGES } from '../data/images.js';

const DIRECTIONS = [
  [-70, 0],
  [0, -70],
  [70, 0],
  [0, 70],
];
const SLIDE_COUNT = 4;
const TILE_COUNT = 8;
const ROUND_MS = 10800;
const TEAR_MS = 9000;

export default function Background({ slide, setSlide }) {
  const tilesRef = useRef([]);
  const reduced = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  useEffect(() => {
    if (!reduced) return;
    tilesRef.current.filter(Boolean).forEach((tile, i) => {
      tile.style.opacity = 1;
      tile.querySelector('i').style.backgroundImage = `url(${IMAGES[i]})`;
    });
    setSlide(0);
  }, [reduced, setSlide]);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % SLIDE_COUNT);
    }, ROUND_MS);
    return () => clearInterval(id);
  }, [reduced, setSlide]);

  useEffect(() => {
    if (reduced) return;
    const tiles = tilesRef.current.filter(Boolean);
    const cancelAll = () =>
      tiles.forEach((t) => t.getAnimations({ subtree: true }).forEach((a) => a.cancel()));

    cancelAll();

    tiles.forEach((tile, i) => {
      const image = tile.querySelector('i');
      const frame = tile.querySelector('b');
      image.style.backgroundImage = `url(${IMAGES[(slide * TILE_COUNT + i) % IMAGES.length]})`;
      const [x, y] = DIRECTIONS[(i + slide) % 4];
      const s = i % 2 ? 1 : -1;
      const w = i * 240;

      tile.animate(
        [
          {
            opacity: 0,
            transform: `translate(${x}px,${y}px) rotate(${3 * s}deg) scale(1.12)`,
            clipPath: 'inset(100% 0 0 0)',
          },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
        ],
        { duration: 1100, delay: w, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
      );
      frame.animate([{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], {
        duration: 800,
        delay: w + 900,
        fill: 'both',
      });
      image.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }], {
        duration: 11000,
        delay: w,
        easing: 'linear',
        fill: 'both',
      });
    });

    const tearId = setTimeout(() => {
      tiles.forEach((tile, i) => {
        const [x, y] = DIRECTIONS[(i + slide + 2) % 4];
        tile.animate(
          [
            { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
            {
              opacity: 0,
              transform: `translate(${x}px,${y}px) scale(.96)`,
              clipPath: 'inset(0 0 100% 0)',
            },
          ],
          { duration: 800, delay: i * 110, easing: 'ease-in', fill: 'forwards' }
        );
      });
    }, TEAR_MS);

    return () => {
      clearTimeout(tearId);
      cancelAll();
    };
  }, [slide, reduced]);

  return (
    <div id="bg" aria-hidden="true">
      {Array.from({ length: TILE_COUNT }, (_, i) => (
        <div
          className="t"
          key={i}
          ref={(el) => {
            tilesRef.current[i] = el;
          }}
        >
          <i />
          <b />
        </div>
      ))}
    </div>
  );
}
