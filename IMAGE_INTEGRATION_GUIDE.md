# JiangShan Image Integration Guide

This guide explains how to integrate your 6 uploaded JiangShan images into the website.

## Image Requirements

The website is designed to use the following 6 images:

1. **JiangShan Logo** - `jiangshan-logo.png`
2. **Hero Image** - `jiangshan-hero.jpg`
3. **About Intro Image** - `jiangshan-studio.jpg`
4. **Ginger Mountain Symbol** - `ginger-mountain-symbol.jpg`
5. **Sustainability Image** - `sustainability-practices.jpg`
6. **Portfolio Images** - Multiple images in the `portfolio` directory

## Image Placement Instructions

### 1. Logo Image
- **File**: `assets/images/jiangshan-logo.png`
- **Usage**: Site header logo
- **Recommended size**: 200x60 pixels (transparent PNG)

### 2. Hero Image
- **File**: `assets/images/jiangshan-hero.jpg`
- **Usage**: Main background image on homepage hero section
- **Recommended size**: 1920x1080 pixels

### 3. About Intro Image
- **File**: `assets/images/jiangshan-studio.jpg`
- **Usage**: Image in the "The Essence of JiangShan" section on About page
- **Recommended size**: 800x600 pixels

### 4. Ginger Mountain Symbol
- **File**: `assets/images/ginger-mountain-symbol.jpg`
- **Usage**: Image in the "The Meaning of 姜山" section on About page
- **Recommended size**: 600x400 pixels

### 5. Sustainability Image
- **File**: `assets/images/sustainability-practices.jpg`
- **Usage**: Image in the "Sustainability and Innovation" section on About page
- **Recommended size**: 800x600 pixels

### 6. Portfolio Images
- **Directory**: `assets/images/portfolio/`
- **Files**: 
  - `residential-landscape-1.jpg`
  - `corporate-greening-1.jpg`
  - `art-installation-1.jpg`
  - `residential-landscape-2.jpg`
  - `event-installation-1.jpg`
  - `corporate-greening-2.jpg`
- **Usage**: Portfolio gallery items
- **Recommended size**: 600x400 pixels each

## How to Add Your Images

1. Replace the placeholder images in the `assets/images/` directory with your actual images
2. Ensure filenames match exactly:
   - `jiangshan-logo.png`
   - `jiangshan-hero.jpg`
   - `jiangshan-studio.jpg`
   - `ginger-mountain-symbol.jpg`
   - `sustainability-practices.jpg`
3. Add your portfolio images to `assets/images/portfolio/` with the exact filenames listed above

## Image Optimization Tips

- **File Size**: Keep under 500KB each for optimal loading
- **Format**: 
  - Use PNG for logo (supports transparency)
  - Use JPG for all other images
- **Compression**: Use tools like TinyPNG or ImageOptim to reduce file sizes
- **Dimensions**: Resize to recommended dimensions before uploading

## Testing Your Images

After adding your images:
1. Start the local server: `npx serve .`
2. Visit `http://localhost:3000` in your browser
3. Navigate through all pages to verify images display correctly
4. Test all language versions to ensure alt text translations work

## Troubleshooting

If images don't appear:
1. Check that filenames match exactly (case-sensitive)
2. Verify file extensions are correct (.png vs .jpg)
3. Ensure images are in the correct directories
4. Check browser console for 404 errors
5. Refresh the page or clear browser cache

## Responsive Considerations

All images are automatically responsive, but for best results:
- Use high-quality images that look good when scaled down
- Maintain consistent aspect ratios as specified
- Test on mobile devices to ensure proper display