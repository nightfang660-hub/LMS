import { useState } from "react";
import { BookOpen } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  className?: string;
};

/**
 * Image with graceful fallback. Some upstream image hosts can fail (CORS,
 * rate limits, network). When that happens we render a clean branded
 * placeholder instead of an empty skeleton.
 */
export function CourseImage({ src, alt, className }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`grid place-items-center bg-gradient-to-br from-primary/15 via-primary/5 to-muted ${className ?? ""}`}
        aria-label={alt}
      >
        <BookOpen className="h-8 w-8 text-primary/60" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
