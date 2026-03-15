import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Review {
    id: bigint;
    productCategory: Category;
    name: string;
    comment: string;
    rating: bigint;
}
export type Time = bigint;
export interface Item {
    productId: bigint;
    quantity: bigint;
    price: bigint;
}
export interface Cart {
    totalCount: bigint;
    totalAmount: bigint;
    items: Array<Item>;
}
export interface Order {
    id: bigint;
    customerName: string;
    total: bigint;
    userId: Principal;
    email: string;
    address: string;
    timestamp: Time;
    items: Array<Item>;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    isFeatured: boolean;
    category: Category;
    isNew: boolean;
    price: bigint;
    isBestSeller: boolean;
}
export interface UserProfile {
    name: string;
}
export enum Category {
    dresses = "dresses",
    tops = "tops",
    streetwear = "streetwear",
    hoodies = "hoodies",
    casual = "casual"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(name: string, price: bigint, category: Category, description: string, imageUrl: string, isNew: boolean, isBestSeller: boolean, isFeatured: boolean): Promise<bigint>;
    addReview(name: string, rating: bigint, comment: string, productCategory: Category): Promise<bigint>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    deleteProduct(productId: bigint): Promise<void>;
    getAllCategories(): Promise<Array<Category>>;
    getBestSellers(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Cart>;
    getCategoryText(category: Category): Promise<string>;
    getMyOrders(): Promise<Array<Order>>;
    getNewArrivals(): Promise<Array<Product>>;
    getOrderById(orderId: bigint): Promise<Order>;
    getOrders(): Promise<Array<Order>>;
    getProductById(productId: bigint): Promise<Product>;
    getProductRecommendations(category: Category): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getReviews(): Promise<Array<Review>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeFromCart(productId: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitOrder(items: Array<Item>, customerName: string, email: string, address: string, total: bigint): Promise<bigint>;
    updateCartQuantity(productId: bigint, quantity: bigint): Promise<void>;
    updateProduct(productId: bigint, name: string, price: bigint, category: Category, description: string, imageUrl: string, isNew: boolean, isBestSeller: boolean, isFeatured: boolean): Promise<void>;
}
