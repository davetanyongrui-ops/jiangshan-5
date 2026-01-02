const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Function to compress an image
async function compressImage(inputPath, outputPath, quality = 80) {
  try {
    // For PNG files, we'll convert to JPEG to reduce size
    if (path.extname(inputPath).toLowerCase() === '.png') {
      await sharp(inputPath)
        .jpeg({ quality: quality, progressive: true })
        .toFile(outputPath);
    } else {
      // For JPEG files, compress with specified quality
      await sharp(inputPath)
        .jpeg({ quality: quality, progressive: true })
        .toFile(outputPath);
    }
    console.log(`Compressed: ${path.basename(inputPath)} -> ${path.basename(outputPath)}`);
  } catch (error) {
    console.error(`Error compressing ${path.basename(inputPath)}:`, error);
  }
}

// Get all images in the assets/images directory
const imagesDir = path.join(__dirname, 'assets', 'images');

// Images over 1MB that need compression
const largeImages = [
  { name: 'Jiangshan(3.1).png', size: 1321.1 },
  { name: 'Jiangshan(4.1).png', size: 1482.9 },
  { name: 'Jiangshan(5.1).png', size: 1598.0 }
];

async function compressLargeImages() {
  console.log('Starting image compression for large images...');
  
  for (const image of largeImages) {
    const inputPath = path.join(imagesDir, image.name);
    
    if (fs.existsSync(inputPath)) {
      // For PNG files, convert to JPEG to save more space
      const outputPath = inputPath.replace('.png', '.jpg');
      await compressImage(inputPath, outputPath, 80);
      
      // Update HTML references from .png to .jpg
      if (image.name.includes('.png')) {
        console.log(`Note: Update HTML references from ${image.name} to ${image.name.replace('.png', '.jpg')}`);
      }
    } else {
      console.log(`File not found: ${image.name}`);
    }
  }
  
  console.log('Image compression completed!');
}

compressLargeImages();