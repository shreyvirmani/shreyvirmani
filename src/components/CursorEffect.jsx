import { useEffect, useRef } from 'react';

/** Replaces the native arrow with a small custom cursor on pointer devices. */
export default function CursorEffect() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine)');
    if (!pointer.matches) return undefined;

    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    document.documentElement.classList.add('custom-cursor-enabled');

    const onPointerMove = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.classList.add('custom-cursor-visible');
    };

    const onPointerOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle('custom-cursor-hover', Boolean(target?.closest('a, button, [role="button"], input, textarea, select, label')));
    };

    const onPointerLeave = () => cursor.classList.remove('custom-cursor-visible');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.documentElement.classList.remove('custom-cursor-enabled');
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" />
      <span className="custom-cursor-dot" />
    </div>
  );
}
