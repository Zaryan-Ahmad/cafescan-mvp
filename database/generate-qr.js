// database/generate-qr.js
// Run this once to generate QR codes for all 10 tables
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
// The URL that QR codes will point to
// Change to your actual IP when testing on phone
const BASE_URL = 'http://localhost:5173';
const OUTPUT_DIR = path.join(__dirname, 'qrcodes');
// Create output folder if it doesn't exist
if (!fs.existsSync(OUTPUT_DIR)) {
fs.mkdirSync(OUTPUT_DIR);
console.log('Created qrcodes/ folder');
}
async function generateQR(tableNumber) {
const url = `${BASE_URL}/?table=${tableNumber}`;
const filename = path.join(OUTPUT_DIR, `table_${tableNumber}.png`);
await QRCode.toFile(filename, url, {
color: { dark: '#1E3A2F', light: '#F5F2EC' },
width: 400,
margin: 2,
});
console.log(`Table ${tableNumber} QR -> ${filename}`);
}
async function main() {
console.log('Generating QR codes for 10 tables...');
for (let i = 1; i <= 10; i++) {
await generateQR(i);
}
console.log('Done! Check the qrcodes/ folder.');
}
main().catch(console.error);