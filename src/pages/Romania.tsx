import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  FlaskConical,
  Globe2,
  MapPin,
  UsersRound,
} from "lucide-react";
import posterAsset from "@/assets/robotech-girls-transylvania.webp.asset.json";
import { FooterSection, Navbar } from "@/components/NavFooter";

const ARTICLE_URL =
  "https://stiriletransilvaniei.eu/2026/03/20/robotech-girls-in-transylvania-124-de-eleve-din-salaj-si-cluj-exploreaza-robotica-si-ai-la-cluj-napoca/";

const keyFigures = [
  {
    icon: UsersRound,
    value: "124 élèves",
    label: "Collégiennes et lycéennes des départements de Sălaj et de Cluj",
    color: "bg-secondary",
  },
  {
    icon: CalendarDays,
    value: "24 mars – 2 avril 2026",
    label: "Ateliers pratiques pendant la « Semaine verte » du calendrier scolaire",
    color: "bg-primary",
  },
  {
    icon: MapPin,
    value: "Cluj-Napoca",
    label: "Au CREIC, Centre régional d’excellence pour les industries créatives, Cluj Innovation Park",
    color: "bg-accent",
  },
  {
    icon: FlaskConical,
    value: "8 laboratoires",
    label: "Visités le 24 avril 2026 lors de la « Journée Robotech Girls » à l’Université technique de Cluj-Napoca",
    color: "bg-heroCyan",
  },
];

const context = [
  "42,5 % des diplômés de l’enseignement supérieur en STEM en Roumanie sont des femmes : le premier rang de l’Union européenne (Eurostat).",
  "26,2 % des spécialistes du numérique en Roumanie sont des femmes, soit le 3ᵉ rang de l’Union européenne.",
  "À l’échelle européenne, moins de 20 % des salariés du secteur technologique sont des femmes.",
  "Selon une étude de McKinsey Digital, porter cette part à environ 45 % pourrait générer jusqu’à 600 milliards d’euros de PIB européen supplémentaire.",
];

const Romania = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar romania />
      <main>
        <section className="bg-heroBlue pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="container mx-auto grid items-center gap-10 px-6 md:grid-cols-[3fr_2fr]">
            <div>
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80 transition-colors hover:text-heroCyan"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Retour à l’édition 2027
            </Link>
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-heroCyan">
              En Roumanie
            </p>
            <h1 className="max-w-4xl font-display text-3xl font-extrabold leading-tight text-background md:text-5xl">
              Robotech Girls in Transylvania
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-background/80 md:text-lg">
              Le modèle du Robotech Girls Day a traversé l’Europe : au printemps 2026, 124 élèves de Transylvanie ont exploré la robotique, l’intelligence artificielle et la cybersécurité à Cluj-Napoca, dans le cadre du premier programme de ce type dédié aux jeunes filles dans la région Nord-Ouest de la Roumanie.
            </p>
            </div>
            <img
              src={posterAsset.url}
              alt="Affiche Robotech Girls in Transylvania — You belong in tech"
              className="mx-auto w-full max-w-md rounded-xl shadow-2xl"
            />
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="chiffres-title">
          <div className="container mx-auto px-6">
            <h2 id="chiffres-title" className="mb-10 text-center font-display text-2xl font-bold text-foreground md:text-3xl">
              Le programme en bref
            </h2>
            <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {keyFigures.map((item) => (
                <article
                  key={item.value}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                >
                  <div className={`h-2 ${item.color}`} aria-hidden="true" />
                  <div className="p-6">
                    <item.icon className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-foreground">{item.value}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.label}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted py-16 md:py-24" aria-labelledby="modele-title">
          <div className="container mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
            <div>
              <Globe2 className="mb-5 h-9 w-9 text-primary" aria-hidden="true" />
              <h2 id="modele-title" className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Un modèle venu de France
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                L’initiative est née de la coopération européenne au sein du projet DEBUTING (Developing Business Through Inclusiveness and Gender Awareness), mené par l’Agence de développement régional (ADR) Nord-Ouest avec un consortium de 11 pays, dans le cadre du programme Interreg Europe.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Le modèle a été repris directement auprès de l’agence de développement de la région Grand Est, après la participation des représentants de l’ADR Nord-Ouest au Robotech Girls Day organisé à Haguenau.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Des ateliers, puis une journée à l’université
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Venues de Zalău, Cluj-Napoca, Dej, Huedin, Baciu et Jucu de Sus, d’établissements généraux, pédagogiques et techniques, en ville comme en milieu rural, les élèves ont suivi des sessions de robotique, de création numérique, d’automatisation, de cybersécurité et de mentorat de carrière.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Le 24 avril 2026, l’ADR Nord-Ouest et l’Université technique de Cluj-Napoca (UTCN) ont organisé la « Journée Robotech Girls » : visite de huit laboratoires de la Faculté d’ingénierie industrielle, de robotique et de management de la production, et rencontres avec des étudiantes de l’UTCN, des représentantes de « Women in Tech Cluj » et des organismes de formation extrascolaire en informatique.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="contexte-title">
          <div className="container mx-auto max-w-4xl px-6">
            <h2 id="contexte-title" className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Pourquoi ce programme compte
            </h2>
            <ul className="mt-8 space-y-4">
              {context.map((item) => (
                <li key={item} className="flex gap-4 rounded-xl border border-border bg-card p-5 leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl bg-heroCyan p-8 text-center">
              <p className="font-display text-lg font-bold text-heroBlue md:text-xl">
                Un message simple pour ces 124 élèves : le laboratoire de robotique est aussi leur place.
              </p>
              <a
                href={ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-heroBlue px-5 py-3 font-display text-sm font-bold text-background transition-opacity hover:opacity-90"
              >
                Lire l’article de Știrile Transilvaniei (en roumain)
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Romania;
