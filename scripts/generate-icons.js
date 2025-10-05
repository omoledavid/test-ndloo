// Simple script to create placeholder PWA icons
// Run with: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Icon sizes needed
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Create a simple SVG icon
const createSVGIcon = (size) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#000000"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.3}" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">N</text>
</svg>`;

// Create placeholder icons
sizes.forEach(size => {
  const svgContent = createSVGIcon(size);
  const filePath = path.join(iconsDir, `icon-${size}x${size}.png`);
  
  // For now, create SVG files instead of PNG
  const svgPath = path.join(iconsDir, `icon-${size}x${size}.svg`);
  fs.writeFileSync(svgPath, svgContent);
  console.log(`Created ${svgPath}`);
});

// Create badge icon
const badgeSVG = createSVGIcon(72);
fs.writeFileSync(path.join(iconsDir, 'badge-72x72.svg'), badgeSVG);
console.log('Created badge-72x72.svg');

// Create shortcut icons
const shortcutSizes = [96];
shortcutSizes.forEach(size => {
  const svgContent = createSVGIcon(size);
  fs.writeFileSync(path.join(iconsDir, `shortcut-dashboard.svg`), svgContent);
  fs.writeFileSync(path.join(iconsDir, `shortcut-live.svg`), svgContent);
  fs.writeFileSync(path.join(iconsDir, `shortcut-messages.svg`), svgContent);
});

console.log('✅ Placeholder icons created!');
console.log('Note: These are SVG placeholders. For production, replace with proper PNG icons.');
