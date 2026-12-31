import Image from "next/image";

interface PhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export function Photo({ src, alt, width, height, className = "" }: PhotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      // 사용자가 고른 사진(blob:)은 이미지 최적화 서버가 읽을 수 없다.
      unoptimized={src.startsWith("blob:")}
      className={`shrink-0 object-cover ${className}`}
    />
  );
}
