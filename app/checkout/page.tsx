"use client";
import { useState } from "react";
import { api } from "../../lib/api";
import { useRouter } from "next/navigation";
import { Customer, CartItem } from "../../types";

export default function Checkout() {
    const [form, setForm] = useState<Customer>({
        name: "",
        address: "",
        phone: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!form.name || !form.address || !form.phone) {
            setError("Please fill in all fields");
            return;
        }

        setLoading(true);
        try {
            const items: CartItem[] = JSON.parse(localStorage.cart || "[]");
            if (items.length === 0) {
                setError("Your cart is empty");
                setLoading(false);
                return;
            }

            const res = await api.post("/orders", {
                customer: form,
                items
            });
            localStorage.removeItem("cart"); // Clear cart after order
            router.push(`/order/${res.data.id}`);
        } catch (err) {
            setError("Failed to place order. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
                <div className="bg-orange-50 p-8 border-b border-orange-100/50">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
                    <p className="text-gray-600">Please enter your delivery details below.</p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                            <input
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Address</label>
                            <textarea
                                value={form.address}
                                onChange={e => setForm({ ...form, address: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none min-h-[100px] resize-y"
                                placeholder="123 Foodie Street, Apt 4B"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                            <input
                                value={form.phone}
                                onChange={e => setForm({ ...form, phone: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none"
                                placeholder="+91 98765 43210"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg transition-all transform active:scale-[0.98] ${loading
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-orange-600 hover:bg-orange-700 shadow-orange-600/20"
                                }`}
                        >
                            {loading ? "Placing Order..." : "Confirm & Pay"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
