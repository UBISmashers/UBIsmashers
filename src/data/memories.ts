export interface Champion {
  id: string;
  tournament: string;
  category: string;
  winners: string[];
  image: string;
  alt: string;
}

export const champions: Champion[] = [
  {
    id: "elite-2026",
    tournament: "4th Year Inter-Tournament Clash 2026",
    category: "Elite Level Player Winners",
    winners: ["Saravanan", "Mani"],
    image: "/memories/champions/elite-winners-2026.jpg",
    alt: "Elite level winners Saravanan and Mani celebrating their championship",
  },
  {
    id: "intermediate-2026",
    tournament: "4th Year Inter-Tournament Clash 2026",
    category: "Intermediate Level Player Winners",
    winners: ["Arshath", "Nikas"],
    image: "/memories/champions/intermediate-winners-2026.jpg",
    alt: "Intermediate level winners Arshath and Nikas celebrating their championship",
  },
];

export const teamImages = Array.from({ length: 9 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    src: `/memories/team/team-${number}.jpg`,
    alt: `UBISmashers team photograph ${index + 1}`,
  };
});
