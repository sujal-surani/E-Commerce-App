import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { initialProducts, mockUsers } from './src/data/index.js';

const imagesDir = path.join(__dirname, 'public', 'images', 'products');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

const download = (urlStr, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
                'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
            }
        };
        https.get(urlStr, options, (response) => {
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                https.get(response.headers.location, options, (res) => {
                    res.pipe(file);
                    file.on('finish', () => file.close(resolve));
                }).on('error', reject);
            } else if (response.statusCode !== 200) {
                reject(new Error(`Status Code: ${response.statusCode}`));
            } else {
                response.pipe(file);
                file.on('finish', () => {
                    file.close(resolve);
                });
            }
        }).on('error', (err) => {
            fs.unlinkSync(dest);
            reject(err);
        });
    });
};

const run = async () => {
    const updatedProducts = [];
    for (const product of initialProducts) {
        if (product.image && product.image.startsWith('http')) {
            const urlObj = new URL(product.image);
            let ext = path.extname(urlObj.pathname);
            if (!ext) ext = '.png';

            const filename = `product-${product.id}${ext}`;
            const dest = path.join(imagesDir, filename);

            let downloadUrl = product.image;
            if (downloadUrl.includes("placehold.co")) {
                downloadUrl = downloadUrl.replace("https://placehold.co/", "https://dummyimage.com/");
                downloadUrl = downloadUrl.replace(/\?text=(.*)/, "&text=$1");
                downloadUrl = downloadUrl.replace(/\/([0-9A-F]+)\/([0-9A-F]+)/i, "/$1/$2"); // Colors
            }

            console.log(`Downloading ${downloadUrl} -> ${filename}`);
            try {
                await download(downloadUrl, dest);
                product.image = `/images/products/${filename}`;
                console.log(`  Success! saved as ${product.image}`);
            } catch (err) {
                console.error(`  Failed to download ${product.image}`, err.message);
            }
        }
        updatedProducts.push(product);
    }

    const dataPath = path.join(__dirname, 'src', 'data', 'index.js');
    const content = `export const initialProducts = ${JSON.stringify(updatedProducts, null, 4)};\n\nexport const mockUsers = ${JSON.stringify(mockUsers, null, 4)};\n`;
    fs.writeFileSync(dataPath, content, 'utf8');
    console.log('Successfully updated src/data/index.js with local image paths.');
};

run().catch(console.error);
