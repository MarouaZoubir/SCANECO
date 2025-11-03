import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { ProviderCard } from "@/components/ProviderCard";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock data - sera remplacé par de vraies données API
const mockProviders = [
  {
    id: "1",
    name: "GreenTech Solutions",
    sector: "Technologies vertes",
    location: "Paris, France",
    score: 87,
    description: "Leader français des solutions d'énergie renouvelable pour entreprises",
  },
  {
    id: "2",
    name: "EcoTextile France",
    sector: "Textile durable",
    location: "Lyon, France",
    score: 72,
    description: "Production de textiles biologiques et recyclés certifiés GOTS",
  },
  {
    id: "3",
    name: "BioEmballage Pro",
    sector: "Emballage",
    location: "Bordeaux, France",
    score: 65,
    description: "Emballages biodégradables et compostables pour l'industrie alimentaire",
  },
  {
    id: "4",
    name: "NaturalBuild",
    sector: "Construction",
    location: "Nantes, France",
    score: 79,
    description: "Matériaux de construction écologiques et biosourcés",
  },
  {
    id: "5",
    name: "CleanLogistics",
    sector: "Transport et Logistique",
    location: "Marseille, France",
    score: 56,
    description: "Solutions de transport à faible empreinte carbone",
  },
];

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container px-4 py-8">
        {/* Section de recherche */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* En-tête des résultats */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Résultats de recherche
            </h1>
            {query && (
              <p className="text-muted-foreground">
                {mockProviders.length} fournisseurs trouvés pour "{query}"
              </p>
            )}
          </div>

          <Button variant="outline" className="gap-2">
            <SlidersHorizontal size={18} />
            Filtres
          </Button>
        </div>

        {/* Filtres rapides */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["Tous", "Excellent (A)", "Bon (B)", "Moyen (C)", "À améliorer (D)"].map((filter) => (
            <Button
              key={filter}
              variant={filter === "Tous" ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Liste des résultats */}
        <div className="grid gap-4 animate-fade-in">
          {mockProviders.map((provider, index) => (
            <div
              key={provider.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProviderCard {...provider} />
            </div>
          ))}
        </div>

        {/* Message d'information */}
        <div className="mt-12 p-6 bg-accent/10 border border-accent/30 rounded-lg">
          <p className="text-sm text-foreground">
            <strong>Note importante :</strong> EcoRank fournit des estimations automatiques à 
            titre indicatif, basées sur des données publiques et des avis vérifiés. Les 
            entreprises peuvent demander une vérification à tout moment.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Search;
