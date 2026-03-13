import pdfCover from "@/assets/pdf-cover.jpg";

const HeroSection = () => {
  return (
    <section className="relative">
      <img
        src={pdfCover}
        alt="RoboTech Girls Day 2026 — La tech, c'est aussi ton terrain de jeu"
        className="w-full h-auto"
      />
    </section>
  );
};

export default HeroSection;
