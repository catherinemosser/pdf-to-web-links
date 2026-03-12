import { ExternalLink } from "lucide-react";

type Partner = { name: string; url: string };

const partners: Partner[] = [
  { name: "Télécom Physique Strasbourg", url: "https://www.telecom-physique.fr/" },
  { name: "Alsace Digitale", url: "https://www.alsacedigitale.org/" },
  { name: "International Space University (ISU)", url: "https://www.isunet.edu/" },
  { name: "CCI Alsace Eurométropole", url: "https://www.alsace-eurometropole.cci.fr/" },
  { name: "Fabeon HubAcademy", url: "https://www.fabeon.fr/" },
  { name: "Axians", url: "https://www.axians.fr/" },
  { name: "Huron", url: "https://www.huron.eu/" },
  { name: "Versusmind", url: "https://www.versusmind.eu/" },
  { name: "Graines2Tech", url: "https://www.graines2tech.fr/" },
  { name: "ATMOS Space Cargo", url: "https://www.atmosspacecargo.com/" },
  { name: "Agora Calycé / Groupe E'nergys", url: "https://www.agoracalyce.com/" },
  { name: "Interreg Europe — Projet DEBUTING", url: "https://www.interregeurope.eu/" },
  { name: "Inria", url: "https://www.inria.fr/" },
  { name: "NUMEUM", url: "https://numeum.fr/" },
  { name: "Orange", url: "https://www.orange.fr/" },
  { name: "CODE", url: "https://www.code.berlin/" },
  { name: "Parc d'Innovation Illkirch-Strasbourg", url: "https://www.parcinnovation.com/" },
];

const PartnersSection = () => {
  return (
    <section id="partenaires" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-10 text-foreground">
          Les <span className="text-accent">Partenaires</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {partners.map((partner, i) => (
            <a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 hover:border-primary hover:shadow-sm transition-all text-sm text-foreground font-medium"
            >
              {partner.name}
              <ExternalLink className="w-3 h-3 text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
