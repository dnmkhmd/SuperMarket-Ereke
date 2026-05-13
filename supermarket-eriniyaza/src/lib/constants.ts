/**
 * Supermarket Business Constants
 */

export const PRICING = {
    BAG_PRICE: 20,
    MIN_ORDER_AMOUNT: 1500,
    FREE_DELIVERY_THRESHOLD: 3000,
};

export const DELIVERY_ZONES = [
    { 
        id: 1, 
        name: "Зона 1 (Центр)", 
        description: `Бесплатно от ${PRICING.FREE_DELIVERY_THRESHOLD} ₸`, 
        cost: 0 
    },
    { 
        id: 2, 
        name: "Зона 2 (Средняя)", 
        description: "500 ₸", 
        cost: 500 
    },
    { 
        id: 3, 
        name: "Зона 3 (Дальняя)", 
        description: "1000 ₸", 
        cost: 1000 
    },
] as const;

export const DELIVERY_CONFIG = {
    ZONE_2_FEE: 500,
    ZONE_3_FEE: 1000,
    BASE_FEE: 500, // For Zone 1 below threshold
    SLOTS: ["10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00", "18:00–20:00"],
};
