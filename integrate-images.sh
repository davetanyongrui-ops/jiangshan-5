#!/bin/bash

# JiangShan Image Integration Script
# This script helps integrate your uploaded images into the website

echo "=== JiangShan Image Integration Script ==="
echo "This script will help you integrate your uploaded images into the website."
echo ""

# Check if image directory exists
if [ ! -d "uploaded_images" ]; then
    echo "Please create a folder named 'uploaded_images' in this directory and place your 6 images there."
    echo "The images should be named as follows:"
    echo "1. jiangshan-logo.png"
    echo "2. jiangshan-hero.jpg"
    echo "3. jiangshan-studio.jpg"
    echo "4. ginger-mountain-symbol.jpg"
    echo "5. sustainability-practices.jpg"
    echo "6. Portfolio images in a 'portfolio' subfolder"
    echo ""
    exit 1
fi

echo "Found uploaded_images directory. Proceeding with integration..."
echo ""

# Copy logo
if [ -f "uploaded_images/jiangshan-logo.png" ]; then
    cp uploaded_images/jiangshan-logo.png assets/images/
    echo "✓ Copied jiangshan-logo.png"
else
    echo "⚠ Warning: jiangshan-logo.png not found in uploaded_images"
fi

# Copy hero image
if [ -f "uploaded_images/jiangshan-hero.jpg" ]; then
    cp uploaded_images/jiangshan-hero.jpg assets/images/
    echo "✓ Copied jiangshan-hero.jpg"
else
    echo "⚠ Warning: jiangshan-hero.jpg not found in uploaded_images"
fi

# Copy about intro image
if [ -f "uploaded_images/jiangshan-studio.jpg" ]; then
    cp uploaded_images/jiangshan-studio.jpg assets/images/
    echo "✓ Copied jiangshan-studio.jpg"
else
    echo "⚠ Warning: jiangshan-studio.jpg not found in uploaded_images"
fi

# Copy ginger mountain symbol image
if [ -f "uploaded_images/ginger-mountain-symbol.jpg" ]; then
    cp uploaded_images/ginger-mountain-symbol.jpg assets/images/
    echo "✓ Copied ginger-mountain-symbol.jpg"
else
    echo "⚠ Warning: ginger-mountain-symbol.jpg not found in uploaded_images"
fi

# Copy sustainability image
if [ -f "uploaded_images/sustainability-practices.jpg" ]; then
    cp uploaded_images/sustainability-practices.jpg assets/images/
    echo "✓ Copied sustainability-practices.jpg"
else
    echo "⚠ Warning: sustainability-practices.jpg not found in uploaded_images"
fi

# Copy portfolio images
if [ -d "uploaded_images/portfolio" ]; then
    mkdir -p assets/images/portfolio
    cp uploaded_images/portfolio/* assets/images/portfolio/ 2>/dev/null
    echo "✓ Copied portfolio images"
else
    echo "ℹ Info: No portfolio folder found in uploaded_images"
fi

echo ""
echo "Image integration complete!"
echo "Please start the server with 'npx serve .' and visit http://localhost:3000 to view your images."