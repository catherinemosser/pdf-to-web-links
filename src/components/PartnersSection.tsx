import { ExternalLink } from "lucide-react";

type Partner = {
  name: string;
  url: string;
  description: string;
};

const partners: Partner[] = [
  {
    name: "Télécom Physique Strasbourg",
    url: "https://www.telecom-physique.fr/",
    description:
      "Grande école d'ingénieurs spécialisée dans les technologies du numérique, les télécommunications et la physique appliquée, formant des experts en innovation pour les défis industriels et sociétaux de demain.",
  },
  {
    name: "Alsace Digitale",
    url: "https://www.alsacedigitale.org/",
    description:
      "Association strasbourgeoise qui fédère et anime l'écosystème numérique local en soutenant l'entrepreneuriat, l'innovation et les nouvelles technologies à travers des événements.",
  },
  {
    name: "International Space University (ISU)",
    url: "https://www.isunet.edu/",
    description:
      "Fondée en 1987, l'ISU est une institution à but non lucratif dédiée à l'éducation et à la recherche dans le domaine spatial.",
  },
  {
    name: "CCI Alsace Eurométropole",
    url: "https://www.alsace-eurometropole.cci.fr/",
    description:
      "Établissement public dirigé par des chefs d'entreprises privés, représentant et accompagnant les entreprises de l'industrie, du commerce et des services en Alsace.",
  },
  {
    name: "Fabeon HubAcademy",
    url: "https://www.fabeon.fr/",
    description:
      "Écosystème dédié à l'accompagnement de la transformation numérique et environnementale de l'impression 2D et 3D.",
  },
  {
    name: "Axians",
    url: "https://www.axians.fr/",
    description:
      "Marque du groupe VINCI Energies spécialisée dans les technologies de l'information et de la communication : infrastructures télécoms, cloud, cybersécurité, data analytics et réseaux d'entreprise.",
  },
  {
    name: "Huron",
    url: "https://www.huron.eu/",
    description:
      "Leader du fraisage, Huron crée des machines intelligentes capables de sculpter le métal au micron près. De l'aéronautique au médical, leurs technologies transforment les idées en réalité.",
  },
  {
    name: "Versusmind",
    url: "https://www.versusmind.eu/",
    description:
      "Cabinet de conseil en ingénierie numérique qui accompagne les entreprises dans leurs projets de transformation digitale. Spécialisé dans le développement logiciel, l'IA, la cybersécurité et l'architecture des systèmes d'information.",
  },
  {
    name: "Graines2Tech",
    url: "https://www.graines2tech.fr/",
    description:
      "Propose des ateliers ludiques pour initier enfants et adultes aux outils numériques : programmation, robotique et modélisation 3D.",
  },
  {
    name: "ATMOS Space Cargo",
    url: "https://www.atmosspacecargo.com/",
    description:
      "Entreprise européenne spécialisée dans la logistique spatiale et le retour sécurisé de cargaisons sur Terre. Sa technologie de boucliers thermiques gonflables permet une récupération fiable et économique des équipements.",
  },
  {
    name: "Agora Calycé / Groupe E'nergys",
    url: "https://www.agoracalyce.com/",
    description:
      "Entreprise d'hébergement française proposant un cloud sûr pour stocker et protéger les données grâce à des systèmes fiables de sauvegarde, sur des infrastructures certifiées.",
  },
  {
    name: "Drawing Intelligence Laboratory",
    url: "https://www.unistra.fr/",
    description:
      "Nouvelle structure dédiée au renouveau du dessin scientifique. Entre low-tech et high-tech, la recherche y est étroitement associée à la conception de vidéos et de dispositifs pédagogiques.",
  },
  {
    name: "Renaud Chabrier",
    url: "https://www.renaudchabrier.com/",
    description:
      "Spécialisé dans le dessin et l'animation scientifique, son but est de transmettre au plus grand nombre les savoirs scientifiques, même de haute complexité.",
  },
  {
    name: "Big Brain",
    url: "https://www.bigbrain.fr/",
    description:
      "Kits éducatifs qui captivent la curiosité des enfants tout en les rendant acteurs de leur apprentissage. Mission : donner aux enfants les outils pour explorer le monde et découvrir ce qui les passionne.",
  },
  {
    name: "Interreg Europe — Projet DEBUTING",
    url: "https://www.interregeurope.eu/",
    description:
      "Projet européen visant à améliorer la compétitivité des PME en promouvant l'égalité des genres et une culture de travail inclusive au sein des industries européennes.",
  },
  {
    name: "Inria",
    url: "https://www.inria.fr/",
    description:
      "Institut national de recherche en sciences et technologies du numérique, au cœur de l'écosystème scientifique et technologique français.",
  },
  {
    name: "NUMEUM",
    url: "https://numeum.fr/",
    description:
      "Syndicat professionnel de l'écosystème numérique en France, représentant les entreprises du secteur du logiciel et des services numériques.",
  },
  {
    name: "Orange",
    url: "https://www.orange.fr/",
    description:
      "Opérateur de télécommunications majeur, acteur de la transformation numérique et de l'innovation technologique.",
  },
  {
    name: "Parc d'Innovation Illkirch",
    url: "https://www.parcinnovation.com/",
    description:
      "Accueille des entreprises, startups et centres de recherche spécialisés dans les nouvelles technologies, offrant un cadre idéal pour l'innovation.",
  },
];

const PartnersSection = () => {
  return (
    <section id="partenaires" className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-primary-foreground">
          Les Partenaires
        </h2>
        <p className="text-primary-foreground/70 text-sm text-center mb-12 max-w-3xl mx-auto">
          Un écosystème technologique dynamique — Le Parc d'Innovation accueille des entreprises, des startups et des centres de recherche spécialisés dans les nouvelles technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {partners.map((partner, i) => (
            <a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-xl p-5 hover:bg-primary-foreground/20 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-display text-sm font-bold text-primary-foreground group-hover:underline">
                  {partner.name}
                </h3>
                <ExternalLink className="w-3 h-3 text-primary-foreground/50 flex-shrink-0" />
              </div>
              <p className="text-primary-foreground/70 text-xs leading-relaxed">
                {partner.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
