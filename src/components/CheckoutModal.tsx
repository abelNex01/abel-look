import { useState, type FormEvent } from "react";
import { X, CheckCircle2, ShieldCheck, Lock, CreditCard, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CheckoutModal() {
  const { isCheckoutOpen, closeCheckout, cart, activeCheckoutItem, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Calgary");
  const [postalCode, setPostalCode] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isCheckoutOpen) return null;

  // Items to checkout: either the direct product or whole cart
  const checkoutItems = activeCheckoutItem
    ? [{ product: activeCheckoutItem, quantity: 1 }]
    : cart;

  const subtotal = checkoutItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  const handlePay = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      if (!activeCheckoutItem) {
        clearCart();
      }
    }, 1200);
  };

  const handleClose = () => {
    setIsSuccess(false);
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/75 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl border border-ink/20 bg-paper p-6 sm:p-10 shadow-2xl z-10 my-8">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-5 top-5 p-2 text-ink/50 hover:text-ink transition-colors"
          aria-label="Close checkout"
        >
          <X className="h-5 w-5" />
        </button>

        {isSuccess ? (
          <div className="py-12 text-center animate-page-in">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
              <CheckCircle2 className="h-7 w-7 stroke-[1.5]" />
            </div>
            <h2 className="font-serif text-3xl font-light text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
              Order Confirmed
            </h2>
            <p className="mt-2 text-xs text-muted max-w-sm mx-auto">
              Thank you, {fullName || "valued client"}. We have sent your order confirmation receipt to{" "}
              <strong className="text-ink">{email || "your email"}</strong>.
            </p>
            <div className="mt-6 border-t border-ink/10 pt-6 max-w-xs mx-auto text-xs text-ink/70">
              <p>Tracking number will be emailed once shipped from our Calgary studio.</p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 border border-ink bg-ink text-paper px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-transparent hover:text-ink transition-all"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div>
            <div className="border-b border-ink/10 pb-5 mb-6">
              <span className="text-[9px] uppercase tracking-widest text-ink/50 font-medium">
                Abel Look Atelier Boutique
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-ink mt-1" style={{ fontFamily: "Aquilaf, serif" }}>
                Seamless Checkout
              </h2>
            </div>

            {/* Order summary mini drawer */}
            <div className="mb-6 rounded-lg border border-ink/10 bg-sand/40 p-4">
              <p className="text-[10px] uppercase tracking-wide text-ink/50 font-medium mb-3">
                Order Summary ({checkoutItems.length} {checkoutItems.length === 1 ? "item" : "items"})
              </p>
              <div className="space-y-2.5 max-h-36 overflow-y-auto pr-1">
                {checkoutItems.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between text-xs">
                    <span className="truncate max-w-[280px] text-ink font-medium">
                      {item.product.name} <span className="text-muted font-normal">× {item.quantity}</span>
                    </span>
                    <span className="text-ink font-mono">${item.product.price * item.quantity} CAD</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-ink/10 flex items-center justify-between text-xs">
                <span className="text-muted">
                  Shipping: {shipping === 0 ? "Free standard Canada shipping" : `$${shipping} CAD`}
                </span>
                <span className="font-semibold text-ink font-mono text-sm">Total: ${total} CAD</span>
              </div>
            </div>

            {/* Payment Form */}
            <form onSubmit={handlePay} className="space-y-5">
              {/* Shipping info */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-ink/50 font-medium mb-2.5">
                  1. Shipping Information
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none sm:col-span-2"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Postal Code (e.g. T2P 1J9)"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment info */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-[10px] uppercase tracking-widest text-ink/50 font-medium">
                    2. Payment Method
                  </p>
                  <span className="flex items-center gap-1 text-[10px] text-muted">
                    <Lock className="h-3 w-3" /> 256-bit Encrypted
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="Card Number (•••• •••• •••• ••••)"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none sm:col-span-3"
                  />
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="border-b border-ink/20 bg-transparent py-2 text-xs text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none"
                  />
                  <div className="flex items-center justify-end text-muted gap-2 text-xs">
                    <CreditCard className="h-4 w-4" />
                    <span>Visa / MC / Amex</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-[11px] text-muted">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Satisfaction &amp; Authenticity Guaranteed
                </span>

                <button
                  type="submit"
                  disabled={isProcessing || checkoutItems.length === 0}
                  className="w-full sm:w-auto border border-ink bg-ink text-paper px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-transparent hover:text-ink disabled:opacity-50"
                >
                  {isProcessing ? "Authorizing Payment..." : `Pay $${total} CAD`}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

