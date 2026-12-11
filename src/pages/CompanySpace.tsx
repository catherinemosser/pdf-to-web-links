import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FooterSection, Navbar } from "@/components/NavFooter";
import { companyEngagements, companyNetworks } from "@/lib/company-space";

const CompanySpace = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar companySpace />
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
              Espace entreprise
            </p>
            <h1 className="max-w-4xl font-display text-3xl font-extrabold leading-tight text-background md:text-5xl">
              Ouvrez vos portes à celles qui feront la tech
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-background/80 md:text-lg">
              Visites, témoignages, ateliers ou mécénat : découvrez comment votre entreprise peut faire découvrir ses métiers aux collégiennes et lycéennes du RoboTech Girls Day.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="engagements-title">
          <div className="container mx-auto px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 id="engagements-title" className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Quatre façons de s’engager
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Chaque action se calibre selon vos effectifs et vos équipes : une visite, un témoignage ou un atelier suffisent à compter.
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
              {companyEngagements.map((engagement) => (
                <article
                  key={engagement.name}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className={`h-2 ${engagement.color}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <engagement.icon className="mb-5 h-9 w-9 text-primary" aria-hidden="true" />
                    <p className="mb-2 font-display text-xs font-bold uppercase tracking-widest text-secondary">
                      {engagement.category}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {engagement.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {engagement.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted py-16 md:py-24" aria-labelledby="networks-title">
          <div className="container mx-auto px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 id="networks-title" className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Des réseaux pour agir
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Ces réseaux d’entreprises publient leurs programmes et leurs modalités de participation sur leur site officiel.
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
              {companyNetworks.map((network) => (
                <article
                  key={network.name}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className={`h-2 ${network.color}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <network.icon className="mb-5 h-9 w-9 text-primary" aria-hidden="true" />
                    <p className="mb-2 font-display text-xs font-bold uppercase tracking-widest text-secondary">
                      {network.category}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {network.name}
                    </h3>
                    <p className="mb-7 mt-4 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {network.description}
                    </p>
                    <a
                      href={network.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 font-display text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      {network.linkLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-4xl rounded-3xl bg-heroBlue px-8 py-12 text-center md:px-12">
              <h2 className="font-display text-2xl font-bold text-background md:text-3xl">
                Envie d’associer votre entreprise ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-background/80">
                Écrivez à Alsace Digitale, co-organisateur de l’événement, pour préciser vos disponibilités et le format qui vous convient.
              </p>
              <a
                href="/#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 font-display text-sm font-bold text-secondary-foreground transition-opacity hover:opacity-90"
              >
                Contacter Alsace Digitale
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

export default CompanySpace;
