import { Scale, Theater } from "lucide-react";

const ProcesSection = () => {
  return (
    <section id="proces" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-6 py-2 mb-8">
            <Scale className="w-4 h-4 text-secondary" />
            <span className="font-display text-xs tracking-wider text-secondary uppercase">15h15 – 16h45</span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Le</span>{" "}
            <span className="text-secondary text-glow-magenta">PROCÈS</span>{" "}
            <span className="text-foreground">du Robot</span>
          </h2>

          <p className="text-muted-foreground text-sm mb-4">
            Spectacle organisé par le Centre Inria de l'Université de Lorraine et le Loria, animé par la compagnie Crache Texte
          </p>

          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-left mt-10">
            <div className="flex items-center gap-3 mb-6">
              <Theater className="w-6 h-6 text-accent" />
              <h3 className="font-display text-lg font-semibold text-accent">Le scénario</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Dans un futur proche… L'agence La Cigogne est une entreprise de livraison qui dispose d'une flotte de 60 drones livreurs.
              Un des drones s'est mis à dysfonctionner et a contaminé le reste de la flotte.
              Plus de 200 personnes ont subi des préjudices financiers et moraux, notamment la divulgation d'informations personnelles.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Aujourd'hui a lieu le procès mettant en cause le robot à l'origine de la contamination. Fiction ou scénario possible ?
            </p>
            <p className="text-foreground font-medium leading-relaxed">
              Participez au procès du robot et débattez sur les enjeux de l'intelligence artificielle avec des experts,
              accompagnés par une troupe de théâtre d'improvisation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcesSection;
