import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialProducts, mockUsers } from './src/data/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Calculate next ID
const maxId = Math.max(...initialProducts.map(p => p.id));
let nextId = maxId + 1;

// 16 new products across Categories
const newProducts = [
    // Mobiles
    {
        id: nextId++,
        title: "Nothing Phone (2)",
        price: 44999,
        description: "New Glyph Interface, 50 MP dual camera setup, Snapdragon 8+ Gen 1, 6.7” flexible OLED display.",
        category: "mobiles",
        image: "https://dummyimage.com/400x500/FFFFFF/000000&text=Nothing+Phone+(2)",
        rating: { rate: 4.4, count: 890 }
    },
    {
        id: nextId++,
        title: "Motorola Edge 50 Pro",
        price: 31999,
        description: "Pantone Validated camera & display, 125W TurboPower charging, Snapdragon 7 Gen 3, IP68 underwater protection.",
        category: "mobiles",
        image: "https://dummyimage.com/400x500/4B0082/FFFFFF&text=Moto+Edge+50+Pro",
        rating: { rate: 4.5, count: 420 }
    },
    {
        id: nextId++,
        title: "iQOO 12 5G",
        price: 52999,
        description: "Snapdragon 8 Gen 3, 50MP+50MP+64MP Camera, 144Hz AMOLED, Independent Display Chip.",
        category: "mobiles",
        image: "https://dummyimage.com/400x500/1C1C1C/FFFFFF&text=iQOO+12",
        rating: { rate: 4.6, count: 1100 }
    },
    {
        id: nextId++,
        title: "Samsung Galaxy Z Fold 5",
        price: 154999,
        description: "7.6-inch Main Display, Flex mode, PC-like power in your pocket, Armor Aluminum frame.",
        category: "mobiles",
        image: "https://dummyimage.com/400x500/D4AF37/000000&text=Z+Fold+5",
        rating: { rate: 4.7, count: 500 }
    },

    // Laptops
    {
        id: nextId++,
        title: "Lenovo Legion Pro 5i",
        price: 139990,
        description: "Intel Core i7-13700HX, RTX 4060, 16-inch WQXGA 165Hz Display, 16GB DDR5, 1TB SSD.",
        category: "laptops",
        image: "https://dummyimage.com/400x300/3A3A3A/FF0000&text=Lenovo+Legion+Pro",
        rating: { rate: 4.6, count: 220 }
    },
    {
        id: nextId++,
        title: "HP Spectre x360",
        price: 134999,
        description: "14-inch 3K OLED Touch, Intel Core Ultra 7 155H, 16GB RAM, 1TB NVMe, HP Active Pen.",
        category: "laptops",
        image: "https://dummyimage.com/400x300/000080/FFFFFF&text=HP+Spectre",
        rating: { rate: 4.7, count: 340 }
    },
    {
        id: nextId++,
        title: "Acer Predator Helios Neo 16",
        price: 109990,
        description: "Intel Core i7-13700HX, RTX 4050, 16-inch WUXGA 165Hz, RGB Keyboard.",
        category: "laptops",
        image: "https://dummyimage.com/400x300/000000/00FFFF&text=Acer+Predator",
        rating: { rate: 4.5, count: 180 }
    },
    {
        id: nextId++,
        title: "Apple MacBook Pro 16-inch M3 Max",
        price: 349900,
        description: "16.2-inch Liquid Retina XDR, Apple M3 Max 14-core CPU, 30-core GPU, 36GB Unified Memory, 1TB SSD.",
        category: "laptops",
        image: "https://dummyimage.com/400x300/292929/FFFFFF&text=MacBook+Pro+M3+Max",
        rating: { rate: 4.9, count: 850 }
    },

    // Accessories
    {
        id: nextId++,
        title: "Razer DeathAdder V3 Pro",
        price: 13499,
        description: "Ultra-lightweight Wireless Ergonomic Esports Mouse, Focus Pro 30K Optical Sensor.",
        category: "accessories",
        image: "https://dummyimage.com/400x400/000000/00FF00&text=Razer+DeathAdder",
        rating: { rate: 4.8, count: 910 }
    },
    {
        id: nextId++,
        title: "Samsung T7 Shield 2TB Portable SSD",
        price: 13999,
        description: "USB 3.2 Gen 2, IP65 Water and Dust Resistance, Rugged Exterior, Read/Write 1050MB/s.",
        category: "accessories",
        image: "https://dummyimage.com/400x350/B8B8B8/000000&text=Samsung+T7+Shield",
        rating: { rate: 4.7, count: 1240 }
    },
    {
        id: nextId++,
        title: "Keychron K2 Wireless Mechanical Keyboard",
        price: 8499,
        description: "75% Layout, Bluetooth/Wired, Gateron Brown Switches, RGB Backlight, Mac/Windows.",
        category: "accessories",
        image: "https://dummyimage.com/400x300/171717/FFA500&text=Keychron+K2",
        rating: { rate: 4.6, count: 2100 }
    },
    {
        id: nextId++,
        title: "Sony INZONE H9",
        price: 21990,
        description: "Wireless Noise Canceling Gaming Headset, 360 Spatial Sound, Perfect for PS5 and PC.",
        category: "accessories",
        image: "https://dummyimage.com/400x400/FFFFFF/000000&text=Sony+INZONE+H9",
        rating: { rate: 4.4, count: 320 }
    },

    // Monitors
    {
        id: nextId++,
        title: "Dell UltraSharp 32 4K USB-C Hub Monitor",
        price: 78999,
        description: "32-inch 4K UHD, IPS Black Technology, 98% DCI-P3, 90W power delivery, RJ45.",
        category: "monitors",
        image: "https://dummyimage.com/400x400/1E1E1E/FFFFFF&text=Dell+UltraSharp+32",
        rating: { rate: 4.8, count: 410 }
    },
    {
        id: nextId++,
        title: "Gigabyte M28U X 28-inch",
        price: 49999,
        description: "28-inch SuperSpeed IPS 4K (3840x2160), 144Hz, 1ms (GTG), KVM Switch, HDMI 2.1.",
        category: "monitors",
        image: "https://dummyimage.com/400x400/111111/FFA500&text=Gigabyte+M28U",
        rating: { rate: 4.5, count: 560 }
    },
    {
        id: nextId++,
        title: "LG 34-inch UltraWide WQHD",
        price: 34999,
        description: "34-inch 21:9 Curved WQHD (3440 x 1440), IPS Display, HDR10, AMD FreeSync.",
        category: "monitors",
        image: "https://dummyimage.com/400x300/222222/FFFFFF&text=LG+UltraWide+34",
        rating: { rate: 4.6, count: 720 }
    },
    {
        id: nextId++,
        title: "Alienware 34 Curved QD-OLED",
        price: 119999,
        description: "34-inch Curved QD-OLED, 175Hz, 0.1ms GtG, Infinite Contrast, G-SYNC Ultimate.",
        category: "monitors",
        image: "https://dummyimage.com/400x300/000000/39FF14&text=Alienware+QD-OLED",
        rating: { rate: 4.8, count: 290 }
    }
];

const expandedProducts = [...initialProducts, ...newProducts];

const dataPath = path.join(__dirname, 'src', 'data', 'index.js');
const content = "export const initialProducts = " + JSON.stringify(expandedProducts, null, 4) + ";\\n\\nexport const mockUsers = " + JSON.stringify(mockUsers, null, 4) + ";\\n";

fs.writeFileSync(dataPath, content, 'utf8');
console.log(`Successfully added ${newProducts.length} more tech products to src/data/index.js`);
