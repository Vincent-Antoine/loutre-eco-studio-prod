import { Button } from "@/components/ui/button";
import { ArrowRight, Home } from "lucide-react";
import heroImage from "@/assets/hero-maison-eco.jpg";

export const HeroSection = () => {
  return (
    <section className="section-hero">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Maison éco-responsable Immoconstruction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-up">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
            <Home size={20} />
            <span className="text-sm font-medium">Constructeur éco-responsable</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Construisons ensemble<br />
            <span className="text-accent">votre maison de rêve</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Des maisons individuelles éco-responsables, conçues pour votre bien-être et respectueuses de l'environnement
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button size="lg" className="btn-hero group">
              Voir nos modèles
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-hero bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
              Faire une demande
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="text-4xl font-bold">20+</div>
              <div className="text-sm text-white/80">Ans d'expérience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">1500+</div>
              <div className="text-sm text-white/80">Maisons construites</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">4.7/5</div>
              <div className="text-sm text-white/80">Satisfaction client</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};
