import type { ImgHTMLAttributes } from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  preload?: boolean;
  unoptimized?: boolean;
};

export default function Image({ preload, unoptimized, ...props }: ImageProps) {
  void preload;
  void unoptimized;
  // Public assets are already optimized for their intended display sizes.
  return <img {...props} />;
}
