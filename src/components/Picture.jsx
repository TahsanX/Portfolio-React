// Renders a vite-imagetools `as=picture` import: one <source> per format,
// with the intrinsic size on <img> so the browser reserves space (no layout shift).
export default function Picture({ src, alt, sizes, className = "", loading = "lazy" }) {
  return (
    <picture>
      {Object.entries(src.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={src.img.src}
        width={src.img.w}
        height={src.img.h}
        alt={alt}
        loading={loading}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
