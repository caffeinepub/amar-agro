import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = bigint;
export interface Product {
    id: ProductId;
    stockQuantity: bigint;
    name: string;
    unit: string;
    imageFilename: string;
    description: string;
    category: string;
    price: number;
}
export interface backendInterface {
    addProduct(name: string, category: string, description: string, price: number, unit: string, stockQuantity: bigint, imageFilename: string): Promise<ProductId>;
    editProduct(id: ProductId, name: string, category: string, description: string, price: number, unit: string, stockQuantity: bigint, imageFilename: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getLowStockProducts(threshold: bigint): Promise<Array<Product>>;
    getProduct(id: ProductId): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    removeProduct(id: ProductId): Promise<void>;
}
