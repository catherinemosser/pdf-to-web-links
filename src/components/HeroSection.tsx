import heroPoster from "@/assets/affiche-23-mars-2027.jpg.asset.json";
import logoAsset from "@/assets/logo-robotech-girls.png.asset.json";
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
    <section className="bg-heroBlue">
      <div className="bg-white pt-16">
        <div className="container mx-auto px-6 py-5 flex justify-center">
          <img
            src={logoAsset.url}
            alt="RoboTech Girls"
            className="h-12 md:h-16 w-auto"
          />
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 md:py-16 grid md:grid-cols-2 gap-8 md:gap-12 md:items-stretch">
        <img
          src={heroPoster.url}
          alt="RoboTech Girls Day — Strasbourg, la tech c'est aussi ton terrain de jeu"
          className="w-full h-auto max-h-full object-contain rounded-xl shadow-2xl"
        />

        <div className="flex h-full flex-col justify-center rounded-2xl bg-heroCyan p-8 md:p-10 shadow-2xl">
          <span className="mb-4 inline-block w-fit rounded-full bg-white px-4 py-1 font-display text-xs md:text-sm font-extrabold uppercase tracking-widest text-heroBlue">
            Édition 2027
          </span>
          <p className="font-display text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-heroBlue/80 mb-3">
            Ateliers · Découvertes · Rencontres
          </p>
          <p className="font-display text-lg md:text-2xl font-extrabold text-heroBlue mb-4">
            Strasbourg — 23 mars 2027
          </p>
          <h1 className="font-display text-2xl md:text-4xl font-extrabold leading-tight text-heroBlue mb-5">
            Une journée immersive pour oser la tech
          </h1>
          <p className="text-heroBlue/85 text-base md:text-lg leading-relaxed mb-8">
            Le temps d'une journée, collégiennes et lycéennes découvrent les métiers du
            numérique : programmation, robotique, réalité virtuelle, intelligence
            artificielle, et le procès du robot, une représentation théâtrale pour
            débattre de la place des femmes dans la tech.
          </p>

          <ul className="flex flex-wrap gap-3 mb-9">
            {highlights.map((item) => (
              <li
                key={item}
                className="border border-heroBlue/30 text-heroBlue text-sm font-medium px-4 py-1.5 rounded-full"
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
              className="bg-white text-heroBlue font-display font-bold text-sm px-7 py-3.5 rounded-lg hover:bg-white/90 transition-colors"
            >
              S'inscrire
            </a>
            <a
              href="#objectifs"
              className="text-heroBlue font-semibold text-sm hover:underline underline-offset-4"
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
