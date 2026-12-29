import type { Order } from "./instagram";

/**
 * Punto de conexión para Shopify (Storefront API o Buy Button).
 * Hoy devuelve null y la tienda usa Instagram.
 * Para activarlo: añade shopifyVariantId en data/products.ts, crea el carrito
 * en createCheckout y devuelve su checkoutUrl. Luego llama a este método desde
 * OrderDrawer antes del flujo de Instagram.
 */
export interface CheckoutAdapter {
  createCheckout(order: Order): Promise<string | null>;
}

export const shopifyAdapter: CheckoutAdapter = {
  async createCheckout() {
    return null;
  },
};
