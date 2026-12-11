import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  HeartHandshake,
  Trophy,
  UsersRound,
} from "lucide-react";
import { FooterSection, Navbar } from "@/components/NavFooter";

const initiatives = [
  {
    name: "Elles bougent",
    category: "Rencontres & marrainage",
    description:
      "L’association fait découvrir aux collégiennes et lycéennes les métiers scientifiques et techniques grâce à des femmes ingénieures et techniciennes. Les enseignants peuvent s’appuyer sur ses actions et ses ressources pour organiser des rencontres inspirantes.",
    url: "https://www.ellesbougent.com/",
    linkLabel: "Découvrir Elles bougent",
    icon: UsersRound,
    color: "bg-secondary",
  },
  {
    name: "Capital Filles",
    category: "Mentorat & orientation",
    description:
      "Ce programme accompagne les jeunes femmes dans leur orientation et la construction de leur projet professionnel. Le mentorat et les actions collectives les aident à élargir leurs perspectives et à oser envisager des filières où les femmes sont moins présentes.",
    url: "https://www.capitalfilles.fr/",
    linkLabel: "Découvrir Capital Filles",
    icon: HeartHandshake,
    color: "bg-primary",
  },
  {
    name: "Science Factor",
    category: "Concours scientifique",
    description:
      "Un concours qui invite des équipes de filles à imaginer un projet scientifique ou technologique répondant à un enjeu de société. Une occasion de développer leur créativité, leur esprit d’équipe et leur confiance autour d’un projet concret.",
    url: "https://www.sciencefactor.fr/",
    linkLabel: "Découvrir Science Factor",
    icon: Trophy,
    color: "bg-accent",
  },
  {
    name: "Girls Can Code!",
    category: "Stages de programmation",
    description:
      "Des stages gratuits de programmation organisés pendant les vacances pour permettre aux collégiennes et lycéennes de découvrir l’informatique. Elles apprennent en créant leurs propres projets dans un cadre bienveillant et collectif.",
    url: "https://girlscancode.fr/",
    linkLabel: "Découvrir Girls Can Code!",
    icon: Code2,
    color: "bg-heroCyan",
  },
];

const TeacherSpace = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar teacherSpace />
      <main>
        <section className="bg-heroBlue pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="container mx-auto px-6">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80 transition-colors hover:text-heroCyan"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Retour à l’édition 2027
            </Link>
            <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-heroCyan">
              Espace enseignant
            </p>
            <h1 className="max-w-4xl font-display text-3xl font-extrabold leading-tight text-background md:text-5xl">
              Des initiatives pour inspirer vos élèves
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-background/80 md:text-lg">
              Rencontres, mentorat, concours et stages : découvrez des programmes qui encouragent les filles à explorer les sciences, les technologies et le numérique tout au long de l’année.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="initiatives-title">
          <div className="container mx-auto px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 id="initiatives-title" className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Quatre pistes à explorer
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Chaque carte vous conduit directement vers le site officiel de l’initiative pour découvrir ses actions et ses modalités de participation.
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
              {initiatives.map((initiative) => (
                <article
                  key={initiative.name}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className={`h-2 ${initiative.color}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <initiative.icon className="mb-5 h-9 w-9 text-primary" aria-hidden="true" />
                    <p className="mb-2 font-display text-xs font-bold uppercase tracking-widest text-secondary">
                      {initiative.category}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {initiative.name}
                    </h3>
                    <p className="mb-7 mt-4 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {initiative.description}
                    </p>
                    <a
                      href={initiative.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 font-display text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      {initiative.linkLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default TeacherSpace;
