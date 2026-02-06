"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import MenuItem from "../components/MenuItem";
import Cart from "../components/Cart";
import { useRouter } from "next/navigation";
import { Product, CartItem } from "../types";

export default function Home() {
  const [menu, setMenu] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();


  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    api.get<Product[]>("/menu").then(res => setMenu(res.data));
  }, []);

  const addToCart = (item: Product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      return exists
        ? prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (item: Product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists && exists.qty > 1) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i);
      }
      return prev.filter(i => i.id !== item.id);
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-2">
      <section className="mb-12 text-center py-16 bg-orange-50 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-50"></div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Craving something <span className="text-orange-600">delicious?</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Order your favorites from our curated menu and get them delivered hot and fresh to your doorstep.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Our Menu</h2>
            <span className="bg-gray-100 px-4 py-1.5 rounded-full text-sm font-semibold text-gray-600">{menu.length} items</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map(item => {
              const cartItem = cart.find(i => i.id === item.id);
              return (
                <MenuItem
                  key={item.id}
                  item={item}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                  quantity={cartItem ? cartItem.qty : 0}
                />
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1">
          <Cart cart={cart} checkout={() => router.push("/checkout")} />
        </div>
      </div>
    </div>
  );
}
