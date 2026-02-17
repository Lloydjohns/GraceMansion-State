import { Link } from "react-router-dom";
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  id: string;
  image: string;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  featured?: boolean;
}

export function PropertyCard({
  id,
  image,
  title,
  location,
  price,
  bedrooms,
  bathrooms,
  sqft,
  type,
  featured = false,
}: PropertyCardProps) {
  return (
    <Link
      to={`/properties/${id}`}
      className={cn(
        "group block bg-card rounded-sm overflow-hidden shadow-elegant transition-elegant hover:shadow-lg",
        featured && "lg:col-span-2 lg:row-span-2"
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-elegant group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-100 transition-elegant" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-gold text-accent-foreground text-xs font-semibold uppercase tracking-wide rounded-sm">
            {type}
          </span>
          {featured && (
            <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wide rounded-sm">
              Featured
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            // Handle favorite
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-elegant hover:bg-gold hover:text-accent-foreground"
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
          <MapPin size={14} className="text-gold" />
          <span>{location}</span>
        </div>
        
        <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-gold transition-elegant">
          {title}
        </h3>

        <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
          <div className="flex items-center gap-1">
            <Bed size={16} />
            <span>{bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={16} />
            <span>{bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={16} />
            <span>{sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="font-display text-2xl font-bold text-foreground">
            {price}
          </span>
          <span className="text-sm text-gold font-medium group-hover:underline">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
