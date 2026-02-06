import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto p-2 h-16 flex items-center justify-between">
                <Link href="/" className="md:text-2xl text-xl font-bold bg-linear-to-r from-orange-500 to-red-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                    Food-Order-App
                </Link>
                <nav className="flex gap-6 items-center">
                    <Link href="/" className="text-gray-600 hover:text-orange-600 font-medium transition-colors">
                        Menu
                    </Link>
                    {/* <div className="w-px h-4 bg-gray-200" />
                    <span className="text-sm text-gray-400">Order Delivery</span> */}
                </nav>
            </div>
        </header>
    );
}
