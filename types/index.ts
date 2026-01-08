export interface User {
    name: string;
    email: string;
    role: string;
}

export interface AuthResponse {
    message: string;
    user: User;
    token: string;
}

export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

export interface Product {
    _id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    imageCover: string;
    images: string[];
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    ratingsQuantity: number;
    sold: number;
    priceAfterDiscount?: number;
    id?: string;
}

export interface CartProduct {
    count: number;
    price: number;
    product: Product;
    _id: string;
}

export interface CartData {
    _id: string;
    cartOwner: string;
    products: CartProduct[];
    totalCartPrice: number;
}

export interface CartResponse {
    status: string;
    numOfCartItems: number;
    data: CartData;
    message?: string;
}

export interface ShippingAddress {
    details: string;
    phone: string;
    city: string;
}

export interface Order {
    shippingAddress?: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;
    _id: string;
    user: User;
    cartItems: CartProduct[];
    createdAt: string;
    updatedAt: string;
    id: string;
    paidAt?: string;
}

export interface WishlistResponse {
    status: string;
    count: number;
    data: Product[];
    message?: string;
}

export interface Address {
    _id?: string;
    name: string;
    details: string;
    phone: string;
    city: string;
}
