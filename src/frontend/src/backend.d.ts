import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cart {
    sessionId: string;
    items: Array<CartItem>;
}
export interface CartItem {
    quantity: bigint;
    perfumeId: bigint;
}
export interface Perfume {
    id: bigint;
    heartNotes: Array<string>;
    volumeMilliLiters: bigint;
    tagline: string;
    imageFileName: string;
    name: string;
    description: string;
    baseNotes: Array<string>;
    priceCents: bigint;
    topNotes: Array<string>;
}
export interface backendInterface {
    addPerfume(name: string, tagline: string, description: string, priceCents: bigint, topNotes: Array<string>, heartNotes: Array<string>, baseNotes: Array<string>, volumeMilliLiters: bigint, imageFileName: string): Promise<bigint>;
    addToCart(sessionId: string, perfumeId: bigint, quantity: bigint): Promise<void>;
    clearCart(sessionId: string): Promise<void>;
    getAllPerfumes(): Promise<Array<Perfume>>;
    getCart(sessionId: string): Promise<Cart>;
    getPerfume(id: bigint): Promise<Perfume>;
    removeFromCart(sessionId: string, perfumeId: bigint): Promise<void>;
    updateCartItemQuantity(sessionId: string, perfumeId: bigint, newQuantity: bigint): Promise<void>;
}
