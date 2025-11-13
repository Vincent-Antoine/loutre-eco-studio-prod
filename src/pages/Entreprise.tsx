import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heart, Award, MapPin, Leaf, Users, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import equipeImage from "@/assets/equipe-immoconstruction.jpg";
import otterImage from "@/assets/loutre-mascotte.png";

const values = [
  {
    icon: Heart,
    title: "Humain & Familial",
    description: "Une équipe passionnée à votre écoute pour vous accompagner dans votre projet de vie",
  },
  {
    icon: Award,
    title: "Expertise reconnue",
    description: "Plus de 20 ans d'expérience et 1500 maisons construites avec excellence",
  },
  {
    icon: MapPin,
    title: "Ancrage local",
    description: "Présents dans toute la région pour vous accompagner au plus près",
  },
  {
    icon: Leaf,
    title: "Éco-responsable",
    description: "Engagement fort pour la construction durable et respectueuse de l'environnement",
  },
  {
    icon: Users,
    title: "Équipe qualifiée",
    description: "Des professionnels certifiés et formés aux dernières normes",
  },
  {
    icon: Target,
    title: "Satisfaction client",
    description: "4.7/5 sur 470 avis : votre satisfaction est notre priorité",
  },
];

const Entreprise = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0">
            <img src={equipeImage} alt="Notre entreprise" className="w-full h-full object-cover opacity-20" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-primary-foreground">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <img src={otterImage} alt="Loutre mascotte" className="w-8 h-8 object-contain" />
                <span className="text-sm font-medium">Notre entreprise</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                Une histoire de passion et d'engagement
              </h1>
              <p className="text-xl">
                Constructeur de confiance depuis plus de 20 ans
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-4xl">
            <div className="space-y-8 text-center">
              <h2 className="text-4xl font-bold text-foreground">Notre histoire</h2>
              <div className="text-lg text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  Fondée il y a plus de 20 ans, Immoconstruction est née d'une passion : celle de construire des maisons qui font rêver, tout en respectant notre planète.
                </p>
                <p>
                  Entreprise familiale ancrée dans le Sud-Ouest, nous avons construit notre réputation sur la qualité de nos réalisations, l'écoute de nos clients et notre engagement écologique.
                </p>
                <p>
                  Aujourd'hui, avec plus de 1500 maisons construites et une note de 4.7/5 de satisfaction client, nous continuons d'innover pour vous offrir des maisons toujours plus performantes et respectueuses de l'environnement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Nos valeurs</h2>
              <p className="text-xl text-muted-foreground">
                Ce qui nous guide au quotidien
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="card-premium p-8 text-center space-y-4 bg-background">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto">
                    <value.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mascot */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container mx-auto text-center max-w-3xl">
            <img src={otterImage} alt="Loutre mascotte" className="w-32 h-32 object-contain mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Notre mascotte : la loutre</h2>
            <p className="text-xl leading-relaxed">
              Symbole de la famille, de la nature et de la bienveillance, notre mascotte loutre représente parfaitement nos valeurs fondamentales. Comme elle, nous sommes attachés à notre territoire, à la préservation de notre environnement et au bien-être de nos familles. La loutre incarne notre engagement à construire un avenir durable pour les générations futures.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Entreprise;
