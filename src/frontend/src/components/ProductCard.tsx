import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";

export interface ProductCardData {
  id: bigint;
  name: string;
  description: string;
  category: string;
  price: bigint;
  image?: string;
  rating?: number;
  index?: number;
}

interface ProductCardProps {
  product: ProductCardData;
  onAddToCart: (id: bigint) => void;
  isAdding?: boolean;
  ocid?: string;
}

const STAR_KEYS = ["star-1", "star-2", "star-3", "star-4", "star-5"] as const;

export function ProductCard({
  product,
  onAddToCart,
  isAdding,
  ocid,
}: ProductCardProps) {
  const [wished, setWished] = useState(false);
  const price = (Number(product.price) / 100).toFixed(2);
  const rating = product.rating ?? 4.5;
  const stars = Math.round(rating);

  return (
    <div
      className="group bg-card rounded-lg overflow-hidden shadow-xs hover:shadow-product transition-shadow duration-300"
      data-ocid={ocid}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-muted aspect-square">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {getCategoryEmoji(product.category)}
          </div>
        )}

        {/* Index badge */}
        {product.index !== undefined && (
          <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-orange text-white text-xs font-bold flex items-center justify-center">
            {product.index}
          </div>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => setWished((w) => !w)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-xs transition-all hover:scale-110"
          aria-label="Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wished ? "fill-red-500 text-red-500" : "text-muted-foreground"
            }`}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <Badge
          variant="secondary"
          className="text-xs uppercase tracking-wider mb-2 bg-primary/10 text-primary border-0"
        >
          {product.category}
        </Badge>

        <h3 className="font-bold text-foreground text-sm leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-3">
          {STAR_KEYS.map((key, i) => (
            <Star
              key={key}
              className={`w-3 h-3 ${
                i < stars ? "fill-star text-star" : "text-border"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{rating}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-extrabold text-foreground">
            ${price}
          </span>
          <Button
            size="sm"
            className="bg-orange hover:bg-orange/90 text-white text-xs uppercase tracking-wide font-bold px-3 h-8 rounded"
            onClick={() => onAddToCart(product.id)}
            disabled={isAdding}
            data-ocid={ocid ? `${ocid}.button` : undefined}
          >
            <ShoppingCart className="w-3 h-3 mr-1" />
            {isAdding ? "Adding..." : "Add"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    running: "👟",
    basketball: "🏀",
    football: "⚽",
    tennis: "🎾",
    swimming: "🏊",
    cycling: "🚴",
    apparel: "👕",
    equipment: "🏋️",
    accessories: "🎽",
  };
  return map[category.toLowerCase()] ?? "🏅";
}
