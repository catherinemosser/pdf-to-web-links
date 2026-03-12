import patternTech from "@/assets/pattern-tech.jpg";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-display text-lg font-bold">
          <span className="text-primary">ROBOTECH</span>{" "}
          <span className="text-secondary">GIRLS</span>
        </span>
        <div className="hidden md:flex items-center gap-6">
          {[
            { label: "Objectifs", href: "#objectifs" },
            { label: "Planning", href: "#planning" },
            { label: "Ateliers", href: "#ateliers" },
            { label: "Le Procès", href: "#proces" },
            { label: "Partenaires", href: "#partenaires" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const FooterSection = () => {
  return (
    <footer className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src={patternTech} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="font-display text-2xl md:text-4xl font-bold mb-4">
          <span className="text-primary text-glow-cyan">ROBOTECH</span>{" "}
          <span className="text-secondary text-glow-magenta">GIRLS</span>{" "}
          <span className="text-foreground">DAY</span>
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Co-organisé par la{" "}
          <a href="https://www.alsace-eurometropole.cci.fr/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            CCI Alsace Eurométropole
          </a>{" "}
          et{" "}
          <a href="https://www.alsacedigitale.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            Alsace Digitale
          </a>{" "}
          en partenariat avec le Rectorat de Strasbourg — Ministère de l'Éducation.
        </p>
        <p className="text-muted-foreground text-sm">
          Avec le soutien de{" "}
          <a href="https://numeum.fr/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">NUMEUM</a>{" "}
          et{" "}
          <a href="https://www.agoracalyce.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">AGORA CALYCÉ</a>.
          {" "}Cette édition est en lien avec le projet{" "}
          <a href="https://www.interregeurope.eu/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">DEBUTING</a>.
        </p>
        <div className="mt-8 pt-8 border-t border-border/50">
          <p className="text-muted-foreground text-xs">© 2026 RoboTech Girls Day — Strasbourg. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export { Navbar, FooterSection };
