import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Home, Ruler, ArrowRight } from "lucide-react";
import annonceImage from "@/assets/annonce-1.jpg";
import familleImage from "@/assets/famille-heureuse.jpg";
import heroImage from "@/assets/hero-maison-eco.jpg";

const annonces = [
  {
    id: 1,
    image: annonceImage,
    title: "Maison + Terrain • Bordeaux",
    location: "Gironde (33)",
    surface: "110 m²",
    terrain: "500 m²",
    price: "285 000€",
  },
  {
    id: 2,
    image: familleImage,
    title: "Maison + Terrain • Toulouse",
    location: "Haute-Garonne (31)",
    surface: "130 m²",
    terrain: "600 m²",
    price: "320 000€",
  },
  {
    id: 3,
    image: heroImage,
    title: "Maison + Terrain • Pau",
    location: "Pyrénées-Atlantiques (64)",
    surface: "145 m²",
    terrain: "700 m²",
    price: "340 000€",
  },
];

const Annonces = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0">
            <img src={annonceImage} alt="Annonces" className="w-full h-full object-cover opacity-20" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-primary-foreground">
            <div className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">
                Maison + Terrain
              </h1>
              <p className="text-xl">
                Découvrez nos offres clé en main dans toute la région
              </p>
            </div>
          </div>
        </section>

        {/* Annonces List */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {annonces.map((annonce) => (
                <Card key={annonce.id} className="card-premium overflow-hidden group cursor-pointer">
                  <div className="relative">
                    <img
                      src={annonce.image}
                      alt={annonce.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                      Maison + Terrain
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-primary px-6 py-3 rounded-full text-2xl font-bold">
                      {annonce.price}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">{annonce.title}</h3>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin size={18} className="text-primary" />
                      <span>{annonce.location}</span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Home size={18} className="text-primary" />
                        <span>{annonce.surface}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Ruler size={18} className="text-primary" />
                        <span>Terrain {annonce.terrain}</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full rounded-full group mt-4">
                      Voir l'annonce
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Annonces;
