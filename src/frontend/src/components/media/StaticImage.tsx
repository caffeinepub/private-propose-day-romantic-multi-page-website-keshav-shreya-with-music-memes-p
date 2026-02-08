interface StaticImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export default function StaticImage({ src, alt, caption, className = '' }: StaticImageProps) {
  return (
    <figure className={`relative ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover rounded-lg" />
      {caption && (
        <figcaption className="mt-2 text-sm text-center text-muted-foreground italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
