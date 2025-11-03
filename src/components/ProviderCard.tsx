import { ArrowRight, MapPin, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreBadge } from "./ScoreBadge";
import { useNavigate } from "react-router-dom";

interface ProviderCardProps {
  id: string;
  name: string;
  sector: string;
  location: string;
  score: number;
  description?: string;
}

export const ProviderCard = ({
  id,
  name,
  sector,
  location,
  score,
  description,
}: ProviderCardProps) => {
  const navigate = useNavigate();

  return (
    <Card 
      className="gradient-card shadow-card hover:shadow-elevated transition-smooth cursor-pointer group"
      onClick={() => navigate(`/provider/${id}`)}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-smooth">
                {name}
              </h3>
              {description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {description}
                </p>
              )}
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Tag size={16} className="text-primary" />
                <span>{sector}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={16} className="text-primary" />
                <span>{location}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <ScoreBadge score={score} size="sm" showLabel={false} />
            <span className="text-xs font-medium text-muted-foreground">
              Score EcoRank
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Voir la fiche détaillée
          </span>
          <ArrowRight 
            size={20} 
            className="text-primary group-hover:translate-x-1 transition-smooth" 
          />
        </div>
      </CardContent>
    </Card>
  );
};
