# JiangShan.sg - Landscape Studio Website

A premium, multilingual website for JiangShan.sg Landscape Studio (姜山) — a Singapore-based interior landscape design and gifting studio.

## Project Overview

This website combines Eastern symbolism, feng shui philosophy, and modern design to reflect the serenity, luxury, and balance of the JiangShan brand. The site is fully responsive and supports three languages: English, Simplified Chinese, and Bahasa Indonesia.

## Features

- **Multilingual Support**: English (EN), Simplified Chinese (中文), Bahasa Indonesia (ID)
- **Fully Responsive Design**: Mobile-first approach with breakpoints for all device sizes
- **Dynamic Language Switching**: Smooth transitions without page reload
- **Modern UI/UX**: Clean, minimalist design with premium feel
- **Accessible**: High contrast, large tappable buttons, alt text for images
- **Performance Optimized**: Lazy loading, efficient CSS, minimal JavaScript

## Supported Languages

- English (en)
- Simplified Chinese (zh)
- Bahasa Indonesia (id)

## File Structure

```
/jiangshan
│
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── main.js
│   │   └── language.js
│   └── images/
│       ├── hero.jpg
│       ├── portfolio/
│       └── logo.png
│
└── data/
    ├── en.json
    ├── zh.json
    └── id.json
```

## Technology Stack

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Custom styling with Flexbox and Grid layouts
- **JavaScript**: Dynamic functionality and language switching
- **Feather Icons**: Lightweight SVG icon library
- **AOS Library**: Animate on scroll effects
- **Google Fonts**: Playfair Display, Inter, and Noto Serif SC

## Language System

The website implements a dynamic language system using JSON files for each supported language:

1. Each text element is tagged with a `data-key` attribute
2. Language files (`en.json`, `zh.json`, `id.json`) contain translations
3. `language.js` handles dynamic content replacement
4. User preference is stored in `localStorage`
5. Auto-detection based on browser locale

Example implementation:
```html
<h1 data-key="hero_title"></h1>
```

## Responsive Design

- Mobile-first CSS approach
- Flexible grid layouts
- Media queries for different screen sizes
- Touch-friendly navigation
- Optimized images for faster loading

## Deployment

This is a static website that can be deployed to any web hosting service:

1. GitHub Pages
2. Netlify
3. Vercel
4. Traditional web hosting

Simply upload all files to your web server and the site will work immediately.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## Customization

To customize the website:

1. **Content**: Edit the JSON files in the `/data/` directory
2. **Styling**: Modify `/assets/css/style.css` and `/assets/css/responsive.css`
3. **Functionality**: Update `/assets/js/main.js` and `/assets/js/language.js`
4. **Images**: Replace images in `/assets/images/`

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Sufficient color contrast
- Keyboard navigation support
- Responsive touch targets

## Performance Optimizations

- Lazy loading for images
- Efficient CSS with minimal repaints
- Lightweight JavaScript
- Optimized asset sizes
- CDN for fonts and libraries

## Maintenance

To update content:
1. Edit the appropriate JSON file in `/data/`
2. Update images in `/assets/images/` as needed
3. Modify HTML structure in the page files if necessary

To add new languages:
1. Create a new JSON file in `/data/` with the language code
2. Add the language option to the language switcher
3. Update the language detection logic in `main.js`

## License

This project is proprietary to JiangShan.sg Landscape Studio and may not be used without permission.