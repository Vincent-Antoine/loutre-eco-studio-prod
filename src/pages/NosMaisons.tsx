import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Ruler, Bed, ArrowRight } from "lucide-react";
import model1 from "@/assets/maison-modele-1.jpg";
import model2 from "@/assets/maison-modele-2.jpg";
import model3 from "@/assets/maison-modele-3.jpg";
import heroImage from "@/assets/hero-maison-eco.jpg";

const models = [
  {
    id: 1,
    name: "Modèle Harmonie",
    image: model1,
    surface: "120 m²",
    rooms: "4 chambres",
    price: "À partir de 220 000€",
    description: "Maison contemporaine aux lignes épurées avec bardage bois",
    type: "Personnalisable",
  },
  {
    id: 2,
    name: "Modèle Sérenité",
    image: model2,
    surface: "150 m²",
    rooms: "5 chambres",
    price: "À partir de 280 000€",
    description: "Architecture moderne avec terrasse et grande baie vitrée",
    type: "Personnalisable",
  },
  {
    id: 3,
    name: "Modèle Élégance",
    image: model3,
    surface: "135 m²",
    rooms: "4 chambres",
    price: "À partir de 250 000€",
    description: "Design minimaliste alliant confort et performance énergétique",
    type: "Personnalisable",
  },
  {
    id: 4,
    name: "Modèle Nature",
    image: heroImage,
    surface: "180 m²",
    rooms: "6 chambres",
    price: "À partir de 350 000€",
    description: "Villa spacieuse en harmonie avec son environnement naturel",
    type: "Sur mesure",
  },
];

const NosMaisons = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0">
            <img src={heroImage} alt="Nos maisons" className="w-full h-full object-cover opacity-20" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-primary-foreground">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <Home size={20} />
                <span className="text-sm font-medium">Nos maisons</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                Trouvez la maison de vos rêves
              </h1>
              <p className="text-xl">
                Modèles personnalisables, conceptions sur mesure ou extensions
              </p>
            </div>
          </div>
        </section>

        {/* Models Grid */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {models.map((model) => (
                <Card key={model.id} className="card-premium group cursor-pointer">
                  <div className="relative overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                      {model.price}
                    </div>
                    <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                      {model.type}
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">{model.name}</h3>
                    <p className="text-muted-foreground">{model.description}</p>
                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Ruler size={18} className="text-primary" />
                        <span>{model.surface}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Bed size={18} className="text-primary" />
                        <span>{model.rooms}</span>
                      </div>
                    </div>
                    <Button className="w-full rounded-full group">
                      Découvrir ce modèle
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-secondary">
          <div className="container mx-auto text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl font-bold text-foreground">
                Vous ne trouvez pas ce que vous cherchez ?
              </h2>
              <p className="text-xl text-muted-foreground">
                Nous proposons également des conceptions entièrement sur mesure et des extensions de maisons existantes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full bg-primary hover:bg-accent">
                  Conception sur mesure
                </Button>
                <Button size="lg" variant="outline" className="rounded-full">
                  Extension de maison
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NosMaisons;
