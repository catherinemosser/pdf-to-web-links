import pdfCover from "@/assets/pdf-cover.jpg";

const HeroSection = () => {
  return (
    <section className="relative">
      <img
        src={pdfCover}
        alt="RoboTech Girls Day 2026 — La tech, c'est aussi ton terrain de jeu"
        className="w-full h-auto"
      />
      <div className="bg-primary py-6 text-center">
        <a
          href="https://dun-inscriptions.u-strasbg.fr/sGa7iPPN60QGJ"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-display font-bold text-lg md:text-xl px-8 py-4 rounded-lg transition-colors shadow-lg"
        >
          S'inscrire à l'événement →
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
