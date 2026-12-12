import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import { champions } from "@/data/memories";

function ChampionCard({ champion }: { champion: (typeof champions)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="memories-champion-card">
      <div className="memories-champion-meta">
        <span className="memories-category">{champion.category}</span>
        <Trophy aria-hidden="true" className="h-5 w-5 text-amber-500" />
      </div>
      <p className="memories-tournament">{champion.tournament}</p>
      <div className="memories-champion-photo">
        {!imageFailed ? (
          <img src={champion.image} alt={champion.alt} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <div className="memories-image-fallback" role="img" aria-label={`${champion.category} photo unavailable`}>
            <Trophy className="h-10 w-10" aria-hidden="true" />
            <span>Champions</span>
          </div>
        )}
        <span className="memories-year">2026</span>
      </div>
      <div className="memories-winners">
        <span className="memories-winner-label">Champions</span>
        <h3>{champion.winners.join(" & ")}</h3>
      </div>
    </article>
  );
}

export default function ChampionsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ start: true, end: champions.length <= 1 });

  const updatePosition = () => {
    const rail = railRef.current;
    if (!rail) return;
    setPosition({
      start: rail.scrollLeft <= 2,
      end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2,
    });
  };

  const scroll = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(".memories-champion-card");
    rail.scrollBy({ left: direction * (card?.offsetWidth ?? rail.clientWidth), behavior: "smooth" });
  };

  return (
    <section className="memories-section" aria-labelledby="champions-title">
      <div className="memories-section-heading">
        <div>
          <p className="memories-eyebrow">THE MOMENTS THAT DEFINE US</p>
          <h2 id="champions-title">Champions of UBISmashers</h2>
          <p>Celebrating excellence, dedication and unforgettable victories.</p>
        </div>
        <div className="memories-carousel-controls">
          <button type="button" aria-label="Previous champions" onClick={() => scroll(-1)} disabled={position.start}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next champions" onClick={() => scroll(1)} disabled={position.end}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="memories-champion-rail" ref={railRef} onScroll={updatePosition} tabIndex={0} aria-label="Championship winners">
        {champions.map((champion) => <ChampionCard key={champion.id} champion={champion} />)}
      </div>
    </section>
  );
}
