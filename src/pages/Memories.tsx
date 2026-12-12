import { Images } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import ChampionsSection from "@/components/memories/ChampionsSection";
import TeamGallery from "@/components/memories/TeamGallery";
import "@/pages/Memories.css";

export default function Memories() {
  return (
    <MainLayout>
      <div className="memories-page">
        <header className="memories-hero">
          <div className="memories-hero-icon"><Images aria-hidden="true" /></div>
          <p className="memories-eyebrow">UBISMASHERS · THE CLUB STORY</p>
          <h1>Memories</h1>
          <p>Celebrating our champions, our team and the moments that bring us together.</p>
        </header>
        <ChampionsSection />
        <TeamGallery />
      </div>
    </MainLayout>
  );
}
