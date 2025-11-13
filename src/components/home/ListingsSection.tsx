import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Home, Ruler, ArrowRight } from "lucide-react";
import annonce1 from "@/assets/annonce-1.jpg";
import familleImage from "@/assets/famille-heureuse.jpg";

const listings = [
  {
    id: 1,
    image: annonce1,
    title: "Maison + Terrain • Bordeaux",
    location: "Gironde (33)",
    surface: "110 m²",
    terrain: "500 m²",
    price: "285 000€",
    type: "Maison + Terrain",
  },
  {
    id: 2,
    image: familleImage,
    title: "Maison + Terrain • Toulouse",
    location: "Haute-Garonne (31)",
    surface: "130 m²",
    terrain: "600 m²",
    price: "320 000€",
    type: "Maison + Terrain",
  },
];

export const ListingsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Découvrir nos annonces
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Maisons avec terrain prêtes à construire dans toute la région
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {listings.map((listing) => (
            <Card key={listing.id} className="card-premium overflow-hidden group cursor-pointer">
              <div className="relative">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  {listing.type}
                </div>
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-primary px-6 py-3 rounded-full text-2xl font-bold">
                  {listing.price}
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">{listing.title}</h3>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin size={18} className="text-primary" />
                  <span>{listing.location}</span>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Home size={18} className="text-primary" />
                    <span>{listing.surface}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Ruler size={18} className="text-primary" />
                    <span>Terrain {listing.terrain}</span>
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

        <div className="text-center">
          <Button size="lg" className="rounded-full bg-primary hover:bg-accent">
            Voir toutes les annonces
          </Button>
        </div>
      </div>
    </section>
  );
};
