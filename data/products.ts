export interface TextSection {
    title: string;
    description: string;
}

export interface Product {
    id: number;
    name: string;
    tagline: string;
    price: string;
    color: string;
    gradient: string;
    imageFolder: string;
    textSections: TextSection[];
}

export const products: Product[] = [
    {
        id: 1,
        name: "Premium Saree",
        tagline: "Handwoven Heritage",
        price: "₹24,999",
        color: "#8B1A1A",
        gradient: "from-rose-950 via-red-900 to-amber-900",
        imageFolder: "/saree",
        textSections: [
            {
                title: "Timeless Elegance",
                description: "Crafted by master artisans, each thread tells a story of heritage and tradition."
            },
            {
                title: "Pure Silk Luxury",
                description: "Woven with the finest silk threads, this saree drapes like liquid gold against your skin."
            },
            {
                title: "Intricate Zari Work",
                description: "Real gold and silver zari threads create mesmerizing patterns."
            },
            {
                title: "A Legacy to Cherish",
                description: "More than a garment, it's an heirloom that transcends generations."
            }
        ]
    }
];
