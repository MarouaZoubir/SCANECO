import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { ProviderCard } from "@/components/ProviderCard";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  searchSuppliers,
  filterSuppliersByScore,
  filterSuppliersByCity,
  filterSuppliersByCategory,
  getAvailableCities,
  getAvailableCategories,
  transformSupplierForCard,
} from "@/services/suppliersService";

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  // États pour les filtres
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [selectedScoreFilter, setSelectedScoreFilter] = useState("Tous");
  const [selectedCity, setSelectedCity] = useState("Toutes");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [showFilters, setShowFilters] = useState(false);

  // Données des filtres
  const availableCities = ["Toutes", ...getAvailableCities()];
  const availableCategories = ["Toutes", ...getAvailableCategories()];

  // Effet pour charger et filtrer les fournisseurs
  useEffect(() => {
    // 1. Recherche par mots-clés
    let results = searchSuppliers(query);

    // 2. Filtrer par score
    results = filterSuppliersByScore(results, selectedScoreFilter);

    // 3. Filtrer par ville
    results = filterSuppliersByCity(results, selectedCity);

    // 4. Filtrer par catégorie
    results = filterSuppliersByCategory(results, selectedCategory);

    // 5. Transformer pour l'affichage
    const transformed = results.map(transformSupplierForCard);

    setFilteredProviders(transformed);
  }, [query, selectedScoreFilter, selectedCity, selectedCategory]);

  const handleScoreFilterChange = (filter) => {
    setSelectedScoreFilter(filter);
  };

  const resetFilters = () => {
    setSelectedScoreFilter("Tous");
    setSelectedCity("Toutes");
    setSelectedCategory("Toutes");
  };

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
                {filteredProviders.length} fournisseurs trouvés pour "{query}"
              </p>
            )}
            {!query && (
              <p className="text-muted-foreground">
                {filteredProviders.length} fournisseurs tech durables disponibles
              </p>
            )}
          </div>

          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            Filtres
          </Button>
        </div>

        {/* Panneau de filtres avancés */}
        {showFilters && (
          <div className="mb-6 p-4 bg-muted/30 rounded-lg border animate-fade-in">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Ville</label>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes les villes" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Catégorie</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes les catégories" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  onClick={resetFilters}
                  className="w-full"
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Filtres rapides par score */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["Tous", "Excellent (A)", "Bon (B)", "Moyen (C)", "À améliorer (D)"].map((filter) => (
            <Button
              key={filter}
              variant={filter === selectedScoreFilter ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
              onClick={() => handleScoreFilterChange(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Liste des résultats */}
        {filteredProviders.length > 0 ? (
          <div className="grid gap-4 animate-fade-in">
            {filteredProviders.map((provider, index) => (
              <div
                key={provider.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProviderCard {...provider} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">
              Aucun fournisseur trouvé avec ces critères
            </p>
            <Button onClick={resetFilters}>
              Réinitialiser les filtres
            </Button>
          </div>
        )}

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
