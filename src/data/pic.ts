// Görselin küçük sürümlerini tarayıcıya bildirir; tarayıcı ekrandaki boyuta yeteni indirir.
import { existsSync } from 'node:fs';
export const pic = (src: string, w: number, sizes: string) => {
  const small = [360, 720, 1100]
    .map((s) => [`/k${src.replace('.webp', `-${s}.webp`)}`, s] as const)
    .filter(([p]) => existsSync(`public${p}`));
  if (!small.length) return { src };
  return { src, sizes, srcset: [...small, [src, w] as const].map(([p, s]) => `${p} ${s}w`).join(', ') };
};
