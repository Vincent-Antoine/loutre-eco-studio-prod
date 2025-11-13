import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Immoconstruction</h3>
            <p className="text-primary-foreground/80 mb-6">
              Constructeur de maisons individuelles éco-responsables depuis plus de 20 ans.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/nos-maisons" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Nos maisons
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link to="/entreprise" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  L'entreprise
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Nos services</h4>
            <ul className="space-y-2">
              <li className="text-primary-foreground/80">Modèles personnalisables</li>
              <li className="text-primary-foreground/80">Conception sur mesure</li>
              <li className="text-primary-foreground/80">Extension de maison</li>
              <li className="text-primary-foreground/80">Projets professionnels</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">01 23 45 67 89</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">contact@immoconstruction.fr</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">Siège social<br />France</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Immoconstruction. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};
