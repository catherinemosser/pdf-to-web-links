import { Bot, Plane, Blocks, Monitor, Printer, Brain, Palette, Shield, Server, Pencil, Wifi, Rocket, Headset, Gamepad2, Cpu, Globe } from "lucide-react";

type Workshop = {
  location: string;
  bgColor: string;
  textColor: string;
  items: { title: string; description: string; icon: React.ElementType }[];
};

const workshops: Workshop[] = [
  {
    location: "TPS — Télécom Physique Strasbourg",
    bgColor: "bg-primary",
    textColor: "text-primary-foreground",
    items: [
      { title: "Robots conversationnels", description: "Plonge dans l'univers des robots conversationnels et découvre comment ils comprennent et répondent aux humains !", icon: Bot },
      { title: "Drones", description: "Prends les commandes et découvre le pilotage de drones !", icon: Plane },
      { title: "Legos Segway", description: "Construire et programmer un robot capable de tenir en équilibre sur deux roues.", icon: Blocks },
      { title: "Jumeau Numérique (Huron)", description: "Station jumeau numérique d'une machine outil. Tenter le Crash-Test : objectif → planter preciPROTECT !", icon: Monitor },
    ],
  },
  {
    location: "Parc d'Innovation — Fabeon & Alsace Digitale",
    bgColor: "bg-secondary",
    textColor: "text-secondary-foreground",
    items: [
      { title: "Impression 3D", description: "Découvrez comment donner forme à vos idées grâce aux outils numériques.", icon: Printer },
      { title: "Robot Thymio et IA", description: "Explorez l'intelligence artificielle avec les robots Thymio.", icon: Brain },
      { title: "Design assisté par l'IA", description: "Designe et personnalise ton univers graphique avec l'IA (Adobe) et réalise tes stickers ou ton t-shirt.", icon: Palette },
    ],
  },
  {
    location: "Parc d'Innovation — Axians",
    bgColor: "bg-accent",
    textColor: "text-accent-foreground",
    items: [
      { title: "Cybersécurité : Déjouer les intrusions", description: "Explore les failles des réseaux informatiques et apprends à défendre les données sensibles.", icon: Shield },
      { title: "L'univers Run de l'IT", description: "Découvre les coulisses des métiers du Run : gestion des incidents, maintenance, interventions en temps réel.", icon: Server },
    ],
  },
  {
    location: "ISU — International Space University",
    bgColor: "bg-primary",
    textColor: "text-primary-foreground",
    items: [
      { title: "Dessin scientifique", description: "Crayon à la main, abordez l'attention visuelle, les représentations en 2D/3D, et le mouvement.", icon: Pencil },
      { title: "Au bout de la fibre", description: "Explication de la réalisation d'une soudure fibre et du métier de technicien télécom.", icon: Wifi },
      { title: "Micropesanteur", description: "Découvrez les mystères de la micro-gravité à travers des expériences ludiques !", icon: Rocket },
      { title: "Réalité Virtuelle", description: "En relevant le défi proposé en VR, découvre les compétences utiles dans les métiers du numérique.", icon: Headset },
      { title: "Conception Web", description: "Chaque groupe donnera vie à sa propre page web, du design jusqu'à la programmation.", icon: Globe },
      { title: "ATMOS — Atelier en anglais", description: "Discover space logistics and the PHOENIX 2 capsule with inflatable heat shield.", icon: Rocket },
      { title: "Jeu : Métiers du numérique", description: "Vis les compétences des métiers du numérique à travers un jeu interactif.", icon: Gamepad2 },
      { title: "ChatGPT pour réviser", description: "Apprends à poser des questions précises à ChatGPT pour réviser tes cours.", icon: Cpu },
    ],
  },
];

const addresses = [
  { name: "Télécom Physique Strasbourg", address: "300 Bd Sébastien Brant, 67400 Illkirch-Graffenstaden" },
  { name: "Fabeon & Alsace Digitale", address: "Parc d'Innovation, 67400 Illkirch-Graffenstaden" },
  { name: "Axians", address: "Parc d'Innovation, 67400 Illkirch-Graffenstaden" },
  { name: "ISU — International Space University", address: "1 Rue Jean-Dominique Cassini, 67400 Illkirch-Graffenstaden" },
];

const WorkshopsSection = () => {
  return (
    <section id="ateliers" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Les <span className="text-secondary">Ateliers</span>
        </h2>

        <div className="space-y-8 max-w-5xl mx-auto">
          {workshops.map((ws, wi) => (
            <div key={wi} className={`${ws.bgColor} rounded-2xl p-6 md:p-8`}>
              <h3 className={`font-display text-base md:text-lg font-bold mb-5 ${ws.textColor}`}>
                📍 {ws.location}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ws.items.map((item, ii) => (
                  <div key={ii} className={`bg-background/10 backdrop-blur-sm border border-background/20 rounded-xl p-5`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg bg-background/20 flex items-center justify-center flex-shrink-0`}>
                        <item.icon className={`w-5 h-5 ${ws.textColor}`} />
                      </div>
                      <div>
                        <h4 className={`font-display text-sm font-semibold ${ws.textColor} mb-1`}>{item.title}</h4>
                        <p className={`${ws.textColor}/80 text-sm leading-relaxed opacity-80`}>{item.description}</p>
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
