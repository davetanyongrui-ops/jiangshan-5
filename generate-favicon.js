const favicons = require('favicons').default;
const fs = require('fs');
const path = require('path');

const source = 'assets/images/JiangShan New Logo trans.png';
const configuration = {
  path: '/',
  appName: 'JiangShan Landscape Studio',
  appShortName: 'JiangShan',
  appDescription: 'Cultivating Landscapes of Legacy',
  developerName: 'JiangShan.sg',
  developerURL: 'https://jiangshan.sg',
  dir: 'auto',
  lang: 'en-US',
  background: '#fff',
  theme_color: '#D4AF37',
  appleStatusBarStyle: 'black-translucent',
  display: 'standalone',
  orientation: 'any',
  scope: '/',
  start_url: '/?homescreen=1',
  version: '1.0',
  logging: false,
  pixel_art: false,
  loadManifestWithCredentials: false,
  icons: {
    android: true,
    appleIcon: true,
    appleStartup: false,
    coast: false,
    favicons: true,
    firefox: false,
    windows: false,
    yandex: false
  }
};

favicons(source, configuration)
  .then(response => {
    // Find the favicon.ico in the response
    const faviconImage = response.images.find(image => image.name === 'favicon.ico');
    if (faviconImage) {
      fs.writeFileSync('favicon.ico', faviconImage.contents);
      console.log('Favicon generated successfully!');
    } else {
      console.log('Favicon not found in generated images');
    }
  })
  .catch(error => {
    console.error('Error generating favicon:', error);
  });