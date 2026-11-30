import { useEffect, useRef } from 'react';

/** A soft, non-interactive spotlight that follows a mouse or trackpad cursor. */
export default function CursorEffect() {
  const spotlightRef = useRef(null);

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointer.matches || motion.matches) return undefined;

    const spotlight = spotlightRef.current;
    if (!spotlight) return undefined;

    const onPointerMove = (event) => {
      spotlight.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      spotlight.classList.add('cursor-spotlight-visible');
    };

    const onPointerLeave = () => spotlight.classList.remove('cursor-spotlight-visible');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />;
}
