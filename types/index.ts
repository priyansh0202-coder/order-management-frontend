export interface Product {
    id: string | number;
    name: string;
    description: string;
    price: number;
    image: string;
}

export interface CartItem extends Product {
    qty: number;
}

export interface Customer {
    name: string;
    address: string;
    phone: string;
}

export interface Order {
    id: string;
    status: string;
    customer: Customer;
    items: CartItem[];
}
