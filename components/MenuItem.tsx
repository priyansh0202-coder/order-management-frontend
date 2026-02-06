import { Product } from "../types";

interface MenuItemProps {
    item: Product;
    addToCart: (item: Product) => void;
    removeFromCart: (item: Product) => void;
    quantity: number;
}

export default function MenuItem({ item, addToCart, removeFromCart, quantity }: MenuItemProps) {
    return (
        <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
            <div className="relative h-40 w-full overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{item.name}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>

                    {quantity > 0 ? (
                        <div className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-full scale-90 origin-right">
                            <button
                                onClick={() => removeFromCart(item)}
                                className="w-7 h-7 flex items-center justify-center bg-white text-black rounded-full shadow-sm hover:bg-gray-200 transition-colors font-bold text-base focus:outline-none"
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span className="font-bold text-gray-900 w-4 text-center text-sm">{quantity}</span>
                            <button
                                onClick={() => addToCart(item)}
                                className="w-7 h-7 flex items-center justify-center bg-black text-white rounded-full shadow-sm hover:bg-gray-800 transition-colors font-bold text-base focus:outline-none"
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => addToCart(item)}
                            className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors shadow-lg shadow-black/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black active:transform active:scale-95"
                        >
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
