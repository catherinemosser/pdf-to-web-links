import {
  DoorOpen,
  Gift,
  GraduationCap,
  HeartHandshake,
  Presentation,
  Rocket,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type CompanyEngagement = {
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  color: string;
};

export type CompanyNetwork = {
  name: string;
  category: string;
  description: string;
  url: string;
  linkLabel: string;
  icon: LucideIcon;
  color: string;
};

export const companyEngagements: CompanyEngagement[] = [
  {
    name: "Ouvrir ses portes",
    category: "Visite d'entreprise",
    description:
      "Accueillir une classe ou un petit groupe de collégiennes et lycéennes dans vos locaux : quelques heures pour montrer les postes, les outils du quotidien et les parcours de vos équipes.",
    icon: DoorOpen,
    color: "bg-primary",
  },
  {
    name: "Faire témoigner vos collaboratrices",
    category: "Modèles & marrainage",
    description:
      "Une développeuse, une ingénieure réseau, une cheffe de projet vient raconter son parcours et ses études. Se projeter dans un métier passe souvent par quelqu'un qui le fait déjà.",
    icon: HeartHandshake,
    color: "bg-secondary",
  },
  {
    name: "Animer un atelier",
    category: "Atelier au RoboTech Girls Day",
    description:
      "Proposer un atelier le jour J : programmation, robotique, cybersécurité ou découverte d'un de vos outils métier. Un format court, avec une animatrice ou un animateur de votre équipe.",
    icon: Presentation,
    color: "bg-accent",
  },
  {
    name: "Soutenir l'événement",
    category: "Mécénat & logistique",
    description:
      "Financer une partie des ateliers, prêter du matériel, offrir des lots ou mobiliser des salariés bénévoles le 23 mars 2027 à Strasbourg.",
    icon: Gift,
    color: "bg-heroCyan",
  },
];

export const companyNetworks: CompanyNetwork[] = [
  {
    name: "TechPourToutes",
    category: "Programme national",
    description:
      "Programme gratuit porté par la Fondation Inria et des entreprises du numérique : il accompagne les jeunes femmes de 15 à 25 ans vers les métiers techniques du numérique, de la découverte jusqu'au premier emploi.",
    url: "https://www.techpourtoutes.io/",
    linkLabel: "Découvrir TechPourToutes",
    icon: Rocket,
    color: "bg-primary",
  },
  {
    name: "Elles bougent",
    category: "Réseau d'entreprises partenaires",
    description:
      "L'association réunit des entreprises et des femmes des sciences et du numérique qui interviennent dans les établissements et ouvrent leurs portes aux jeunes.",
    url: "https://www.ellesbougent.com/",
    linkLabel: "Découvrir Elles bougent",
    icon: UsersRound,
    color: "bg-secondary",
  },
  {
    name: "Fondation CGénial",
    category: "Soutien à l'enseignement scientifique",
    description:
      "La fondation développe l'attrait des jeunes pour les sciences et les techniques, avec des entreprises qui financent des projets de classe et ouvrent leurs portes.",
    url: "https://www.cgenial.org/",
    linkLabel: "Découvrir la Fondation CGénial",
    icon: GraduationCap,
    color: "bg-heroCyan",
  },
];
