import { useEffect, useState } from "react";

type CutoutPrinterImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export default function CutoutPrinterImage({ src, alt, className }: CutoutPrinterImageProps) {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (!active) return;
      try {
        const canvas = document.createElement("canvas");
        const w = img.naturalWidth || img.width || 800;
        const h = img.naturalHeight || img.height || 600;
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const visited = new Uint8Array(w * h);
        const queue: number[] = [];

        const isLightBg = (idx: number) => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          // High lightness + low saturation (grey/white)
          return min > 205 && max - min < 30;
        };

        // Seed flood fill from image borders
        for (let x = 0; x < w; x++) {
          const iTop = x * 4;
          if (isLightBg(iTop)) {
            visited[x] = 1;
            queue.push(x, 0);
          }
          const iBot = ((h - 1) * w + x) * 4;
          if (isLightBg(iBot)) {
            visited[(h - 1) * w + x] = 1;
            queue.push(x, h - 1);
          }
        }

        for (let y = 0; y < h; y++) {
          const iLeft = (y * w) * 4;
          if (!visited[y * w] && isLightBg(iLeft)) {
            visited[y * w] = 1;
            queue.push(0, y);
          }
          const iRight = (y * w + (w - 1)) * 4;
          if (!visited[y * w + (w - 1)] && isLightBg(iRight)) {
            visited[y * w + (w - 1)] = 1;
            queue.push(w - 1, y);
          }
        }

        // BFS traversal
        let head = 0;
        const dx = [1, -1, 0, 0];
        const dy = [0, 0, 1, -1];

        while (head < queue.length) {
          const cx = queue[head++];
          const cy = queue[head++];
          const cIdx = (cy * w + cx) * 4;

          const r = data[cIdx];
          const g = data[cIdx + 1];
          const b = data[cIdx + 2];
          const avg = (r + g + b) / 3;

          if (avg > 240) {
            data[cIdx + 3] = 0;
          } else {
            data[cIdx + 3] = Math.max(0, Math.floor((240 - avg) * 7.5));
          }

          for (let i = 0; i < 4; i++) {
            const nx = cx + dx[i];
            const ny = cy + dy[i];

            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              const nPos = ny * w + nx;
              if (!visited[nPos]) {
                visited[nPos] = 1;
                const nIdx = nPos * 4;
                if (isLightBg(nIdx)) {
                  queue.push(nx, ny);
                }
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL("image/png");
        if (active) setProcessedSrc(dataUrl);
      } catch (err) {
        console.warn("Canvas cutout processing skipped:", err);
      }
    };

    return () => {
      active = false;
    };
  }, [src]);

  return (
    <div className="relative inline-block overflow-visible">
      {/* SVG Filter fallback definition */}
      <svg width="0" height="0" className="absolute pointer-events-none opacity-0 size-0" aria-hidden="true">
        <defs>
          <filter id="bzg-remove-white" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                -1.5 -1.5 -1.5 4.5 0"
            />
          </filter>
        </defs>
      </svg>

      <img
        src={processedSrc || src}
        alt={alt}
        className={className}
        style={!processedSrc ? { filter: "url(#bzg-remove-white)" } : undefined}
      />
    </div>
  );
}
