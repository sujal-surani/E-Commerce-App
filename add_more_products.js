import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialProducts, mockUsers } from './src/data/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Calculate next ID
const maxId = Math.max(...initialProducts.map(p => p.id));
let nextId = maxId + 1;

// Additional products data
const extraProducts = [
    {
        id: nextId++,
        title: "Apple Watch Series 9",
        price: 41900,
        description: "Always-On Retina display, S9 SiP, Double tap gesture, Blood Oxygen app, ECG app, Water resistant 50m.",
        category: "accessories",
        image: "https://dummyimage.com/400x400/000000/FFFFFF&text=Apple+Watch+S9",
        rating: { rate: 4.8, count: 1250 }
    },
    {
        id: nextId++,
        title: "Samsung Galaxy Buds2 Pro",
        price: 16999,
        description: "Intelligent Active Noise Canceling, Hi-Fi sound quality, 360 Audio, Comfortable fit.",
        category: "accessories",
        image: "https://dummyimage.com/400x400/400080/FFFFFF&text=Galaxy+Buds2+Pro",
        rating: { rate: 4.6, count: 850 }
    },
    {
        id: nextId++,
        title: "Apple iMac 24-inch M3",
        price: 134900,
        description: "24-inch 4.5K Retina display, Apple M3 chip, Strikingly thin design, 1080p FaceTime HD camera.",
        category: "laptops", // Grouping under laptops/computers for simplicity
        image: "https://dummyimage.com/400x400/F5F5F7/000000&text=iMac+24-inch",
        rating: { rate: 4.9, count: 420 }
    },
    {
        id: nextId++,
        title: "OnePlus 12",
        price: 64999,
        description: "Snapdragon 8 Gen 3, Hasselblad Camera for Mobile, 2K 120Hz ProXDR Display, 100W SUPERVOOC.",
        category: "mobiles",
        image: "https://dummyimage.com/400x500/008000/FFFFFF&text=OnePlus+12",
        rating: { rate: 4.7, count: 1540 }
    },
    {
        id: nextId++,
        title: "BenQ PD2705Q Designer Monitor",
        price: 32500,
        description: "27-inch 2K QHD 1440p IPS Monitor, 100% sRGB and Rec. 709, HDR10, USB-C.",
        category: "monitors",
        image: "https://dummyimage.com/400x400/333333/FFFFFF&text=BenQ+Monitor",
        rating: { rate: 4.5, count: 680 }
    }
];

const expandedProducts = [...initialProducts, ...extraProducts];

const dataPath = path.join(__dirname, 'src', 'data', 'index.js');
const content = "export const initialProducts = " + JSON.stringify(expandedProducts, null, 4) + ";\\n\\nexport const mockUsers = " + JSON.stringify(mockUsers, null, 4) + ";\\n";

fs.writeFileSync(dataPath, content, 'utf8');
console.log('Successfully added more tech products to src/data/index.js');
