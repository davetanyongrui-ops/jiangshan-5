const fs = require('fs');
const content = fs.readFileSync('assets/js/language.js', 'utf8');

// Extract the languageData object
const dataMatch = content.match(/const languageData = ({[\s\S]*?});[\s]*\/\/ Function/);
if (!dataMatch) {
  console.error('❌ Could not find languageData object');
  process.exit(1);
}

try {
  const data = eval('(' + dataMatch[1] + ')');
  console.log('✅ languageData structure is valid\n');
  
  const enKeys = Object.keys(data.en);
  const zhKeys = Object.keys(data.zh);
  
  console.log('📊 Statistics:');
  console.log(`   English keys: ${enKeys.length}`);
  console.log(`   Chinese keys: ${zhKeys.length}\n`);
  
  // Check for missing translations
  const missingInZh = enKeys.filter(key => !data.zh[key]);
  const missingInEn = zhKeys.filter(key => !data.en[key]);
  
  if (missingInZh.length > 0) {
    console.warn('⚠️ Missing Chinese translations for:');
    missingInZh.forEach(key => console.log(`   - ${key}`));
    console.log('');
  }
  
  if (missingInEn.length > 0) {
    console.warn('⚠️ Missing English translations for:');
    missingInEn.forEach(key => console.log(`   - ${key}`));
    console.log('');
  }
  
  if (missingInZh.length === 0 && missingInEn.length === 0) {
    console.log('✅ All translations are present!\n');
  }
  
  // Check our new About page keys
  const aboutKeys = [
    'origins_title', 'origins_p1', 'origins_p2', 'origins_p3', 'origins_p4',
    'origins_p5', 'origins_p6', 'origins_p7', 'origins_p8', 'origins_p9', 'origins_p10',
    'spirit_of_ginger_title', 'spirit_of_ginger_p1', 'spirit_of_ginger_p2',
    'ritual_vitality_title', 'ritual_vitality_text',
    'alchemy_prosperity_title', 'alchemy_prosperity_text',
    'momentum_fortune_title', 'momentum_fortune_text',
    'warmth_ginger_title', 'warmth_ginger_text',
    'living_empire_title', 'living_empire_p1', 'living_empire_p2', 'living_empire_p3',
    'living_empire_ornaments', 'living_empire_quote',
    'foundation_title', 'king_ginger_title', 'king_ginger_text',
    'binchotan_title', 'binchotan_text',
    'art_assembly_title', 'art_assembly_text',
    'care_cultivation_title', 'care_cultivation_p1', 'care_cultivation_p2',
    'care_cultivation_p3', 'care_cultivation_p4'
  ];
  
  console.log('🔍 Checking About page translations:');
  let allPresent = true;
  aboutKeys.forEach(key => {
    const hasEn = !!data.en[key];
    const hasZh = !!data.zh[key];
    if (!hasEn || !hasZh) {
      console.log(`   ❌ ${key}: EN=${hasEn}, ZH=${hasZh}`);
      allPresent = false;
    }
  });
  
  if (allPresent) {
    console.log(`   ✅ All ${aboutKeys.length} About page keys have both EN and ZH translations!\n`);
  }
  
  console.log('✨ Translation check complete!');
  
} catch(e) {
  console.error('❌ Error:', e.message);
  process.exit(1);
}
