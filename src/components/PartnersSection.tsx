import { ExternalLink } from "lucide-react";

type Partner = {
  name: string;
  description: string;
  url: string;
};

const partners: Partner[] = [
  {
    name: "Télécom Physique Strasbourg",
    description: "Grande école d'ingénieurs spécialisée dans les technologies du numérique, les télécommunications et la physique appliquée.",
    url: "https://www.telecom-physique.fr/",
  },
  {
    name: "Alsace Digitale",
    description: "Association strasbourgeoise qui fédère et anime l'écosystème numérique local en soutenant l'entrepreneuriat et l'innovation.",
    url: "https://www.alsacedigitale.org/",
  },
  {
    name: "International Space University (ISU)",
    description: "Institution à but non lucratif dédiée à l'éducation et à la recherche dans le domaine spatial, fondée en 1987.",
    url: "https://www.isunet.edu/",
  },
  {
    name: "CCI Alsace Eurométropole",
    description: "Établissement public représentant et accompagnant les entreprises de l'industrie, du commerce et des services en Alsace.",
    url: "https://www.alsace-eurometropole.cci.fr/",
  },
  {
    name: "Fabeon HubAcademy",
    description: "Écosystème dédié à l'accompagnement de la transformation numérique et environnementale de l'impression 2D et 3D.",
    url: "https://www.fabeon.fr/",
  },
  {
    name: "Axians",
    description: "Marque du groupe VINCI Energies spécialisée dans les technologies de l'information : télécoms, cloud, cybersécurité, data analytics.",
    url: "https://www.axians.fr/",
  },
  {
    name: "Huron",
    description: "Leader du fraisage, créant des machines intelligentes capables de sculpter le métal au micron près. De l'aéronautique au médical.",
    url: "https://www.huron.eu/",
  },
  {
    name: "Versusmind",
    description: "Cabinet de conseil en ingénierie numérique : développement logiciel, intelligence artificielle, cybersécurité.",
    url: "https://www.versusmind.eu/",
  },
  {
    name: "Graines2Tech",
    description: "Ateliers ludiques pour initier enfants et adultes aux outils numériques : programmation, robotique et modélisation 3D.",
    url: "https://www.graines2tech.fr/",
  },
  {
    name: "ATMOS Space Cargo",
    description: "Entreprise européenne spécialisée dans la logistique spatiale et le retour sécurisé de cargaisons sur Terre avec les capsules Phoenix.",
    url: "https://www.atmosspacecargo.com/",
  },
  {
    name: "Agora Calycé / Groupe E'nergys",
    description: "Cloud souverain pour stocker et protéger les données avec des infrastructures certifiées.",
    url: "https://www.agoracalyce.com/",
  },
  {
    name: "Interreg Europe — Projet DEBUTING",
    description: "Projet européen visant à améliorer la compétitivité des PME en promouvant l'égalité des genres dans les industries européennes.",
    url: "https://www.interregeurope.eu/",
  },
  {
    name: "Inria",
    description: "Institut national de recherche en sciences et technologies du numérique.",
    url: "https://www.inria.fr/",
  },
  {
    name: "NUMEUM",
    description: "Syndicat professionnel de l'écosystème numérique en France.",
    url: "https://numeum.fr/",
  },
  {
    name: "Orange",
    description: "Opérateur de télécommunications multinational français.",
    url: "https://www.orange.fr/",
  },
  {
    name: "CODE",
    description: "École de développement web et mobile.",
    url: "https://www.code.berlin/",
  },
  {
    name: "Parc d'Innovation Illkirch-Strasbourg",
    description: "Parc technologique accueillant entreprises, startups et centres de recherche spécialisés dans les nouvelles technologies.",
    url: "https://www.parcinnovation.com/",
  },
];

const PartnersSection = () => {
  return (
    <section id="partenaires" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-6">
          <span className="text-foreground">LES</span>{" "}
          <span className="text-accent">PARTENAIRES</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Un écosystème technologique dynamique au service de la diversité dans la tech.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {partners.map((partner, i) => (
            <a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:box-glow-cyan block"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-display text-xs font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {partner.name}
                </h3>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">{partner.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
