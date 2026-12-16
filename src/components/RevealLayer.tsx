import {useEffect, useLayoutEffect, useRef, useState} from 'react';

export const SPOTLIGHT_R = 260;

interface RevealLayerProps {
  image: string;
  cursorX: number;
  cursorY: number;
}

export function RevealLayer({image, cursorX, cursorY}: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState<{width: number; height: number}>(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const syncSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setViewport((prev) =>
        prev.width === width && prev.height === height ? prev : {width, height},
      );
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    window.addEventListener('orientationchange', syncSize);
    window.visualViewport?.addEventListener('resize', syncSize);

    return () => {
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('orientationchange', syncSize);
      window.visualViewport?.removeEventListener('resize', syncSize);
    };
  }, []);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const revealEl = revealRef.current;
    if (!canvas || !revealEl) return;

    const scale = viewport.width < 768 ? 0.5 : 0.75;
    const targetWidth = Math.max(1, Math.round(viewport.width * scale));
    const targetHeight = Math.max(1, Math.round(viewport.height * scale));

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const responsiveRadius =
      viewport.width < 640
        ? Math.max(140, Math.round(viewport.width * 0.38))
        : SPOTLIGHT_R;

    const sx = cursorX * scale;
    const sy = cursorY * scale;
    const sr = responsiveRadius * scale;

    const gradient = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.4, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.75)');
    gradient.addColorStop(0.75, 'rgba(255, 255, 255, 0.4)');
    gradient.addColorStop(0.88, 'rgba(255, 255, 255, 0.12)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    const maskDataUrl = canvas.toDataURL();
    const maskValue = `url("${maskDataUrl}")`;

    revealEl.style.maskImage = maskValue;
    revealEl.style.webkitMaskImage = maskValue;
    revealEl.style.maskSize = '100% 100%';
    revealEl.style.webkitMaskSize = '100% 100%';
    revealEl.style.maskRepeat = 'no-repeat';
    revealEl.style.webkitMaskRepeat = 'no-repeat';
  }, [cursorX, cursorY, viewport.width, viewport.height]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{display: 'none'}}
        aria-hidden="true"
      />
      <div
        ref={revealRef}
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={{
          backgroundImage: `url("${image}")`,
          maskImage: 'radial-gradient(circle 0px at -999px -999px, white 0%, transparent 0%)',
          WebkitMaskImage: 'radial-gradient(circle 0px at -999px -999px, white 0%, transparent 0%)',
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
        }}
        aria-hidden="true"
      />
    </>
  );
}
