import { Bot, Plane, Blocks, Monitor, Printer, Brain, Palette, Shield, Server, Pencil, Wifi, Rocket, Globe, Headset, Gamepad2, Cpu } from "lucide-react";

type Workshop = {
  location: string;
  locationColor: string;
  items: { title: string; description: string; icon: React.ElementType }[];
};

const workshops: Workshop[] = [
  {
    location: "TPS — Télécom Physique Strasbourg",
    locationColor: "text-primary",
    items: [
      {
        title: "Robots conversationnels",
        description: "Plonge dans l'univers des robots conversationnels et découvre comment ils comprennent et répondent aux humains !",
        icon: Bot,
      },
      {
        title: "Drones",
        description: "Prends les commandes et découvre le pilotage de drones ! Un atelier dynamique pour apprendre à manœuvrer.",
        icon: Plane,
      },
      {
        title: "Legos Segway",
        description: "Construire et programmer un robot capable de tenir en équilibre sur deux roues.",
        icon: Blocks,
      },
      {
        title: "Jumeau Numérique (Huron)",
        description: "Station jumeau numérique d'une machine outil. Tenter le Crash-Test de la machine : objectif → tenter de planter preciPROTECT !",
        icon: Monitor,
      },
    ],
  },
  {
    location: "Parc d'Innovation — Fabeon & Alsace Digitale",
    locationColor: "text-secondary",
    items: [
      {
        title: "Impression 3D",
        description: "Plongez dans l'univers de la 3D et découvrez comment donner forme à vos idées grâce aux outils numériques.",
        icon: Printer,
      },
      {
        title: "Robot Thymio et IA",
        description: "Explorez l'intelligence artificielle à travers une expérience interactive avec les robots Thymio.",
        icon: Brain,
      },
      {
        title: "Design assisté par l'IA",
        description: "Designe et personnalise ton univers graphique en t'assistant de l'IA (Adobe) et réalise tes stickers ou ton t-shirt.",
        icon: Palette,
      },
    ],
  },
  {
    location: "Parc d'Innovation — Axians",
    locationColor: "text-accent",
    items: [
      {
        title: "Cybersécurité : Déjouer les intrusions",
        description: "Explore les failles et menaces des réseaux informatiques. Apprends à identifier des intrusions et défendre les données sensibles.",
        icon: Shield,
      },
      {
        title: "L'univers Run de l'IT",
        description: "Découvre les coulisses des métiers du Run : gestion des incidents, maintenance des systèmes, interventions en temps réel.",
        icon: Server,
      },
    ],
  },
  {
    location: "ISU — International Space University",
    locationColor: "text-primary",
    items: [
      {
        title: "Dessin scientifique",
        description: "Crayon à la main, abordez l'attention visuelle, les représentations en 2D et 3D, et le mouvement.",
        icon: Pencil,
      },
      {
        title: "Au bout de la fibre",
        description: "Explication de la réalisation d'une soudure fibre et du métier de technicien télécom.",
        icon: Wifi,
      },
      {
        title: "Micropesanteur",
        description: "Découvrez les mystères de la micro-gravité à travers des expériences ludiques et interactives !",
        icon: Rocket,
      },
      {
        title: "Réalité Virtuelle",
        description: "En relevant le défi proposé à l'aide de la VR, découvre les compétences utiles dans les métiers du numérique.",
        icon: Headset,
      },
    ],
  },
  {
    location: "ISU — Groupe E'nergys, ATMOS & Versusmind",
    locationColor: "text-secondary",
    items: [
      {
        title: "Conception Web",
        description: "Chaque groupe donnera vie à sa propre page web, du design jusqu'à la programmation. On apprend en s'amusant !",
        icon: Globe,
      },
      {
        title: "ATMOS — Atelier en anglais",
        description: "Discover space logistics and the PHOENIX 2 capsule with inflatable heat shield for safe payload return.",
        icon: Rocket,
      },
      {
        title: "Jeu : Métiers du numérique",
        description: "Vis les compétences des métiers du numérique à travers un jeu interactif.",
        icon: Gamepad2,
      },
      {
        title: "ChatGPT pour réviser",
        description: "Apprends à poser des questions précises à ChatGPT pour réviser tes cours et résoudre des problèmes.",
        icon: Cpu,
      },
    ],
  },
];

const WorkshopsSection = () => {
  return (
    <section id="ateliers" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-16">
          <span className="text-secondary text-glow-magenta">LES</span>{" "}
          <span className="text-foreground">ATELIERS</span>
        </h2>

        <div className="space-y-16 max-w-6xl mx-auto">
          {workshops.map((ws, wi) => (
            <div key={wi}>
              <h3 className={`font-display text-lg md:text-xl font-bold mb-6 ${ws.locationColor}`}>
                {ws.location}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ws.items.map((item, ii) => (
                  <div
                    key={ii}
                    className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-semibold text-foreground mb-2">{item.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopsSection;
