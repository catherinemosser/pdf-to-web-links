import { Target, Heart, Lightbulb } from "lucide-react";

const ObjectivesSection = () => {
  return (
    <section id="objectifs" className="py-24 relative">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-6">
          <span className="text-primary text-glow-cyan">OBJECTIFS</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-16 text-lg leading-relaxed">
          L'objectif de Robotech Girls est de briser les stéréotypes de genre et de donner aux jeunes filles
          l'opportunité d'expérimenter, de créer et de s'immerger dans des technologies innovantes. À travers
          des ateliers pratiques, des démonstrations et des rencontres avec des professionnelles du secteur,
          cet événement offre une expérience éducative enrichissante et motivante.
        </p>

        <h3 className="font-display text-xl md:text-2xl font-semibold text-center text-secondary mb-10">
          Pourquoi participer ?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
            <div key={i} className="group bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 hover:box-glow-cyan">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-3">{item.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground text-center max-w-3xl mx-auto mt-12 text-base">
          Cet événement est une occasion unique pour vos élèves de manipuler des robots, coder et comprendre
          les enjeux du numérique, tout en rencontrant des modèles inspirants.
        </p>
      </div>
    </section>
  );
};

export default ObjectivesSection;
