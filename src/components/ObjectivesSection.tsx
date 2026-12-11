import { Target, Heart, Lightbulb } from "lucide-react";

const ObjectivesSection = () => {
  return (
    <section id="objectifs" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-6 text-secondary-foreground">
          OBJECTIFS
        </h2>
        <p className="text-secondary-foreground/80 text-center max-w-3xl mx-auto mb-12 text-base leading-relaxed">
          L'objectif de Robotech Girls est de briser les stéréotypes de genre et de donner aux jeunes filles
          l'opportunité d'expérimenter, de créer et de s'immerger dans des technologies innovantes. À travers
          des ateliers pratiques, des démonstrations et des rencontres avec des professionnelles du secteur,
          cet événement offre une expérience éducative enrichissante et motivante.
        </p>

        <h3 className="font-display text-xl font-semibold text-center text-secondary-foreground mb-8">
          Pourquoi participer ?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: Lightbulb,
              title: "Curiosité scientifique",
              text: "Stimuler la curiosité et l'intérêt pour les sciences et technologies",
            },
            {
              icon: Heart,
              title: "Égalité des chances",
              text: "Encourager la mixité et l'égalité des chances dans les métiers du numérique",
            },
            {
              icon: Target,
              title: "Apprentissage ludique",
              text: "Offrir une approche ludique et interactive pour apprendre autrement",
            },
          ].map((item, i) => (
            <div key={i} className="bg-secondary-foreground/10 backdrop-blur-sm border border-secondary-foreground/20 rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-secondary-foreground/20 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h4 className="font-display text-base font-semibold text-secondary-foreground mb-2">{item.title}</h4>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="text-secondary-foreground/80 text-center max-w-3xl mx-auto mt-10 text-sm">
          Espace enseignant : cet événement est une occasion unique pour vos élèves de manipuler des robots, coder et comprendre
          les enjeux du numérique, tout en rencontrant des modèles inspirants.
        </p>
      </div>
    </section>
  );
};

export default ObjectivesSection;
