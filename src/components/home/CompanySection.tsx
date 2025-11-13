import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Heart, Award, MapPin } from "lucide-react";
import equipeImage from "@/assets/equipe-immoconstruction.jpg";
import otterImage from "@/assets/loutre-mascotte.png";

const values = [
  {
    icon: Heart,
    title: "Humain & Familial",
    description: "Une équipe à l'écoute de vos besoins",
  },
  {
    icon: Award,
    title: "Expertise reconnue",
    description: "Plus de 20 ans d'expérience",
  },
  {
    icon: MapPin,
    title: "Ancrage local",
    description: "Présents dans toute la région",
  },
];

export const CompanySection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={equipeImage}
                alt="Équipe Immoconstruction"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              
              {/* Otter Mascot Overlay */}
              <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center space-x-3 shadow-lg">
                <img src={otterImage} alt="Loutre mascotte" className="w-12 h-12 object-contain" />
                <div>
                  <div className="font-bold text-primary text-sm">Notre mascotte</div>
                  <div className="text-xs text-muted-foreground">Bienveillance & Nature</div>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary rounded-full opacity-20 blur-2xl" />
          </div>

          {/* Right Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
                <Users size={20} />
                <span className="font-semibold">Notre histoire</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Une entreprise familiale engagée
              </h2>
              <p className="text-xl text-muted-foreground">
                Depuis plus de 20 ans, Immoconstruction accompagne les familles dans la réalisation de leur projet de vie en construisant des maisons durables et respectueuses de l'environnement.
              </p>
              <p className="text-lg text-muted-foreground">
                Notre engagement : allier savoir-faire traditionnel et innovations écologiques pour bâtir les maisons de demain, aujourd'hui.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 rounded-xl bg-background hover:shadow-lg transition-all">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                    <value.icon className="text-primary" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full bg-primary hover:bg-accent group">
                Découvrir notre histoire
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full">
                Nos engagements
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
