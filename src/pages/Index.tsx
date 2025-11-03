import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  TrendingUp, 
  Shield, 
  Award,
  ArrowRight,
  Sparkles
} from "lucide-react";
import heroImage from "@/assets/hero-eco.jpg";

const Index = () => {
  const stats = [
    { label: "Fournisseurs référencés", value: "10,000+", icon: TrendingUp },
    { label: "Secteurs couverts", value: "50+", icon: Award },
    { label: "Données analysées", value: "500k+", icon: Shield },
  ];

  const sectors = [
    "Textile durable",
    "Technologies vertes",
    "Construction écologique",
    "Emballage",
    "Alimentation bio",
    "Transport vert",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 gradient-hero opacity-10" />
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          
          <div className="container relative px-4 py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Sparkles className="text-primary" size={18} />
                <span className="text-sm font-medium text-primary">
                  Scoring IA + Open Data
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                Trouvez les fournisseurs{" "}
                <span className="gradient-hero bg-clip-text text-transparent">
                  écoresponsables
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Comparez et évaluez la durabilité de milliers de fournisseurs grâce 
                à notre système de scoring intelligent
              </p>
              
              <div className="mb-8 animate-slide-up">
                <SearchBar size="lg" />
              </div>
              
              <p className="text-sm text-muted-foreground">
                Essayez : "textile bio", "emballage", "énergie renouvelable"...
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <Card 
                  key={index} 
                  className="text-center shadow-card hover:shadow-elevated transition-smooth"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="text-primary" size={24} />
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Sectors Section */}
        <section className="py-20">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
                Explorer par secteur
              </h2>
              <p className="text-center text-muted-foreground mb-12">
                Des milliers de fournisseurs évalués dans tous les secteurs d'activité
              </p>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {sectors.map((sector, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto py-4 justify-between group hover:border-primary transition-smooth"
                  >
                    <span>{sector}</span>
                    <ArrowRight 
                      size={18} 
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth" 
                    />
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
                Comment fonctionne EcoRank ?
              </h2>
              <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
                Notre système combine données publiques, avis vérifiés et intelligence artificielle 
                pour vous offrir une évaluation fiable et transparente
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Search,
                    title: "1. Recherchez",
                    description: "Entrez le nom d'un fournisseur, un secteur ou une localisation"
                  },
                  {
                    icon: TrendingUp,
                    title: "2. Comparez",
                    description: "Consultez les scores EcoRank de 0 à 100 et les labels A-D"
                  },
                  {
                    icon: Award,
                    title: "3. Décidez",
                    description: "Choisissez en toute confiance grâce aux données transparentes"
                  }
                ].map((step, index) => (
                  <Card key={index} className="shadow-card">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <step.icon className="text-primary" size={28} />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container px-4">
            <Card className="max-w-3xl mx-auto gradient-hero text-white shadow-elevated">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Prêt à trouver vos fournisseurs durables ?
                </h2>
                <p className="text-white/90 mb-8 text-lg">
                  Commencez votre recherche dès maintenant, c'est gratuit et sans engagement
                </p>
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                >
                  Lancer une recherche
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 EcoRank. Tous droits réservés.
            </p>
            <p className="text-xs text-muted-foreground max-w-md text-center md:text-right">
              Les scores sont fournis à titre indicatif. Voir notre méthodologie dans la page À propos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
