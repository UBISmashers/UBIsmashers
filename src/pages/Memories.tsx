import { Images } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ChampionsSection from "@/components/memories/ChampionsSection";
import TeamGallery from "@/components/memories/TeamGallery";
import "@/pages/Memories.css";

export default function Memories() {
  return (
    <div className="min-h-screen p-4 md:p-8 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.webp')" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="inline-flex w-fit rounded-2xl border border-white/30 bg-white/10 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-sm" aria-label="UBISmashers home">
            <img src="/icon.jpeg" alt="UBISmashers team symbol" className="h-14 w-14 rounded-xl object-cover" />
          </Link>
          <Link to="/admin-login"><Button variant="outline">Admin Login</Button></Link>
        </div>
        <div className="memories-page">
        <header className="memories-hero">
          <div className="memories-hero-icon"><Images aria-hidden="true" /></div>
          <p className="memories-eyebrow">UBISMASHERS | THE CLUB STORY</p>
          <h1>Memories</h1>
          <p>Celebrating our champions, our team and the moments that bring us together.</p>
        </header>
        <ChampionsSection />
        <TeamGallery />
        </div>
      </div>
    </div>
  );
}
