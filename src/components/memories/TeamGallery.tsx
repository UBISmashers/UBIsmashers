import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { teamImages } from "@/data/memories";

function TeamImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className={`memories-team-fallback ${className ?? ""}`} role="img" aria-label={`${alt}, image unavailable`}>
      <ImageOff aria-hidden="true" />
    </span>
  ) : <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

export default function TeamGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((current) => current === null ? null : (current + 1) % teamImages.length);
      if (event.key === "ArrowLeft") setSelected((current) => current === null ? null : (current - 1 + teamImages.length) % teamImages.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section className="memories-section" aria-labelledby="team-title">
      <div className="memories-section-heading memories-team-heading">
        <div>
          <p className="memories-eyebrow">ONE CLUB, MANY MEMORIES</p>
          <h2 id="team-title">Our Team</h2>
          <p>More than a team. A community built around badminton.</p>
        </div>
      </div>
      <div className="memories-gallery">
        {teamImages.map((image, index) => (
          <button
            type="button"
            className={`memories-gallery-item memories-gallery-item-${index % 6}`}
            key={image.src}
            onClick={() => setSelected(index)}
            aria-label={`Open ${image.alt}`}
          >
            <TeamImage src={image.src} alt={image.alt} />
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="memories-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div className="memories-lightbox-panel" role="dialog" aria-modal="true" aria-label="Team photo viewer">
            <button ref={closeRef} className="memories-lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close image viewer"><X /></button>
            <button className="memories-lightbox-nav memories-lightbox-prev" type="button" onClick={() => setSelected((selected - 1 + teamImages.length) % teamImages.length)} aria-label="Previous team photo"><ChevronLeft /></button>
            <TeamImage src={teamImages[selected].src} alt={teamImages[selected].alt} />
            <button className="memories-lightbox-nav memories-lightbox-next" type="button" onClick={() => setSelected((selected + 1) % teamImages.length)} aria-label="Next team photo"><ChevronRight /></button>
            <p aria-live="polite">{teamImages[selected].alt} · {selected + 1} of {teamImages.length}</p>
          </div>
        </div>
      )}
    </section>
  );
}
