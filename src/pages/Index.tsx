import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  TrendingUp, 
  Shield, 
  Award,
  ArrowRight,
  Sparkles,
  Leaf,
  Zap,
  Building,
  Users,
  CheckCircle,
  Target,
  BarChart3,
  Lightbulb,
  MapPin,
  Clock
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const Index = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { 
      label: "Fournisseurs évalués", 
      value: "12,847", 
      icon: Building,
    },
    { 
      label: "Score moyen A/B", 
      value: "68%", 
      icon: Award,
    },
    { 
      label: "Données analysées", 
      value: "2.5M+", 
      icon: BarChart3,
    },
    { 
      label: "Utilisateurs actifs", 
      value: "45k+", 
      icon: Users,
    },
  ];

  const sectors = [
    { name: "Textile durable", icon: Leaf, count: "1,234" },
    { name: "Technologies vertes", icon: Zap, count: "892" },
    { name: "Construction écologique", icon: Building, count: "756" },
    { name: "Emballage durable", icon: Shield, count: "543" },
    { name: "Alimentation bio", icon: Leaf, count: "1,087" },
    { name: "Transport vert", icon: TrendingUp, count: "432" },
  ];

  const features = [
    {
      icon: Target,
      title: "Scoring IA Avancé",
      description: "Analyse 50+ critères de durabilité en temps réel",
    },
    {
      icon: Shield,
      title: "Données Vérifiées",
      description: "Certifications et données cross-checkées",
    },
    {
      icon: Sparkles,
      title: "Recommandations Intelligentes",
      description: "Suggestions selon vos besoins spécifiques",
    }
  ];

  const popularSearches = [
    { label: "Textile bio", type: "sector", icon: Leaf },
    { label: "Énergie renouvelable", type: "sector", icon: Zap },
    { label: "Emballage compostable", type: "sector", icon: Shield },
    { label: "Paris", type: "location", icon: MapPin },
    { label: "Lyon", type: "location", icon: MapPin },
  ];

  const recentSearches = [
    "Textile durable France",
    "Fournisseurs énergie verte",
    "Entreprises construction écologique"
  ];

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchQuery("");
  };

  const handleSectorClick = (sector: string) => {
    navigate(`/search?q=${encodeURIComponent(sector)}&sector=true`);
  };

  // Fonction personnalisée pour gérer la recherche depuis l'input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearch(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="relative">
        {/* Overlay pour mode recherche */}
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 hidden" id="search-overlay" />
        
        {/* Hero Section Compacte */}
        <section className="relative bg-gradient-to-br from-primary/5 to-green-50/10 pt-6 pb-10">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-green-400/10 rounded-full blur-2xl" />
          </div>
          
          <div className="container relative px-4 pt-10 pb-6">
            <div className="max-w-4xl mx-auto text-center">
              
              {/* Badge Compact */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg mb-4">
                <Sparkles className="text-primary" size={16} />
                <span className="text-sm font-medium text-primary">
                  Tech Verte • Impact Mesurable
                </span>
              </div>
              
              {/* Titre Principal - Taille augmentée */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                Trouvez des{" "}
                <span className="bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
                  fournisseurs responsables
                </span>
              </h1>
              
              {/* Sous-titre - Taille augmentée */}
              <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                La plateforme de scoring écologique qui combine{" "}
                <span className="font-semibold text-foreground">IA prédictive</span> et{" "}
                <span className="font-semibold text-foreground">données vérifiées</span>
              </p>
            </div>

            {/* Zone de Recherche Centrale */}
            <div ref={searchContainerRef} className="max-w-2xl mx-auto relative z-50">
              <div className="bg-white rounded-2xl shadow-lg border border-border/50 p-2">
                <form onSubmit={handleInputSubmit} className="flex items-center gap-2">
                  <Search className="text-muted-foreground ml-3 flex-shrink-0" size={20} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="Rechercher un fournisseur, secteur, localisation..."
                    className="flex-1 border-0 focus:outline-none focus:ring-0 text-base py-3 px-2" 
                    onFocus={() => {
                      document.getElementById('search-overlay')?.classList.remove('hidden');
                    }}
                    onBlur={() => {
                      setTimeout(() => {
                        document.getElementById('search-overlay')?.classList.add('hidden');
                      }, 200);
                    }}
                  />
                  <Button 
                    type="submit"
                    size="sm"
                    className="bg-primary hover:bg-primary/90 px-6 py-2 text-white text-sm" 
                  >
                    Rechercher
                  </Button>
                </form>
              </div>

              {/* Dropdown Suggestions - Style Google (tailles conservées) */}
              {searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-border/50 z-50 animate-in fade-in">
                  <div className="p-2">
                    {/* Suggestions de recherche */}
                    <div className="mb-2">
                      <div className="flex items-center gap-2 px-3 py-1">
                        <Search size={14} className="text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground">
                          Recherches suggérées
                        </span>
                      </div>
                      {popularSearches
                        .filter(item => 
                          item.label.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .slice(0, 3)
                        .map((item, index) => (
                          <button
                            key={index}
                            onClick={() => handleSearch(item.label)}
                            className="w-full text-left px-3 py-2 rounded hover:bg-accent flex items-center gap-3 group"
                          >
                            <div className={`p-1 rounded ${
                              item.type === 'sector' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                            }`}>
                              <item.icon size={12} />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-medium text-foreground">
                                {item.label}
                              </div>
                              <div className="text-xs text-muted-foreground capitalize">
                                {item.type}
                              </div>
                            </div>
                          </button>
                        ))}
                    </div>

                    {/* Recherches récentes */}
                    <div className="border-t pt-2">
                      <div className="flex items-center gap-2 px-3 py-1">
                        <Clock size={14} className="text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground">
                          Recherches récentes
                        </span>
                      </div>
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(search)}
                          className="w-full text-left px-3 py-2 rounded hover:bg-accent text-sm text-foreground"
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions Rapides - Tailles augmentées */}
            <div className="max-w-2xl mx-auto mt-6">
              <div className="flex flex-wrap justify-center gap-2">
                {popularSearches.slice(0, 4).map((suggestion, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="px-3 py-1.5 text-sm cursor-pointer hover:bg-accent transition-all duration-200"
                    onClick={() => handleSearch(suggestion.label)}
                  >
                    <Search size={12} className="mr-1" />
                    {suggestion.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Trust Indicators - Tailles augmentées */}
            <div className="max-w-2xl mx-auto mt-6">
              <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground"> {/* Taille augmentée */}
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-green-600" />
                  <span>Données certifiées</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-600" />
                  <span>IA transparente</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-600" />
                  <span>Mises à jour quotidiennes</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section - Tailles augmentées */}
        <section className="py-12 bg-gradient-to-r from-primary/5 to-green-50/10">
          <div className="container px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center p-4 rounded-xl bg-white/80 border border-border/30 shadow-sm"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-primary/10 to-green-100 flex items-center justify-center">
                    <stat.icon className="text-primary" size={20} />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1"> {/* Taille augmentée */}
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground"> {/* Taille augmentée */}
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Secteurs Populaires - Tailles augmentées */}
        <section className="py-12">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-foreground mb-3"> {/* Taille augmentée */}
                  Explorer par <span className="text-primary">secteur</span>
                </h2>
                <p className="text-base text-muted-foreground"> {/* Taille augmentée */}
                  Découvrez les fournisseurs les mieux notés dans chaque domaine
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sectors.map((sector, index) => (
                  <Card 
                    key={index}
                    className="group cursor-pointer border border-border/30 hover:border-primary/20 transition-all duration-200 hover:shadow-md"
                    onClick={() => handleSectorClick(sector.name)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-green-100 flex items-center justify-center">
                          <sector.icon className="text-primary" size={18} />
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-semibold text-foreground text-base"> {/* Taille augmentée */}
                            {sector.name}
                          </h3>
                          <p className="text-sm text-muted-foreground"> {/* Taille augmentée */}
                            {sector.count} fournisseurs
                          </p>
                        </div>
                        <ArrowRight 
                          size={16} 
                          className="text-muted-foreground group-hover:text-primary transition-colors" 
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fonctionnalités - Tailles augmentées */}
        <section className="py-12 bg-gradient-to-br from-muted/20 to-primary/5">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-foreground mb-3"> {/* Taille augmentée */}
                  Pourquoi choisir <span className="text-primary">EcoRank</span> ?
                </h2>
                <p className="text-base text-muted-foreground"> {/* Taille augmentée */}
                  Une approche innovante de l'évaluation écologique
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <Card 
                    key={index}
                    className="bg-white/80 border border-border/30 hover:shadow-md transition-all duration-200"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/10 to-green-100 flex items-center justify-center">
                        <feature.icon className="text-primary" size={24} />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2"> {/* Taille augmentée */}
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed"> {/* Taille augmentée */}
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final - Tailles augmentées */}
        <section className="py-12">
          <div className="container px-4">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary to-green-600 text-white shadow-xl border-0">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-4"> {/* Taille augmentée */}
                  Prêt à trouver des fournisseurs responsables ?
                </h2>
                <p className="text-white/90 mb-6 text-base"> {/* Taille augmentée */}
                  Commencez votre recherche dès maintenant
                </p>
                <Button 
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                  onClick={() => navigate('/search')}
                >
                  <Search className="mr-2" size={18} />
                  Lancer une recherche
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer - Tailles augmentées */}
      <footer className="border-t border-border/30 py-6">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-green-600 flex items-center justify-center">
                <Leaf className="text-white" size={16} />
              </div>
              <div>
                <div className="font-bold text-foreground text-sm">EcoRank</div> {/* Taille augmentée */}
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground"> {/* Taille augmentée */}
                © 2025 EcoRank. Données indicatives.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;