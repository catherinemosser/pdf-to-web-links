import heroPoster from "@/assets/affiche-23-mars-2027.jpg.asset.json";
import pdfCover from "@/assets/pdf-cover.jpg";

const REGISTER_URL = "https://dun-inscriptions.u-strasbg.fr/sGa7iPPN60QGJ";

const highlights = ["Ateliers gratuits", "Collèges & lycées", "Strasbourg"];

const HeroSection = ({ variant = "poster" }: { variant?: "poster" | "cover" }) => {
  if (variant === "cover") {
    return (
      <section className="relative">
        <img
          src={pdfCover}
          alt="RoboTech Girls Day 2026 — La tech, c'est aussi ton terrain de jeu"
          className="w-full h-auto"
        />
      </section>
    );
  }

  return (
    <section className="bg-heroBlue pt-16">
      <div className="container mx-auto px-6 py-10 md:py-16 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <img
          src={heroPoster.url}
          alt="RoboTech Girls Day — Strasbourg, la tech c'est aussi ton terrain de jeu"
          className="w-full max-w-lg mx-auto h-auto rounded-xl shadow-2xl"
        />

        <div className="max-w-xl rounded-2xl bg-gradient-to-br from-[#7b2ff7] to-[#e84393] p-8 md:p-10 shadow-2xl">
          <span className="inline-block mb-4 rounded-full bg-white px-4 py-1 font-display text-xs md:text-sm font-extrabold uppercase tracking-widest text-[#7b2ff7]">
            Édition 2027
          </span>
          <p className="font-display text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-white/90 mb-3">
            Ateliers · Découvertes · Rencontres
          </p>
          <p className="font-display text-lg md:text-2xl font-extrabold text-heroBlue-foreground mb-4">
            Strasbourg — 23 mars 2027
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold leading-tight text-heroBlue-foreground mb-5">
            Une journée pour oser la tech
          </h1>
          <p className="text-heroBlue-foreground/85 text-base md:text-lg leading-relaxed mb-8">
            Le temps d'une journée, collégiennes et lycéennes découvrent les métiers du
            numérique : programmation, robotique, réalité virtuelle, intelligence
            artificielle, et le procès du robot, une représentation théâtrale pour
            débattre de la place des femmes dans la tech.
          </p>

          <ul className="flex flex-wrap gap-3 mb-9">
            {highlights.map((item) => (
              <li
                key={item}
                className="border border-heroBlue-foreground/30 text-heroBlue-foreground text-sm font-medium px-4 py-1.5 rounded-full"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-heroBlue-foreground text-heroBlue font-display font-bold text-sm px-7 py-3.5 rounded-lg hover:bg-heroBlue-foreground/90 transition-colors"
            >
              S'inscrire
            </a>
            <a
              href="#objectifs"
              className="text-white font-semibold text-sm hover:underline underline-offset-4"
            >
              Découvrir le programme
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
