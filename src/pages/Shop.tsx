import { useState, useMemo } from "react";
import { Link } from "wouter";
import { ArrowUpDown } from "lucide-react";
import { products } from "@/data/products";
import { useCart, type Product } from "@/context/CartContext";

const CATEGORIES = [
  { label: "SHOW ALL", count: 9 },
  { label: "BATH & BODY", count: 27 },
  { label: "TONICS", count: 8 },
  { label: "SKINCARE", count: 37 },
  { label: "SUPERBLENDS AND POWDERS", count: 24 },
  { label: "REFILLS", count: 5 },
  { label: "AURA MISTS", count: 10 },
];

export function Shop() {
  const { addToCart, openCheckout } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("SHOW ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "SHOW ALL") return products;
    return products.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [selectedCategory]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111110]">
      {/* Editorial Catalog Container matching IKKARI design */}
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16 pt-12 pb-24">
        {/* Page Title */}
        <div className="text-center pt-8 pb-10">
          <h1
            className="font-serif text-[42px] sm:text-[54px] lg:text-[62px] font-normal tracking-tight text-[#111110]"
            style={{ fontFamily: "Aquilaf, serif" }}
          >
            Catalog
          </h1>
        </div>

        {/* Filter Navigation Bar */}
        <div className="border-b border-[#E5E2DA] pb-3 mb-12">
          <div className="flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-6 sm:gap-8">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => setSelectedCategory(cat.label)}
                    className={`relative whitespace-nowrap text-[11px] font-medium tracking-[0.08em] uppercase transition-colors pb-3 flex items-start gap-1 ${
                      isActive
                        ? "text-[#111110] border-b-2 border-[#111110]"
                        : "text-[#88857F] hover:text-[#111110]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[8px] opacity-60 font-mono -mt-0.5">
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="hidden sm:flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#88857F] hover:text-[#111110] pb-3"
            >
              <ArrowUpDown className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* 3-Column Minimal Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col">
              {/* Product Badge above the frame */}
              <div className="h-6 mb-2">
                {product.badge && (
                  <span className="text-[10px] tracking-[0.14em] uppercase text-[#66635D] font-medium font-sans">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Minimal Clean Gray Frame */}
              <Link href={`/product/${product.id}`} className="block">
                <div className="relative aspect-square w-full bg-[#EAE8E2]/60 overflow-hidden flex items-center justify-center p-8 transition-colors duration-500 group-hover:bg-[#EAE8E2]/90">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-[82%] max-w-[82%] object-contain drop-shadow-md transition-transform duration-700 ease-editorial group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </Link>

              {/* Caption Bar underneath: Title on left, Price on right */}
              <div className="mt-4 flex items-baseline justify-between gap-4 text-[#111110]">
                <Link
                  href={`/product/${product.id}`}
                  className="text-[12px] uppercase tracking-[0.08em] font-medium hover:underline underline-offset-4"
                >
                  {product.name}
                </Link>
                <span className="font-mono text-[13px] tracking-tight whitespace-nowrap">
                  {product.price} $
                </span>
              </div>

              {/* Quick actions on hover / mobile touch */}
              <div className="mt-2 flex items-center gap-3 pt-2 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  type="button"
                  onClick={() => addToCart(product, 1)}
                  className="text-[10px] uppercase tracking-wider text-[#77746E] hover:text-[#111110] underline underline-offset-4"
                >
                  Add to Bag
                </button>
                <span className="text-[#CCC] text-xs">·</span>
                <button
                  type="button"
                  onClick={() => openCheckout(product)}
                  className="text-[10px] uppercase tracking-wider text-[#111110] hover:opacity-70 font-medium"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Pagination footer matching IKKARI design */}
        <div className="mt-24 pt-12 border-t border-[#E5E2DA] flex justify-center">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#77746E]">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`px-1.5 py-0.5 transition-colors ${
                  currentPage === num
                    ? "text-[#111110] underline underline-offset-4 font-semibold"
                    : "hover:text-[#111110]"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;
