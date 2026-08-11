import {
  forwardRef,
  type ImgHTMLAttributes,
  type CSSProperties,
} from "react";

type StaticImport = { src: string } | string;

export type ImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "width" | "height" | "alt"
> & {
  src: StaticImport;
  alt: string;
  width?: number | `${number}`;
  height?: number | `${number}`;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  unoptimized?: boolean;
};

function resolveSrc(src: StaticImport): string {
  if (typeof src === "string") return src;
  return src.src;
}

/**
 * Drop-in replacement for next/image — preserves fill/className usage.
 */
const Image = forwardRef<HTMLImageElement, ImageProps>(function Image(
  {
    src,
    alt,
    fill,
    width,
    height,
    priority,
    className,
    style,
    loading,
    sizes: _sizes,
    quality: _quality,
    placeholder: _placeholder,
    blurDataURL: _blur,
    unoptimized: _unoptimized,
    ...rest
  },
  ref
) {
  const resolved = resolveSrc(src);

  const fillStyle: CSSProperties | undefined = fill
    ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        inset: 0,
        objectFit: "cover",
        ...style,
      }
    : style;

  return (
    <img
      ref={ref}
      src={resolved}
      alt={alt}
      className={className}
      style={fillStyle}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding="async"
      {...rest}
    />
  );
});

export default Image;
