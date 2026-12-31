import data from '../generated/assets.json';
export interface Variant { src: string; width: number; height: number }
export const assets = data as {
  logo: Variant[] | null;
  hero: Variant[] | null;
  services: Record<string, Variant[]>;
  state: Record<string, Variant[]>;
  gallery: { name: string; caption: string; variants: Variant[] }[];
  videos: { caption: string; src: string }[];
  /** Small square faces of the crew, for avatar stacks. */
  crew?: string[];
};

/** A gallery photo by its file name, ready for an <img>. */
export function photo(name: string, sizes = '(min-width: 1024px) 36rem, 100vw') {
  const found = assets.gallery.find((g) => g.name === name);
  if (!found) return undefined;
  const first = found.variants[0]!;
  return { src: first.src, srcset: found.variants.map((v) => `${v.src} ${v.width}w`).join(', '), sizes, width: first.width, height: first.height, alt: found.caption, loading: 'lazy' as const };
}
