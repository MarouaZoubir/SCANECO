import { Leaf } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center group-hover:scale-110 transition-smooth">
            <Leaf className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-foreground">
            Eco<span className="text-primary">Rank</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={cn(
              "text-sm font-medium transition-smooth hover:text-primary",
              isActive("/") ? "text-primary" : "text-muted-foreground"
            )}
          >
            Accueil
          </Link>
          <Link
            to="/about"
            className={cn(
              "text-sm font-medium transition-smooth hover:text-primary",
              isActive("/about") ? "text-primary" : "text-muted-foreground"
            )}
          >
            À propos
          </Link>
        </div>
      </div>
    </nav>
  );
};
