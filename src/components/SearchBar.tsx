import { Search, Filter, X, MapPin, Building, TrendingUp, Clock, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, useRef, type FocusEvent } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  size?: "default" | "lg" | "xl";
  variant?: "default" | "minimal" | "hero";
  showSuggestions?: boolean;
  showFilters?: boolean;
  autoFocus?: boolean;
  className?: string;
  // Ajoutez ces nouvelles props :
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
}
interface SearchSuggestion {
  label: string;
  value: string;
  type: "sector" | "location" | "recent" | "trending";
  icon?: JSX.Element;
}

export const SearchBar = ({ 
  onSearch, 
  placeholder = "Rechercher un fournisseur, secteur, localisation...",
  size = "default",
  variant = "default",
  showSuggestions = true,
  showFilters = true,
  autoFocus = false,
  className,
  onFocus,
  onBlur
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestionsPanel, setShowSuggestionsPanel] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);

  // Suggestions de recherche intelligentes
  const searchSuggestions: SearchSuggestion[] = [
    // Secteurs populaires
    { label: "Textile durable", value: "textile durable", type: "sector", icon: <Sparkles className="w-4 h-4" /> },
    { label: "Énergie renouvelable", value: "énergie renouvelable", type: "sector", icon: <TrendingUp className="w-4 h-4" /> },
    { label: "Alimentation bio", value: "alimentation biologique", type: "sector", icon: <Building className="w-4 h-4" /> },
    { label: "Construction écologique", value: "construction écologique", type: "sector", icon: <Building className="w-4 h-4" /> },
    
    // Localisations
    { label: "Paris", value: "Paris", type: "location", icon: <MapPin className="w-4 h-4" /> },
    { label: "Lyon", value: "Lyon", type: "location", icon: <MapPin className="w-4 h-4" /> },
    { label: "Bordeaux", value: "Bordeaux", type: "location", icon: <MapPin className="w-4 h-4" /> },
    
    // Recherches tendances
    { label: "Électricité verte", value: "électricité verte", type: "trending", icon: <TrendingUp className="w-4 h-4" /> },
    { label: "Mobilité durable", value: "mobilité durable", type: "trending", icon: <Sparkles className="w-4 h-4" /> },
  ];

  // Filtres disponibles
  const availableFilters = [
    "Score A+",
    "Local France",
    "Certifié Bio",
    "Économie circulaire",
    "Zero déchet"
  ];

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setShowSuggestionsPanel(false);
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  const performSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query;
    if (finalQuery.trim()) {
      const filtersParam = activeFilters.length > 0 ? `&filters=${activeFilters.join(',')}` : '';
      if (onSearch) {
        onSearch(finalQuery);
      } else {
        navigate(`/search?q=${encodeURIComponent(finalQuery)}${filtersParam}`);
      }
      setShowSuggestionsPanel(false);
      setIsFocused(false);
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.value);
    performSearch(suggestion.value);
  };

  const handleFilterToggle = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const removeFilter = (filter: string) => {
    setActiveFilters(prev => prev.filter(f => f !== filter));
  };

  const clearAll = () => {
    setQuery("");
    setActiveFilters([]);
    inputRef.current?.focus();
  };

  const getFilteredSuggestions = () => {
    if (!query) return searchSuggestions;
    
    return searchSuggestions.filter(suggestion =>
      suggestion.label.toLowerCase().includes(query.toLowerCase()) ||
      suggestion.value.toLowerCase().includes(query.toLowerCase())
    );
  };

  const inputSize = {
    default: "h-12 text-base",
    lg: "h-14 text-lg",
    xl: "h-16 text-xl"
  }[size];

  const buttonSize = {
    default: "default",
    lg: "lg",
    xl: "lg"
  }[size];

  // Variant: Hero - Pour les pages d'accueil
  if (variant === "hero") {
    return (
      <div className={cn("w-full max-w-4xl mx-auto", className)} ref={searchBarRef}>
        {/* Badges de filtres actifs */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {activeFilters.map(filter => (
              <Badge key={filter} variant="secondary" className="pl-3 pr-2 py-1">
                {filter}
                <button
                  onClick={() => removeFilter(filter)}
                  className="ml-2 hover:bg-accent rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="h-6 px-2 text-xs"
            >
              Tout effacer
            </Button>
          </div>
        )}

        <form onSubmit={handleSearch}>
          <div className={cn(
            "relative flex items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-sm border-2 transition-all duration-300 shadow-2xl hover:shadow-3xl",
            isFocused ? "border-primary shadow-3xl scale-105" : "border-border/50",
            showFilters ? "p-3" : "p-2"
          )}>
            {/* Icône de recherche */}
            <Search className={cn(
              "text-muted-foreground transition-colors duration-300 flex-shrink-0",
              isFocused ? "text-primary" : "text-muted-foreground",
              size === "xl" ? "w-6 h-6 ml-4" : "w-5 h-5 ml-3"
            )} />

            {/* Champ de recherche */}
            <Input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={(e) => {
                setIsFocused(true);
                setShowSuggestionsPanel(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                setShowSuggestionsPanel(false);
                onBlur?.(e);
              }}
              placeholder={placeholder}
              className={cn(
                "flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder-muted-foreground bg-transparent",
                inputSize,
                size === "xl" ? "px-4 text-lg" : "px-3"
              )}
            />

            {/* Filtres rapides */}
            {showFilters && (
              <div className="flex items-center gap-2 border-l border-border/50 pl-3">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-1">
                  {availableFilters.slice(0, 3).map(filter => (
                    <Badge
                      key={filter}
                      variant={activeFilters.includes(filter) ? "default" : "outline"}
                      className={cn(
                        "cursor-pointer transition-all duration-200 text-xs",
                        activeFilters.includes(filter) 
                          ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                          : "hover:bg-accent"
                      )}
                      onClick={() => handleFilterToggle(filter)}
                    >
                      {filter}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Bouton de recherche */}
            <Button 
              type="submit" 
              className={cn(
                "bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90 transition-all duration-300 shadow-lg hover:shadow-xl",
                size === "xl" ? "px-8 py-6 text-base" : "px-6",
                buttonSize
              )}
            >
              <Search className="w-4 h-4 mr-2" />
              Rechercher
            </Button>
          </div>
        </form>

        {/* Panel de suggestions */}
        {showSuggestions && showSuggestionsPanel && isFocused && (
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-full max-w-2xl bg-popover/95 backdrop-blur-lg border border-border rounded-2xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-4">
            <div className="p-4">
              {/* Suggestions filtrées */}
              {getFilteredSuggestions().length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Suggestions
                  </h3>
                  <div className="space-y-2">
                    {getFilteredSuggestions().map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left p-3 rounded-xl hover:bg-accent transition-all duration-200 flex items-center gap-3 group"
                      >
                        <div className={cn(
                          "p-2 rounded-lg",
                          suggestion.type === "sector" && "bg-blue-100 text-blue-600",
                          suggestion.type === "location" && "bg-green-100 text-green-600",
                          suggestion.type === "trending" && "bg-amber-100 text-amber-600"
                        )}>
                          {suggestion.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-foreground group-hover:text-primary">
                            {suggestion.label}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {suggestion.type === "sector" && "Secteur d'activité"}
                            {suggestion.type === "location" && "Localisation"}
                            {suggestion.type === "trending" && "Tendance"}
                          </div>
                        </div>
                        <Search className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Filtres avancés */}
              {showFilters && (
                <div className="pt-4 border-t border-border/50">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filtres avancés
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {availableFilters.map(filter => (
                      <Badge
                        key={filter}
                        variant={activeFilters.includes(filter) ? "default" : "outline"}
                        className={cn(
                          "cursor-pointer transition-all duration-200",
                          activeFilters.includes(filter) 
                            ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                            : "hover:bg-accent"
                        )}
                        onClick={() => handleFilterToggle(filter)}
                      >
                        {filter}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Variant: Minimal - Pour les headers et espaces restreints
  if (variant === "minimal") {
    return (
      <div className={cn("w-full max-w-md", className)} ref={searchBarRef}>
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={(e) => {
                setIsFocused(true);
                setShowSuggestionsPanel(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                setShowSuggestionsPanel(false);
                onBlur?.(e);
              }}
              placeholder={placeholder}
              className={cn(
                "pl-10 pr-4 bg-background/50 backdrop-blur-sm border-border/50",
                inputSize
              )}
            />
          </div>
        </form>
      </div>
    );
  }

  // Variant: Default - Version équilibrée
  return (
    <div className={cn("w-full max-w-2xl", className)} ref={searchBarRef}>
      <form onSubmit={handleSearch}>
        <div className={cn(
          "relative flex items-center gap-2 rounded-xl bg-background border border-border shadow-sm transition-all duration-300",
          isFocused && "ring-2 ring-primary/20 border-primary",
          showFilters ? "p-2" : "pr-2"
        )}>
          <Search className={cn(
            "text-muted-foreground transition-colors duration-300 flex-shrink-0 ml-3",
            isFocused ? "text-primary" : "text-muted-foreground",
            size === "lg" ? "w-5 h-5" : "w-4 h-4"
          )} />

          <Input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={(e) => {
              setIsFocused(true);
              setShowSuggestionsPanel(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              setShowSuggestionsPanel(false);
              onBlur?.(e);
            }}
            placeholder={placeholder}
            className={cn(
              "flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent",
              inputSize
            )}
          />

          {query && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="h-8 w-8 p-0 hover:bg-accent"
            >
              <X className="w-4 h-4" />
            </Button>
          )}

          <Button 
            type="submit" 
            size={
              ["default", "sm", "lg", "icon"].includes(buttonSize)
                ? (buttonSize as "default" | "sm" | "lg" | "icon")
                : "default"
            }
            className="bg-primary hover:bg-primary/90 transition-colors"
          >
            <Search className="w-4 h-4 mr-2" />
            Rechercher
          </Button>
        </div>
      </form>

      {/* Suggestions pour le variant default */}
      {showSuggestions && showSuggestionsPanel && isFocused && getFilteredSuggestions().length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-popover border border-border rounded-lg shadow-lg z-50 animate-in fade-in">
          <div className="p-2">
            {getFilteredSuggestions().slice(0, 5).map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left p-2 rounded-md hover:bg-accent transition-colors flex items-center gap-3 text-sm"
              >
                {suggestion.icon}
                <span>{suggestion.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};