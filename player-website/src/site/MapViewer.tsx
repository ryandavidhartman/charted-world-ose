// A full-screen viewer for maps and plans: drag to pan, wheel or pinch to zoom, double-click to zoom in.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Art } from './Img';

const MAX = 8;

export function MapViewer() {
  const [open, setOpen] = useState<{ a: Art; caption?: string } | null>(null);
  const [view, setView] = useState({ z: 1, x: 0, y: 0 });
  const [fit, setFit] = useState({ w: 0, h: 0 });
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const back = useRef<Element | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  useEffect(() => {
    const on = (e: Event) => {
      back.current = document.activeElement;
      setOpen((e as CustomEvent).detail);
    };
    window.addEventListener('cw-view', on);
    return () => window.removeEventListener('cw-view', on);
  }, []);

  // fit the picture to the screen, centered
  const reset = useCallback(() => {
    const el = box.current;
    if (!el || !open) return;
    const s = Math.min(el.clientWidth / open.a.w, el.clientHeight / open.a.h);
    const w = open.a.w * s, h = open.a.h * s;
    setFit({ w, h });
    setView({ z: 1, x: (el.clientWidth - w) / 2, y: (el.clientHeight - h) / 2 });
  }, [open]);

  const close = () => {
    setOpen(null);
    (back.current as HTMLElement | null)?.focus?.();
  };

  /** Zoom by `k` keeping the point (px, py) of the screen where it is (default: the middle). */
  const zoomAt = (k: number, px?: number, py?: number) => {
    const el = box.current;
    if (!el) return;
    const cx = px ?? el.clientWidth / 2, cy = py ?? el.clientHeight / 2;
    setView((v) => {
      const z = Math.min(MAX, Math.max(1, v.z * k));
      const r = z / v.z;
      return { z, x: cx - (cx - v.x) * r, y: cy - (cy - v.y) * r };
    });
  };

  useEffect(() => {
    if (!open) return;
    reset();
    closeBtn.current?.focus();
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === '+' || e.key === '=') zoomAt(1.4);
      if (e.key === '-') zoomAt(1 / 1.4);
    };
    window.addEventListener('keydown', key);
    window.addEventListener('resize', reset);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', key);
      window.removeEventListener('resize', reset);
    };
  }, [open]);   // eslint-disable-line react-hooks/exhaustive-deps

  const local = (e: { clientX: number; clientY: number }) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const ps = pointers.current;
    const prev = ps.get(e.pointerId);
    if (!prev) return;
    const now = local(e);
    if (ps.size === 1) {
      setView((v) => ({ ...v, x: v.x + now.x - prev.x, y: v.y + now.y - prev.y }));
    } else if (ps.size === 2) {
      const other = [...ps.entries()].find(([id]) => id !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(now.x - other.x, now.y - other.y);
      const mx = (now.x + other.x) / 2, my = (now.y + other.y) / 2;
      if (d0 > 0) zoomAt(d1 / d0, mx, my);
      setView((v) => ({ ...v, x: v.x + (now.x - prev.x) / 2, y: v.y + (now.y - prev.y) / 2 }));
    }
    ps.set(e.pointerId, now);
  };
  const onPointerUp = (e: React.PointerEvent) => { pointers.current.delete(e.pointerId); };
  const onWheel = (e: React.WheelEvent) => {
    const p = local(e);
    zoomAt(Math.exp(-e.deltaY * 0.0015), p.x, p.y);
  };
  const onDouble = (e: React.MouseEvent) => {
    const p = local(e);
    if (view.z >= MAX / 2) reset(); else zoomAt(2, p.x, p.y);
  };

  if (!open) return null;
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={open.caption ?? open.a.alt}>
      <div className="viewer-stage" ref={box} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onWheel={onWheel} onDoubleClick={onDouble}>
        <img src={open.a.src} alt={open.a.alt} draggable={false}
          style={{ width: fit.w, height: fit.h, transform: `translate(${view.x}px, ${view.y}px) scale(${view.z})` }} />
      </div>
      <div className="viewer-bar">
        <span className="viewer-caption">{open.caption ?? open.a.alt}</span>
        <span className="viewer-tools">
          <button onClick={() => zoomAt(1 / 1.4)} aria-label="Zoom out">−</button>
          <button onClick={() => zoomAt(1.4)} aria-label="Zoom in">+</button>
          <button onClick={reset}>Fit</button>
          <button ref={closeBtn} onClick={close} aria-label="Close">✕</button>
        </span>
      </div>
    </div>
  );
}
