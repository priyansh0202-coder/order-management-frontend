import { CartItem } from "../types";

interface CartProps {
    cart: CartItem[];
    checkout: () => void;
}

export default function Cart({ cart, checkout }: CartProps) {
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-24 h-fit">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                </div>
                <h2 className="font-bold text-xl text-gray-900">Your Order</h2>
            </div>

            {cart.length === 0 ? (
                <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                    <p>Your cart is empty</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
                                <div className="grow">
                                    <p className="font-semibold text-gray-900 text-sm leading-tight">{item.name}</p>
                                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mt-0.5">Qty: {item.qty}</p>
                                </div>
                                <div className="text-right">
                                    <span className="font-bold text-gray-900 text-sm">₹{item.price * item.qty}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-5 border-t border-gray-100 bg-white">
                        <div className="flex justify-between items-center mb-5">
                            <div>
                                <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Total Amount</span>
                                <p className="text-2xl font-black text-gray-900 leading-none mt-1">₹{total}</p>
                            </div>
                        </div>
                        <button
                            onClick={checkout}
                            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-bold transition-all shadow-xl shadow-orange-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            Checkout Now
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
