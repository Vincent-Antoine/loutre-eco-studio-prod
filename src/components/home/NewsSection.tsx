import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-maison-eco.jpg";
import model1 from "@/assets/maison-modele-1.jpg";
import model2 from "@/assets/maison-modele-2.jpg";

const articles = [
  {
    id: 1,
    image: heroImage,
    category: "Conseils",
    title: "Les avantages d'une maison éco-responsable",
    excerpt: "Découvrez pourquoi choisir une construction écologique est un investissement durable pour votre avenir.",
    date: "15 Mars 2024",
    readTime: "5 min",
  },
  {
    id: 2,
    image: model1,
    category: "Actualités",
    title: "Nouvelle norme RE2020 : ce qu'il faut savoir",
    excerpt: "Tout comprendre sur la réglementation environnementale 2020 et ses impacts sur votre projet.",
    date: "8 Mars 2024",
    readTime: "7 min",
  },
  {
    id: 3,
    image: model2,
    category: "Tendances",
    title: "Les tendances architecturales 2024",
    excerpt: "Explorez les nouvelles tendances en matière de design et d'architecture durable pour votre future maison.",
    date: "1 Mars 2024",
    readTime: "6 min",
  },
];

export const NewsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <BookOpen size={20} />
            <span className="font-semibold">Blog & Actualités</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Conseils & actualités
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Restez informé des dernières tendances et conseils pour votre projet de construction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <Card key={article.id} className="card-premium overflow-hidden group cursor-pointer">
              <div className="relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  {article.category}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-primary" />
                    <span>{article.date}</span>
                  </div>
                  <span>{article.readTime} de lecture</span>
                </div>
                <Button variant="ghost" className="w-full group/btn rounded-full">
                  Lire l'article
                  <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={18} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="rounded-full">
            Voir tous les articles
          </Button>
        </div>
      </div>
    </section>
  );
};
