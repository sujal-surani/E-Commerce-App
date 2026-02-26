import https from 'https';
import fs from 'fs';

const url = "https://dummyimage.com/400x500/000/fff&text=Test";
https.get(url, (res) => {
    if (res.statusCode === 200) {
        console.log("Success dummyimage");
        process.exit(0);
    } else {
        console.log("Failed with status " + res.statusCode);
        process.exit(1);
    }
}).on('error', (e) => {
    console.error("Error: ", e);
    process.exit(1);
});
