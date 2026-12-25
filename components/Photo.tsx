import Image from "next/image";

type Props = { src: string; alt: string; sizes: string; className?: string; position?: string; zoom?: boolean; radius?: string; reveal?: boolean };

/** Rounded photo container. The parent sets the aspect ratio through className. */
export function Photo({ src, alt, sizes, className = "", position = "50% 50%", zoom = false, radius = "rounded-3xl", reveal = false }: Props) {
  return (
    <div data-image-reveal={reveal || undefined} className={`relative overflow-hidden bg-sky ${radius} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={85}
        style={{ objectPosition: position }}
        className={`object-cover ${zoom ? "transition-transform duration-700 ease-settle group-hover:scale-[1.03]" : ""}`}
      />
    </div>
  );
}
