const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Paths
const pngPath = path.join(__dirname, 'assets/images/JiangShan New Logo trans.png');
const icoPath = path.join(__dirname, 'favicon.ico');

// Create favicon with multiple sizes
sharp(pngPath)
  .resize(32, 32)
  .png()
  .toBuffer()
  .then(data => {
    // Also create a 16x16 version
    return Promise.all([
      data,
      sharp(pngPath).resize(16, 16).png().toBuffer()
    ]);
  })
  .then(([data32, data16]) => {
    // Create a simple ICO file manually
    // ICO header
    const icoHeader = Buffer.from([
      0x00, 0x00, // Reserved
      0x01, 0x00, // ICO type
      0x02, 0x00  // Number of images (2)
    ]);
    
    // Directory entries for 16x16 and 32x32
    const dirEntry16 = Buffer.from([
      0x10, 0x00, // Width (16)
      0x10, 0x00, // Height (16)
      0x00,       // Color palette
      0x00,       // Reserved
      0x01, 0x00, // Color planes
      0x20, 0x00, // Bits per pixel (32)
      data16.length & 0xFF, (data16.length >> 8) & 0xFF, (data16.length >> 16) & 0xFF, (data16.length >> 24) & 0xFF, // Size of image data
      0x16, 0x00, 0x00, 0x00 // Offset of image data
    ]);
    
    const dirEntry32 = Buffer.from([
      0x20, 0x00, // Width (32)
      0x20, 0x00, // Height (32)
      0x00,       // Color palette
      0x00,       // Reserved
      0x01, 0x00, // Color planes
      0x20, 0x00, // Bits per pixel (32)
      data32.length & 0xFF, (data32.length >> 8) & 0xFF, (data32.length >> 16) & 0xFF, (data32.length >> 24) & 0xFF, // Size of image data
      (0x16 + data16.length) & 0xFF, ((0x16 + data16.length) >> 8) & 0xFF, ((0x16 + data16.length) >> 16) & 0xFF, ((0x16 + data16.length) >> 24) & 0xFF // Offset of image data
    ]);
    
    // Combine all parts
    const icoBuffer = Buffer.concat([icoHeader, dirEntry16, dirEntry32, data16, data32]);
    
    // Write the ICO file
    fs.writeFileSync(icoPath, icoBuffer);
    console.log('Favicon created successfully with proper ICO format!');
  })
  .catch(err => {
    console.error('Error creating favicon:', err);
  });