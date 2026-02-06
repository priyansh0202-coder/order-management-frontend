"use client";
import { useEffect, useState, use } from "react";
import { api } from "../../../lib/api";
import { Order as OrderType } from "../../../types";

export default function Order({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [order, setOrder] = useState<OrderType | null>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            api.get(`/orders/${id}`).then(res => setOrder(res.data));
        }, 2000);
        return () => clearInterval(interval);
    }, [id]);

    if (!order) return (
        <div className="min-h-[50vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
    );

    const steps = ["Order Received", "Preparing", "Out for Delivery"];
    const currentStepIndex = steps.indexOf(order.status);
    // If status is not in steps (e.g. Delivered or unknown), generic handling or map it.
    // Assuming backend only sends these 3 for now, but good to be safe.

    return (
        <div className="max-w-3xl mx-auto p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <div className="bg-orange-600 p-8 text-center text-white">
                    <h1 className="text-3xl font-bold mb-2">Order Status</h1>
                    <p className="opacity-90">Order ID: #{order.id}</p>
                </div>

                <div className="p-8">
                    {/* Stepper */}
                    <div className="mb-12 relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
                        <div className="absolute top-1/2 left-0 h-1 bg-orange-500 -translate-y-1/2 z-0 transition-all duration-1000" style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}></div>

                        <div className="relative z-10 flex justify-between">
                            {steps.map((step, index) => {
                                const active = index <= currentStepIndex;
                                const current = index === currentStepIndex;
                                return (
                                    <div key={step} className="flex flex-col items-center gap-2">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${active ? 'bg-orange-500 text-white scale-110 shadow-lg shadow-orange-500/30' : 'bg-gray-200 text-gray-400'}`}>
                                            {active ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                            ) : (
                                                <span className="text-xs font-bold">{index + 1}</span>
                                            )}
                                        </div>
                                        <span className={`text-sm font-medium ${current ? 'text-orange-600' : 'text-gray-500'}`}>{step}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Order Details */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-bold text-gray-900 mb-4 text-lg">Delivery Details</h3>
                            <div className="bg-gray-50 p-4 rounded-2xl space-y-2 text-sm text-gray-600">
                                <p><span className="font-semibold text-gray-900">Name:</span> {order.customer.name}</p>
                                <p><span className="font-semibold text-gray-900">Address:</span> {order.customer.address}</p>
                                <p><span className="font-semibold text-gray-900">Phone:</span> {order.customer.phone}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-900 mb-4 text-lg">Order Summary</h3>
                            <div className="bg-gray-50 p-4 rounded-2xl">
                                <ul className="space-y-3">
                                    {order.items.map((item, i) => (
                                        <li key={i} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{item.qty}x {item.name}</span>
                                            <span className="font-semibold text-gray-900">₹{item.price * item.qty}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>₹{order.items.reduce((sum, i) => sum + i.price * i.qty, 0)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center mt-8">
                <a href="/" className="text-orange-600 font-semibold hover:text-orange-700 hover:underline">
                    Back to Menu
                </a>
            </div>
        </div>
    );
}
