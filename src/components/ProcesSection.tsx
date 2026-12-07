import procesAsset from "@/assets/don-go-to-the-police.jpg.asset.json";
import { Scale } from "lucide-react";

const ProcesSection = () => {
  return (
    <section id="proces" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-secondary-foreground">
            Don'Go to the Police
          </h2>

          <p className="text-secondary-foreground/80 text-sm text-center mb-2">
            Projection organisée par Orange
          </p>
          <p className="text-secondary-foreground text-sm font-medium text-center mb-8">
            Proposé dans le cadre de dans le cadre du Pôle d'Excellence Cyber de Strasbourg
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
            <img
              src={procesAsset.url}
              alt="Don'Go to the Police — visuel"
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

        </div>
      </div>
    </section>
  );
};

export default ProcesSection;
