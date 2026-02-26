import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialProducts, mockUsers } from './src/data/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USD_TO_INR = 83;

// Convert existing products to INR
const updatedProducts = initialProducts.map(product => {
    // Check if it's already a high value, if not we convert
    if (product.price < 2000) {
        product.price = Math.round(product.price * USD_TO_INR);
    }
    return product;
});

// Calculate next ID
const maxId = Math.max(...updatedProducts.map(p => p.id));
let nextId = maxId + 1;

// New products data
const newProducts = [
    // Mobiles
    {
        id: nextId++,
        title: "Apple iPhone 15 Pro",
        price: 134900,
        description: "6.1-inch Super Retina XDR display, A17 Pro chip, Titanium design, Advanced Pro camera system with 48MP Main.",
        category: "mobiles",
        image: "https://placehold.co/400x500/292929/FFFFFF?text=iPhone+15+Pro",
        rating: { rate: 4.8, count: 2150 }
    },
    {
        id: nextId++,
        title: "Samsung Galaxy S24 Ultra",
        price: 129999,
        description: "6.8-inch Dynamic AMOLED 2X, Snapdragon 8 Gen 3, 200MP Main Camera, Built-in S-Pen, 5000mAh battery.",
        category: "mobiles",
        image: "https://placehold.co/400x500/1E1E1E/FFFFFF?text=Galaxy+S24+Ultra",
        rating: { rate: 4.7, count: 1842 }
    },
    {
        id: nextId++,
        title: "Google Pixel 8 Pro",
        price: 106999,
        description: "6.7-inch Super Actua display, Google Tensor G3, Advanced AI photography, 5050mAh battery, 7 years of updates.",
        category: "mobiles",
        image: "https://placehold.co/400x500/E8EAE6/000000?text=Pixel+8+Pro",
        rating: { rate: 4.5, count: 985 }
    },

    // Laptops
    {
        id: nextId++,
        title: "Apple MacBook Air M3",
        price: 114900,
        description: "13.6-inch Liquid Retina display, Apple M3 chip with 8-core CPU and 10-core GPU, 8GB Unified Memory, 256GB SSD.",
        category: "laptops",
        image: "https://placehold.co/400x300/F5F5F7/000000?text=MacBook+Air+M3",
        rating: { rate: 4.9, count: 3200 }
    },
    {
        id: nextId++,
        title: "Dell XPS 15",
        price: 189990,
        description: "15.6-inch FHD+ display, Intel Core i7-13700H, NVIDIA RTX 4050, 16GB DDR5 RAM, 512GB SSD.",
        category: "laptops",
        image: "https://placehold.co/400x300/101010/FFFFFF?text=Dell+XPS+15",
        rating: { rate: 4.6, count: 760 }
    },
    {
        id: nextId++,
        title: "Asus ROG Zephyrus G14",
        price: 154990,
        description: "14-inch QHD+ 165Hz display, AMD Ryzen 9 7940HS, RTX 4060, 16GB RAM, 1TB NVMe SSD.",
        category: "laptops",
        image: "https://placehold.co/400x300/222222/FF0000?text=ROG+Zephyrus",
        rating: { rate: 4.8, count: 540 }
    },

    // Accessories
    {
        id: nextId++,
        title: "Sony WH-1000XM5",
        price: 29990,
        description: "Industry Leading Noise Canceling Wireless Over Ear Headphones with 30-Hour Battery Life and Auto HD Call Clarity.",
        category: "accessories",
        image: "https://placehold.co/400x400/E6E6E6/000000?text=Sony+WH-1000XM5",
        rating: { rate: 4.8, count: 4320 }
    },
    {
        id: nextId++,
        title: "Logitech MX Master 3S",
        price: 8995,
        description: "Wireless Performance Mouse, 8K DPI Any-Surface Tracking, Quiet Clicks, Bluetooth/USB, Mac/Windows compatible.",
        category: "accessories",
        image: "https://placehold.co/400x350/202020/FFFFFF?text=Logitech+MX+Master+3S",
        rating: { rate: 4.7, count: 6510 }
    },
    {
        id: nextId++,
        title: "Apple AirPods Pro (2nd Gen)",
        price: 24900,
        description: "Active Noise Cancellation, Personalized Spatial Audio, MagSafe Charging Case, USB-C.",
        category: "accessories",
        image: "https://placehold.co/400x400/FFFFFF/000000?text=AirPods+Pro",
        rating: { rate: 4.8, count: 8900 }
    },

    // Monitors
    {
        id: nextId++,
        title: "LG 27 inch 4K-UHD Monitor",
        price: 26999,
        description: "27-inch IPS UHD 4K (3840 x 2160) Monitor with sRGB 98% Color Gamut, HDR 10, Height Adjustable Stand.",
        category: "monitors",
        image: "https://placehold.co/400x400/181818/FFFFFF?text=LG+4K+Monitor",
        rating: { rate: 4.5, count: 1250 }
    },
    {
        id: nextId++,
        title: "Samsung Odyssey G7 27\"",
        price: 44990,
        description: "27-inch WQHD (2560x1440) Curved Gaming Monitor, 240Hz Refresh Rate, 1ms Response Time, G-Sync compatible.",
        category: "monitors",
        image: "https://placehold.co/400x400/0A0A0A/39FF14?text=Samsung+Odyssey+G7",
        rating: { rate: 4.6, count: 890 }
    }
];

const allProducts = [...updatedProducts, ...newProducts];

const dataPath = path.join(__dirname, 'src', 'data', 'index.js');
const content = "export const initialProducts = " + JSON.stringify(allProducts, null, 4) + ";\n\nexport const mockUsers = " + JSON.stringify(mockUsers, null, 4) + ";\n";

fs.writeFileSync(dataPath, content, 'utf8');
console.log('Successfully updated src/data/index.js with existing INR prices and new products.');
