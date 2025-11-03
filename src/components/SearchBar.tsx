import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  size?: "default" | "lg";
}

export const SearchBar = ({ 
  onSearch, 
  placeholder = "Rechercher un fournisseur, secteur, localisation...",
  size = "default" 
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (onSearch) {
        onSearch(query);
      } else {
        navigate(`/search?q=${encodeURIComponent(query)}`);
      }
    }
  };

  const inputSize = size === "lg" ? "h-14 text-lg" : "h-12";

  return (
    <form onSubmit={handleSearch} className="w-full max-w-3xl mx-auto">
      <div className="relative flex items-center gap-2 shadow-elevated rounded-xl bg-white p-2">
        <Search className="absolute left-5 text-muted-foreground" size={20} />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "flex-1 pl-12 pr-4 border-0 focus-visible:ring-0 focus-visible:ring-offset-0",
            inputSize
          )}
        />
        <Button 
          type="submit" 
          className="bg-primary hover:bg-primary/90 px-8 transition-smooth"
          size={size === "lg" ? "lg" : "default"}
        >
          Rechercher
        </Button>
      </div>
    </form>
  );
};

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
