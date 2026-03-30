import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { Product } from "../backend.d";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cartItems: Product[];
  onRemoveItem: (id: bigint) => void;
  onClearCart: () => void;
  isClearing?: boolean;
}

export function CartDrawer({
  open,
  onOpenChange,
  cartItems,
  onRemoveItem,
  onClearCart,
  isClearing,
}: CartDrawerProps) {
  const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);
  const totalFormatted = (total / 100).toFixed(2);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-0 flex flex-col bg-background"
        data-ocid="cart.sheet"
      >
        <SheetHeader className="px-6 py-4 border-b border-border bg-navy text-white">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-white font-bold uppercase tracking-wide flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Your Cart
              {cartItems.length > 0 && (
                <span className="bg-orange text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </SheetTitle>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-white/70 hover:text-white transition-colors"
              data-ocid="cart.close_button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground p-8"
            data-ocid="cart.empty_state"
          >
            <ShoppingBag className="w-16 h-16 opacity-20" />
            <p className="font-semibold text-lg">Your cart is empty</p>
            <p className="text-sm text-center">Add some gear to get started!</p>
            <Button
              onClick={() => onOpenChange(false)}
              className="bg-orange hover:bg-orange/90 text-white uppercase tracking-wide font-bold mt-2"
              data-ocid="cart.primary_button"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="py-4 space-y-4">
                {cartItems.map((item, idx) => (
                  <div
                    key={`${String(item.id)}-${idx}`}
                    className="flex gap-4 items-start"
                    data-ocid={`cart.item.${idx + 1}`}
                  >
                    <div className="w-16 h-16 rounded-md bg-card flex items-center justify-center text-2xl flex-shrink-0">
                      🏅
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {item.category}
                      </p>
                      <p className="font-bold text-orange mt-1">
                        ${(Number(item.price) / 100).toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors mt-1 flex-shrink-0"
                      aria-label="Remove item"
                      data-ocid={`cart.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="px-6 py-4 border-t border-border bg-background">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground text-sm">Subtotal</span>
                <span className="font-extrabold text-xl text-foreground">
                  ${totalFormatted}
                </span>
              </div>

              <Button
                className="w-full bg-orange hover:bg-orange/90 text-white uppercase font-bold tracking-wide h-12 text-sm rounded"
                data-ocid="cart.confirm_button"
              >
                Proceed to Checkout
              </Button>

              <button
                type="button"
                onClick={onClearCart}
                disabled={isClearing}
                className="w-full mt-2 text-xs text-muted-foreground hover:text-destructive transition-colors py-2 uppercase tracking-wide"
                data-ocid="cart.delete_button"
              >
                {isClearing ? "Clearing..." : "Clear Cart"}
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
