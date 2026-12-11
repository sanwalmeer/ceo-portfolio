// Shows a photo if `src` is set, otherwise an elegant placeholder frame
// with a caption telling you which image belongs there.
// The parent decides the size — pass an aspect ratio in className,
// e.g. className="aspect-[4/5]" or className="h-full w-full".
import Image from "next/image";

export default function Photo({
  src,
  alt = "",
  caption = "Image placeholder",
  tone = "light", // "light" for ivory sections, "dark" for navy sections
  className = "",
  imgClassName = "",
  sizes = "100vw",
  priority = false,
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt || caption}
          className={`absolute inset-0 flex items-end p-5 md:p-6 ${
            tone === "dark" ? "placeholder-dark" : "placeholder-light"
          } ${imgClassName}`}
        >
          <span className="label opacity-80">{caption}</span>
        </div>
      )}
    </div>
  );
}
