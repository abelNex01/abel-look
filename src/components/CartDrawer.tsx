import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, totalPrice, openCheckout } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[140] overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md border-l border-ink/15 bg-paper p-6 sm:p-8 flex flex-col justify-between shadow-2xl animate-menu-in">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between border-b border-ink/10 pb-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-ink" />
                <span className="font-serif text-xl font-light text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Your Shopping Bag
                </span>
                <span className="ml-1 text-xs text-muted">
                  ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-1.5 text-ink/50 hover:text-ink transition-colors"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List */}
            {cart.length === 0 ? (
              <div className="py-20 text-center">
                <ShoppingBag className="mx-auto h-10 w-10 stroke-[1.2] text-ink/30 mb-3" />
                <p className="font-serif text-lg text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Your bag is currently empty
                </p>
                <p className="mt-1 text-xs text-muted">
                  Explore our curated beauty supplies and bridal essentials.
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="mt-6 inline-flex border border-ink px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-paper transition-all"
                >
                  Browse Atelier Shop
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-5 max-h-[55vh] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 border-b border-ink/10 pb-4 items-center"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden border border-ink/10 bg-stone">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="truncate text-xs font-medium text-ink">
                        {item.product.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] font-mono text-ink/70">
                        ${item.product.price} CAD
                      </p>

                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center border border-ink/20">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-ink/60 hover:text-ink hover:bg-sand/60 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-mono">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-ink/60 hover:text-ink hover:bg-sand/60 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[10px] uppercase text-muted hover:text-red-700 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Checkout CTA */}
          {cart.length > 0 && (
            <div className="border-t border-ink/10 pt-6">
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-muted">Subtotal</span>
                <span className="font-serif text-xl font-medium text-ink">
                  ${totalPrice} <span className="text-xs font-sans text-muted">CAD</span>
                </span>
              </div>
              <p className="text-[10px] text-muted mb-4">
                Taxes and standard Canada shipping calculated at checkout.
              </p>
              <button
                type="button"
                onClick={() => openCheckout()}
                className="flex w-full items-center justify-center gap-2 border border-ink bg-ink text-paper py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-transparent hover:text-ink"
              >
                Proceed to Checkout <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

