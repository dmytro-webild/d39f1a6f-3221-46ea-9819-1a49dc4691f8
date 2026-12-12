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
    if (!src) return;

    setProcessedSrc(null);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      try {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        if (!width || !height) return;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;
        const totalPixels = width * height;

        const visited = new Uint8Array(totalPixels);
        const queue = new Int32Array(totalPixels);
        let qHead = 0;
        let qTail = 0;

        const isBackgroundWhite = (idx: number, minThreshold = 215) => {
          const r = data[idx * 4];
          const g = data[idx * 4 + 1];
          const b = data[idx * 4 + 2];
          const a = data[idx * 4 + 3];
          return a > 10 && r >= minThreshold && g >= minThreshold && b >= minThreshold;
        };

        // Seed queue with perimeter pixels
        for (let x = 0; x < width; x++) {
          const topIdx = x;
          const botIdx = (height - 1) * width + x;
          if (isBackgroundWhite(topIdx)) {
            visited[topIdx] = 1;
            queue[qTail++] = topIdx;
          }
          if (isBackgroundWhite(botIdx) && !visited[botIdx]) {
            visited[botIdx] = 1;
            queue[qTail++] = botIdx;
          }
        }

        for (let y = 0; y < height; y++) {
          const leftIdx = y * width;
          const rightIdx = y * width + (width - 1);
          if (isBackgroundWhite(leftIdx) && !visited[leftIdx]) {
            visited[leftIdx] = 1;
            queue[qTail++] = leftIdx;
          }
          if (isBackgroundWhite(rightIdx) && !visited[rightIdx]) {
            visited[rightIdx] = 1;
            queue[qTail++] = rightIdx;
          }
        }

        // Flood-fill connected white background pixels
        while (qHead < qTail) {
          const curr = queue[qHead++];
          const x = curr % width;
          const y = (curr / width) | 0;

          const r = data[curr * 4];
          const g = data[curr * 4 + 1];
          const b = data[curr * 4 + 2];
          const minVal = Math.min(r, g, b);

          if (minVal >= 238) {
            data[curr * 4 + 3] = 0;
          } else {
            const factor = Math.max(0, (238 - minVal) / 25);
            data[curr * 4 + 3] = Math.round(data[curr * 4 + 3] * factor);
          }

          const neighbors = [
            x > 0 ? curr - 1 : -1,
            x < width - 1 ? curr + 1 : -1,
            y > 0 ? curr - width : -1,
            y < height - 1 ? curr + width : -1,
          ];

          for (let i = 0; i < 4; i++) {
            const nIdx = neighbors[i];
            if (nIdx !== -1 && !visited[nIdx]) {
              if (isBackgroundWhite(nIdx, 205)) {
                visited[nIdx] = 1;
                queue[qTail++] = nIdx;
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const cutoutDataUrl = canvas.toDataURL("image/png");
        if (active) {
          setProcessedSrc(cutoutDataUrl);
        }
      } catch (e) {
        console.warn("Cutout keying failed, using fallback:", e);
        if (active) {
          setProcessedSrc(src);
        }
      }
    };

    img.onerror = () => {
      if (active) {
        setProcessedSrc(src);
      }
    };

    return () => {
      active = false;
    };
  }, [src]);

  return (
    <img
      src={processedSrc || src}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
    />
  );
}
