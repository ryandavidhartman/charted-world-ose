// A picture from the books, as scripts/extract_world.py prepared it: WebP in two sizes, its size, a blurred placeholder.
export interface Art { src: string; w: number; h: number; alt: string; srcset?: string; ph?: string; ink?: boolean }

export function Img({ a, sizes = '100vw', className, eager, alt }: {
  a: Art; sizes?: string; className?: string; eager?: boolean; alt?: string;
}) {
  return (
    <img src={a.src} srcSet={a.srcset} sizes={a.srcset ? sizes : undefined} width={a.w} height={a.h}
      alt={alt ?? a.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className}
      fetchPriority={eager ? 'high' : undefined}
      style={a.ph ? { backgroundImage: `url(${a.ph})` } : undefined} />
  );
}
