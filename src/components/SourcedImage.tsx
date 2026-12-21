import { imageOf } from "@/lib/data";
import { ResilientImage } from "@/components/ResilientImage";

/**
 * The only way images render on this site: photo + visible credit.
 * Attribution follows the individual source, including Commons and KOGL photos.
 */
export function SourcedImage({
  slug,
  alt,
  ratio = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  unoptimized = false,
  className = "",
  fallbackTitle,
  fallbackNote,
  captionLink = true,
  objectPosition,
  photoNote,
}: {
  slug: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  /** Bypass the Next image proxy for a source that is unstable behind the optimizer. */
  unoptimized?: boolean;
  className?: string;
  /** Rendered in the quiet typographic block when no licensed photo exists yet */
  fallbackTitle?: string;
  fallbackNote?: string;
  /** Render the source credit as a link. Must be false inside an <a> parent. */
  captionLink?: boolean;
  /** Per-record crop focus, e.g. "50% 35%". */
  objectPosition?: string;
  photoNote?: string;
}) {
  const img = imageOf(slug);

  if (!img) {
    return (
      <figure
        className={`image-fallback-card ${ratio} ${className}`}
      >
        <span className="image-fallback-grid" aria-hidden="true" />
        <span className="image-fallback-label">FIELD NOTE · VERIFIED WITHOUT STOCK</span>
        <span className="relative font-display text-lg font-bold text-ink">
          {fallbackTitle ?? alt}
        </span>
        {fallbackNote ? (
          <span className="relative max-w-xs text-xs text-ink-soft">{fallbackNote}</span>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div className={`relative ${ratio} overflow-hidden rounded-[4px] bg-band`}>
        <ResilientImage
          key={img.url}
          src={img.url}
          alt={img.alt ?? alt}
          sizes={sizes}
          priority={priority}
          unoptimized={unoptimized}
          fallbackLabel={fallbackTitle ?? alt}
          objectPosition={objectPosition ?? img.objectPosition}
        />
      </div>
      <figcaption className="mt-1.5 text-[11px] leading-tight text-ink-faint">
        {captionLink ? (
          <a
            href={img.page}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo"
            title={img.title}
          >
            {img.artist} · {img.provider ?? "Wikimedia Commons"}
          </a>
        ) : (
          <span>
            {img.artist} · {img.provider ?? "Wikimedia Commons"}
          </span>
        )}
        {" · "}
        {captionLink && img.licenseUrl ? (
          <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-indigo">{img.license}</a>
        ) : img.license}
        {(photoNote ?? img.photoNote) ? <span className="mt-1 block">{photoNote ?? img.photoNote}</span> : null}
      </figcaption>
    </figure>
  );
}
