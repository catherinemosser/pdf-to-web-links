import procesImage from "@/assets/proces-robot.jpg";
import { Scale, Info } from "lucide-react";

const ProcesSection = () => {
  return (
    <section id="proces" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-secondary-foreground">
            Le PROCÈS du Robot
          </h2>

          <p className="text-secondary-foreground/80 text-sm text-center mb-2">
            Spectacle organisé par le Centre Inria de l'Université de Lorraine et le Loria, animé par la compagnie Crache Texte
          </p>
          <p className="text-secondary-foreground text-sm font-medium text-center mb-8">
            Proposé dans le cadre de ENACT
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
            <img
              src={procesImage}
              alt="Le Procès du Robot — illustration"
              className="w-full h-auto rounded-xl shadow-md"
            />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Scale className="w-5 h-5 text-secondary-foreground" />
                <span className="font-display text-sm font-bold text-secondary-foreground">Le scénario</span>
              </div>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4">
                Dans un futur proche… L'agence La Cigogne est une entreprise de livraison qui dispose d'une flotte de 60 drones livreurs.
                Un des drones s'est mis à dysfonctionner et a contaminé le reste de la flotte.
                Plus de 200 personnes ont subi des préjudices financiers et moraux, notamment la divulgation d'informations personnelles.
              </p>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4">
                Aujourd'hui a lieu le procès mettant en cause le robot à l'origine de la contamination. Fiction ou scénario possible ?
              </p>
              <p className="text-secondary-foreground text-sm font-medium leading-relaxed">
                Participez au procès du robot et débattez sur les enjeux de l'intelligence artificielle avec des experts,
                accompagnés par une troupe de théâtre d'improvisation.
              </p>
            </div>
          </div>

          {/* Deux représentations */}
          <div className="bg-secondary-foreground/10 backdrop-blur-sm border border-secondary-foreground/20 rounded-xl p-6 mt-6">
            <div className="flex items-start gap-3 mb-4">
              <Info className="w-5 h-5 text-secondary-foreground mt-0.5 flex-shrink-0" />
              <h3 className="font-display text-base font-bold text-secondary-foreground">Deux représentations prévues</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-secondary-foreground/10 rounded-lg p-4">
                <p className="font-display text-sm font-bold text-secondary-foreground mb-1">🎭 11h00 — Représentation tout public</p>
                <p className="text-secondary-foreground/80 text-sm">Ouverte à tous — venez découvrir le spectacle en matinée !</p>
              </div>
              <div className="bg-secondary-foreground/10 rounded-lg p-4">
                <p className="font-display text-sm font-bold text-secondary-foreground mb-1">⚖️ 15h15 – 16h45 — Représentation scolaire</p>
                <p className="text-secondary-foreground/80 text-sm">Réservée aux participantes de la RoboTech Girls Day à TPS.</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <a
                href="https://dun-inscriptions.u-strasbg.fr/sGa7iPPN60QGJ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-secondary-foreground text-secondary font-display font-bold text-sm px-6 py-3 rounded-lg transition-colors hover:opacity-90"
              >
                S'inscrire au Procès du Robot →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcesSection;
