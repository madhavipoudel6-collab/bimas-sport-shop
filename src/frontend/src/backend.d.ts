import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(name: string, category: string, price: bigint, description: string): Promise<bigint>;
    addToCart(sessionId: string, productId: bigint): Promise<void>;
    clearCart(sessionId: string): Promise<void>;
    getCart(sessionId: string): Promise<Array<Product>>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    removeFromCart(sessionId: string, productId: bigint): Promise<void>;
}
