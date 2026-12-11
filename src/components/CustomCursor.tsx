import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

type CursorMode = 'default' | 'pointer' | 'media';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      if (target.closest('[data-cursor="media"]')) {
        setMode('media');
      } else if (
        target.closest('a, button, input, textarea, select, [role="button"], [role="tab"], [role="radio"]')
      ) {
        setMode('pointer');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringSize = mode === 'media' ? 54 : mode === 'pointer' ? 40 : 28;
  const ringScale = pressed ? 0.84 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease' }}
    >
      {/* Outer Spring Halo Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: ringScale,
          borderColor:
            mode === 'media'
              ? 'rgba(37, 99, 235, 0.95)'
              : mode === 'pointer'
              ? 'rgba(37, 99, 235, 0.85)'
              : 'rgba(37, 99, 235, 0.45)',
          backgroundColor:
            mode === 'media'
              ? 'rgba(37, 99, 235, 0.14)'
              : mode === 'pointer'
              ? 'rgba(37, 99, 235, 0.08)'
              : 'rgba(37, 99, 235, 0)',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-[1.5px]"
      >
        {mode === 'media' && (
          <span className="font-mono text-[9px] font-semibold tracking-wider text-blue-700 uppercase">
            View
          </span>
        )}
      </motion.div>

      {/* Crisp Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 1.5 : mode === 'media' ? 0 : mode === 'pointer' ? 0.65 : 1,
          backgroundColor: mode === 'pointer' ? '#1d4ed8' : '#2563eb',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full shadow-xs"
      />
    </div>
  );
}
