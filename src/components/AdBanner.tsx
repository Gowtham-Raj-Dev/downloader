'use client';

import { useEffect, useRef, useState } from 'react';
import { ADMAVEN_BANNERS, type AdSlotName } from '@/lib/admaven';

// One AdMaven banner slot. Loads its script only after the page has loaded, inside a box with a fixed
// height so nothing jumps when the ad arrives. No code set: nothing on the live site, a placeholder locally.
export default function AdBanner({ slot, className = '' }: { slot: AdSlotName; className?: string }) {
  const ad = ADMAVEN_BANNERS[slot];
  const boxRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    setPreview(host === 'localhost' || host === '127.0.0.1' || new URLSearchParams(window.location.search).get('ads') === 'preview');
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!ad.src || !box) return;
    const load = () => {
      if (box.childElementCount) return;
      const s = document.createElement('script');
      s.async = true;
      s.setAttribute('data-cfasync', 'false');
      s.src = ad.src;
      box.appendChild(s);
    };
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
    return () => window.removeEventListener('load', load);
  }, [ad.src]);

  if (!ad.src && !preview) return null;

  return (
    <aside aria-label="Advertisement" className={`w-full flex flex-col items-center ${className}`}>
      <span className="mb-1 text-[10px] uppercase tracking-widest text-neutral-400 dark:text-zinc-600">Advertisement</span>
      <div
        className="ad-slot w-full overflow-hidden flex items-center justify-center"
        style={{ maxWidth: ad.width, ['--ad-h' as string]: `${ad.height}px`, ['--ad-mh' as string]: `${ad.mobileHeight}px` }}
      >
        {ad.src ? (
          <div ref={boxRef} className="w-full h-full flex items-center justify-center" />
        ) : (
          <div className="w-full h-full grid place-items-center rounded-lg border-2 border-dashed border-instagram-pink/40 bg-instagram-pink/5 text-xs font-semibold text-instagram-pink/80">
            Ad space · {ad.label} · {ad.width}×{ad.height} (phone 320×{ad.mobileHeight})
          </div>
        )}
      </div>
    </aside>
  );
}
