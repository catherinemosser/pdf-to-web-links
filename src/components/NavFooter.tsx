import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import logoNumeum from "@/assets/logo-numeum.png";
import logoAgoraCalyce from "@/assets/logo-agora-calyce.png";

const navItems = [
  { label: "Objectifs", href: "#objectifs" },
  { label: "Planning", href: "#planning" },
  { label: "Ateliers", href: "#ateliers" },
  { label: "Projection", href: "#proces" },
  { label: "Partenaires", href: "#partenaires" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ archive = false }: { archive?: boolean }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-sm border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <span className="font-display text-lg font-bold">
          <span className="text-heroCyan">ROBOTECH</span>{" "}
          <span className="text-heroPink">GIRLS</span>{" "}
          <span className="text-background">{archive ? "2026" : "2027"}</span>
        </span>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-background/85 hover:text-heroCyan transition-colors text-sm font-medium">
              {item.label}
            </a>
          ))}
          <Link to={archive ? "/" : "/edition-2026"} className="text-background/85 hover:text-heroCyan transition-colors text-sm font-medium">
            {archive ? "Édition 2027" : "Édition précédente"}
          </Link>
          <a
            href="mailto:contact@alsacedigitale.org?subject=Inscription%20RoboTech%20Girls%20Day%202027&body=Bonjour%2C%0A%0AJe%20souhaite%20m'inscrire%20au%20RoboTech%20Girls%20Day%202027.%0A%0AMerci."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary text-secondary-foreground font-display font-bold text-xs px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
          >
            S'inscrire
          </a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">
          {open ? <X className="w-6 h-6 text-background" /> : <Menu className="w-6 h-6 text-background" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-foreground px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block text-background/85 hover:text-heroCyan text-sm font-medium">
              {item.label}
            </a>
          ))}
          <Link to={archive ? "/" : "/edition-2026"} onClick={() => setOpen(false)} className="block text-background/85 hover:text-heroCyan text-sm font-medium">
            {archive ? "Édition 2027" : "Édition précédente"}
          </Link>
          <a
            href="mailto:contact@alsacedigitale.org?subject=Inscription%20RoboTech%20Girls%20Day%202027&body=Bonjour%2C%0A%0AJe%20souhaite%20m'inscrire%20au%20RoboTech%20Girls%20Day%202027.%0A%0AMerci."
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-secondary text-secondary-foreground font-display font-bold text-sm px-4 py-2 rounded-lg text-center"
          >
            S'inscrire
          </a>
        </div>
      )}
    </nav>
  );
};

const FooterSection = ({ year = 2027 }: { year?: number }) => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display text-xl md:text-2xl font-bold mb-3">
          <span className="text-primary">ROBOTECH</span>{" "}
          <span className="text-secondary">GIRLS</span>{" "}
          <span className="text-background">DAY</span>
        </h2>
        <p className="text-background/70 text-sm mb-4 max-w-xl mx-auto">
          Co-organisé par la{" "}
          <a href="https://www.alsace-eurometropole.cci.fr/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CCI Alsace Eurométropole</a>{" "}
          et{" "}
          <a href="https://www.alsacedigitale.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Alsace Digitale</a>{" "}
          en partenariat avec le Rectorat de Strasbourg.
        </p>
        <p className="text-background/50 text-xs mb-6">
          Avec le soutien de{" "}
          <a href="https://numeum.fr/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">NUMEUM</a>{" "}
          et{" "}
          <a href="https://www.agoracalyce.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">AGORA CALYCÉ</a>.
          {" "}Projet{" "}
          <a href="https://www.interregeurope.eu/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">DEBUTING</a>.
        </p>
        <div className="flex items-center justify-center gap-8 mb-6">
          <a href="https://numeum.fr/" target="_blank" rel="noopener noreferrer">
            <img src={logoNumeum} alt="Logo Numeum" className="h-16 object-contain" />
          </a>
          <a href="https://www.agoracalyce.com/" target="_blank" rel="noopener noreferrer">
            <img src={logoAgoraCalyce} alt="Logo Agora Calycé" className="h-16 object-contain" />
          </a>
        </div>
        <div className="pt-6 border-t border-background/10">
          <p className="text-background/40 text-xs">© {year} RoboTech Girls Day — Strasbourg. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export { Navbar, FooterSection };
