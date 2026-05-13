import { Product } from "./data";
import { PRICING } from "./constants";

// Re-export constants via the utility for backward compatibility if needed, 
// though importing directly from constants.ts is preferred.
export const { BAG_PRICE, MIN_ORDER_AMOUNT, FREE_DELIVERY_THRESHOLD } = PRICING;

export interface PriceableItem {
    price: number;
    isByWeight?: boolean;
    pricePerKg?: number;
    selectedWeight?: number;
    hasBag?: boolean;
}

/**
 * Calculates the final price of an item, accounting for weight and packaging.
 * Uses Math.round to prevent floating point precision errors.
 */
export function calculateItemPrice(item: PriceableItem): number {
    let basePrice = item.price;
    
    if (item.isByWeight && item.selectedWeight && item.pricePerKg) {
        // Calculate price based on weight (grams)
        basePrice = (item.pricePerKg / 1000) * item.selectedWeight;
    }
    
    const finalPrice = basePrice + (item.hasBag ? PRICING.BAG_PRICE : 0);
    
    return Math.round(finalPrice);
}

/**
 * Calculates the total of a list of items, each with a specific quantity.
 */
export function calculateCartTotal(items: (PriceableItem & { quantity: number })[]): number {
    return items.reduce((acc, item) => {
        return acc + calculateItemPrice(item) * item.quantity;
    }, 0);
}
