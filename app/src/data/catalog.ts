// Ported from `project/PadmaPure App.dc.html` (design canvas, option 1a's script).
// Source of truth for the catalog: Padmapure_Final_Catelog.pdf + the PadmaPure
// team's answers in chats/chat1.md. Product photography is placeheld throughout —
// swap PlaceholderShot usages for real pack shots when they're available.

export type Category = 'Rice' | 'Millet' | 'Blend' | 'Muesli';

export interface LineageEntry {
  k: string;
  v: string;
}

export interface StatEntry {
  v: string;
  k: string;
}

export interface NutritionEntry {
  k: string;
  v: string;
}

export interface Grain {
  id: string;
  name: string;
  tamil: string;
  era: string;
  cat: Category;
  base: number; // INR
  note: string;
  tags: string[];
  shot: string;
  story: string;
  lineage: LineageEntry[];
  stats: StatEntry[];
  nutrition: NutritionEntry[];
}

export const RICE: Grain[] = [
  {
    id: 'kavuni', name: 'Karuppu Kavuni', tamil: 'கருப்பு கவுனி · Chettinad black rice',
    era: 'Chettinad · since c. 1000 CE', cat: 'Rice', base: 340,
    note: 'Deep purple-black heirloom, nutty and ceremonial',
    tags: ['High anthocyanins', 'Vitamin E', 'Protein-rich'],
    shot: '[ pack shot — 1 kg kraft pouch, black rice ]',
    story: 'Karuppu Kavuni is the black rice of the Chettinad country — grown in small plots, kept back for temple offerings and wedding feasts, and eaten as a strengthening food long before anyone measured its anthocyanins. It cooks to a deep violet and holds a firm, nutty bite.',
    lineage: [
      { k: 'Region', v: 'Sivaganga & Pudukkottai, Chettinad' },
      { k: 'Eaten as', v: 'Ceremonial kanji, festival puttu, wedding sweets' },
      { k: 'Season', v: 'Single samba crop, Aug–Jan' },
      { k: 'Seed line', v: 'Heritage-certified, farmer-saved seed' },
    ],
    stats: [{ v: '4.9 g', k: 'Fibre' }, { v: 'Low', k: 'Glycaemic' }, { v: 'High', k: 'Antioxidant' }],
    nutrition: [
      { k: 'Energy', v: '356 kcal' }, { k: 'Protein', v: '8.5 g' },
      { k: 'Dietary fibre', v: '4.9 g' }, { k: 'Iron', v: '2.4 mg' }, { k: 'Anthocyanins', v: '320 mg' },
    ],
  },
  {
    id: 'mapillai', name: 'Mapillai Samba', tamil: 'மாப்பிள்ளை சம்பா · the bridegroom’s rice',
    era: 'Madurai belt · strength grain', cat: 'Rice', base: 280,
    note: 'High-iron red-husked variety, earthy aroma',
    tags: ['High iron', 'Rich fibre', 'Zinc & manganese'],
    shot: '[ pack shot — 1 kg red rice ]',
    story: 'Called the Bridegroom’s Rice because it was fed to young men in training — a red-husked samba with a chewy grain and a strong earthy aroma. One of PadmaPure’s flagship export varieties.',
    lineage: [
      { k: 'Region', v: 'Madurai and Theni districts' },
      { k: 'Eaten as', v: 'Kanji, idli batter, hand-pounded rice meals' },
      { k: 'Season', v: 'Samba, Aug–Jan' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: '3.8 g', k: 'Fibre' }, { v: '2.9 mg', k: 'Iron' }, { v: 'Med', k: 'Glycaemic' }],
    nutrition: [
      { k: 'Energy', v: '349 kcal' }, { k: 'Protein', v: '7.9 g' },
      { k: 'Dietary fibre', v: '3.8 g' }, { k: 'Iron', v: '2.9 mg' }, { k: 'Zinc', v: '2.2 mg' },
    ],
  },
  {
    id: 'poongar', name: 'Poongar', tamil: 'பூங்கார் · women’s wellness rice',
    era: 'Pongal grain · women’s nutrition', cat: 'Rice', base: 310,
    note: 'Traditionally eaten by women for hormonal balance',
    tags: ['High iron', 'Calcium', 'Phytoestrogens'],
    shot: '[ pack shot — 1 kg pouch ]',
    story: 'Poongar is the grain traditionally cooked for women — at Pongal, after childbirth, and through the years that follow. Modern analysis credits its phytoestrogens and iron; the households that kept it never needed the argument.',
    lineage: [
      { k: 'Region', v: 'Southern Tamil Nadu' },
      { k: 'Eaten as', v: 'Pongal, kanji, everyday rice' },
      { k: 'Season', v: 'Samba' },
      { k: 'Seed line', v: 'Farmer-saved, heritage-certified' },
    ],
    stats: [{ v: 'High', k: 'Iron' }, { v: 'Calcium', k: 'Rich in' }, { v: 'Med', k: 'Glycaemic' }],
    nutrition: [
      { k: 'Energy', v: '344 kcal' }, { k: 'Protein', v: '7.4 g' },
      { k: 'Dietary fibre', v: '3.4 g' }, { k: 'Iron', v: '3.1 mg' }, { k: 'Calcium', v: '42 mg' },
    ],
  },
  {
    id: 'thooyamalli', name: 'Thooyamalli', tamil: 'தூயமல்லி · jasmine-scented white',
    era: 'Aromatic white heritage', cat: 'Rice', base: 260,
    note: 'Light, easy-digesting jasmine-scented white rice',
    tags: ['Light carbs', 'Easy protein', 'Thiamine'],
    shot: '[ pack shot — 1 kg white rice ]',
    story: 'A soft, jasmine-scented white heritage rice traditionally given to the convalescent and the very young — the grain a household reaches for when digestion needs to be easy.',
    lineage: [
      { k: 'Region', v: 'Thanjavur delta' },
      { k: 'Eaten as', v: 'Everyday rice, kanji, curd rice' },
      { k: 'Season', v: 'Samba' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: 'Light', k: 'Digestion' }, { v: 'Thiamine', k: 'Rich in' }, { v: 'Low', k: 'Fat' }],
    nutrition: [
      { k: 'Energy', v: '352 kcal' }, { k: 'Protein', v: '6.8 g' },
      { k: 'Dietary fibre', v: '1.6 g' }, { k: 'Thiamine', v: '0.21 mg' }, { k: 'Fat', v: '0.6 g' },
    ],
  },
  {
    id: 'seeraga', name: 'Seeraga Samba', tamil: 'சீரக சம்பா · biryani rice',
    era: 'Small aromatic biryani grain', cat: 'Rice', base: 295,
    note: 'Cumin-sized aromatic grain, the biryani rice of the south',
    tags: ['Complex carbs', 'Sustained energy'],
    shot: '[ pack shot — 1 kg biryani rice ]',
    story: 'Named for its resemblance to a cumin seed, Seeraga Samba is the biryani rice of the southern kitchens — tiny, aromatic, and able to carry spice without going soft.',
    lineage: [
      { k: 'Region', v: 'Thanjavur, Trichy' },
      { k: 'Eaten as', v: 'Biryani, pulao, festive rice' },
      { k: 'Season', v: 'Samba' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: 'Slow', k: 'Release' }, { v: 'Aromatic', k: 'Grain' }, { v: 'Med', k: 'Glycaemic' }],
    nutrition: [
      { k: 'Energy', v: '347 kcal' }, { k: 'Protein', v: '7.1 g' },
      { k: 'Dietary fibre', v: '2.4 g' }, { k: 'Magnesium', v: '48 mg' },
    ],
  },
  {
    id: 'kullakar', name: 'Kullakar', tamil: 'குள்ளக்கார் · medicinal red rice',
    era: 'Short-grain medicinal red', cat: 'Rice', base: 300,
    note: 'Short-grain red rice used for digestion and blood sugar',
    tags: ['High fibre', 'Iron', 'B vitamins', 'Low GI'],
    shot: '[ pack shot — 1 kg red rice ]',
    story: 'A stubby red rice with a reputation as a medicinal grain — slow to raise blood sugar, high in fibre, and the base of several PadmaPure wellness blends.',
    lineage: [
      { k: 'Region', v: 'Madurai, Virudhunagar' },
      { k: 'Eaten as', v: 'Kanji, hand-pounded rice, blends' },
      { k: 'Season', v: 'Samba' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: 'Low', k: 'GI' }, { v: 'High', k: 'Fibre' }, { v: 'Iron', k: 'Rich in' }],
    nutrition: [
      { k: 'Energy', v: '341 kcal' }, { k: 'Protein', v: '7.6 g' },
      { k: 'Dietary fibre', v: '4.4 g' }, { k: 'Iron', v: '2.7 mg' },
    ],
  },
  {
    id: 'kichili', name: 'Kichili Samba', tamil: 'கிச்சிலி சம்பா · long-grain red',
    era: 'Long-grain heirloom red', cat: 'Rice', base: 275,
    note: 'Long-grain heirloom red variety',
    tags: ['High fibre', 'Magnesium', 'Heart health'],
    shot: '[ pack shot — 1 kg red rice ]',
    story: 'A long-grain red heirloom that cooks up separate and firm — the everyday red rice of households that never switched to polished white.',
    lineage: [
      { k: 'Region', v: 'Central Tamil Nadu' },
      { k: 'Eaten as', v: 'Everyday rice, upma, blends' },
      { k: 'Season', v: 'Samba' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: 'High', k: 'Fibre' }, { v: 'Mg', k: 'Rich in' }, { v: 'Med', k: 'Glycaemic' }],
    nutrition: [
      { k: 'Energy', v: '345 kcal' }, { k: 'Protein', v: '7.2 g' },
      { k: 'Dietary fibre', v: '4.1 g' }, { k: 'Magnesium', v: '62 mg' },
    ],
  },
  {
    id: 'redrice', name: 'Red Rice', tamil: 'சிவப்பு அரிசி · high-bran',
    era: 'High-bran traditional red', cat: 'Rice', base: 250,
    note: 'High-bran traditional red rice',
    tags: ['High bran', 'Iron', 'Zinc', 'Antioxidants'],
    shot: '[ pack shot — 1 kg red rice ]',
    story: 'The plain, unglamorous high-bran red rice that does the daily work — the bran left on, the fibre intact.',
    lineage: [
      { k: 'Region', v: 'Tamil Nadu, mixed districts' },
      { k: 'Eaten as', v: 'Everyday rice' },
      { k: 'Season', v: 'Samba & kuruvai' },
      { k: 'Seed line', v: 'Heritage-certified' },
    ],
    stats: [{ v: 'High', k: 'Bran' }, { v: 'Iron', k: 'Rich in' }, { v: 'Zinc', k: 'Rich in' }],
    nutrition: [
      { k: 'Energy', v: '343 kcal' }, { k: 'Protein', v: '7.0 g' },
      { k: 'Dietary fibre', v: '4.6 g' }, { k: 'Iron', v: '2.5 mg' },
    ],
  },
  {
    id: 'samai', name: 'Little Millet', tamil: 'சாமை · Samai',
    era: 'Millet · light & digestible', cat: 'Millet', base: 210,
    note: 'Light, quick to digest, low GI',
    tags: ['High fibre', 'Iron', 'Low GI'],
    shot: '[ pack shot — 1 kg millet ]',
    story: 'Samai is the millet for a light meal — small grain, quick to cook, easy on the stomach, and naturally gluten-free.',
    lineage: [
      { k: 'Region', v: 'Rain-fed Tamil Nadu uplands' },
      { k: 'Eaten as', v: 'Upma, kanji, rice substitute' },
      { k: 'Season', v: 'Rain-fed kharif' },
      { k: 'Seed line', v: 'Traditional landrace' },
    ],
    stats: [{ v: 'Low', k: 'GI' }, { v: 'High', k: 'Fibre' }, { v: 'GF', k: 'Gluten' }],
    nutrition: [
      { k: 'Energy', v: '329 kcal' }, { k: 'Protein', v: '7.7 g' },
      { k: 'Dietary fibre', v: '7.6 g' }, { k: 'Iron', v: '9.3 mg' },
    ],
  },
  {
    id: 'kuthiraivali', name: 'Barnyard Millet', tamil: 'குதிரைவாலி · Kuthiraivali',
    era: 'Millet · highest fibre', cat: 'Millet', base: 220,
    note: 'The highest-fibre, lowest-calorie millet',
    tags: ['Highest fibre', 'Zinc', 'Low calorie'],
    shot: '[ pack shot — 1 kg millet ]',
    story: 'Kuthiraivali carries more fibre per gram than any other grain PadmaPure mills, and fewer calories — the grain of choice for weight and blood-sugar work.',
    lineage: [
      { k: 'Region', v: 'Rain-fed uplands' },
      { k: 'Eaten as', v: 'Upma, dosa batter, rice substitute' },
      { k: 'Season', v: 'Kharif' },
      { k: 'Seed line', v: 'Traditional landrace' },
    ],
    stats: [{ v: '9.8 g', k: 'Fibre' }, { v: 'Low', k: 'Calorie' }, { v: 'GF', k: 'Gluten' }],
    nutrition: [
      { k: 'Energy', v: '300 kcal' }, { k: 'Protein', v: '6.2 g' },
      { k: 'Dietary fibre', v: '9.8 g' }, { k: 'Zinc', v: '3.0 mg' },
    ],
  },
  {
    id: 'thinai', name: 'Foxtail Millet', tamil: 'தினை · Thinai',
    era: 'Millet · iron & calcium', cat: 'Millet', base: 215,
    note: 'Iron and calcium rich, good for recovery',
    tags: ['Iron', 'Calcium', 'Magnesium', 'Protein'],
    shot: '[ pack shot — 1 kg millet ]',
    story: 'Thinai is among the oldest cultivated grains in the Tamil country, named in sangam poetry, and still the millet cooked for bone and muscle recovery.',
    lineage: [
      { k: 'Region', v: 'Rain-fed Tamil Nadu' },
      { k: 'Eaten as', v: 'Pongal, upma, sweet kozhukattai' },
      { k: 'Season', v: 'Kharif' },
      { k: 'Seed line', v: 'Traditional landrace' },
    ],
    stats: [{ v: 'Iron', k: 'Rich in' }, { v: 'Ca', k: 'Rich in' }, { v: 'GF', k: 'Gluten' }],
    nutrition: [
      { k: 'Energy', v: '331 kcal' }, { k: 'Protein', v: '12.3 g' },
      { k: 'Dietary fibre', v: '8.0 g' }, { k: 'Calcium', v: '31 mg' },
    ],
  },
  {
    id: 'varagu', name: 'Kodo Millet', tamil: 'வரகு · Varagu',
    era: 'Millet · blood sugar support', cat: 'Millet', base: 205,
    note: 'Polyphenol-rich, used for diabetes management',
    tags: ['Polyphenols', 'High fibre', 'Low GI'],
    shot: '[ pack shot — 1 kg millet ]',
    story: 'Varagu is the millet most often prescribed in traditional practice for blood sugar — dense in polyphenols, slow to digest, and filling in small quantities.',
    lineage: [
      { k: 'Region', v: 'Dryland Tamil Nadu' },
      { k: 'Eaten as', v: 'Rice substitute, kanji' },
      { k: 'Season', v: 'Kharif' },
      { k: 'Seed line', v: 'Traditional landrace' },
    ],
    stats: [{ v: 'Low', k: 'GI' }, { v: 'High', k: 'Polyphenol' }, { v: 'GF', k: 'Gluten' }],
    nutrition: [
      { k: 'Energy', v: '309 kcal' }, { k: 'Protein', v: '8.3 g' },
      { k: 'Dietary fibre', v: '9.0 g' }, { k: 'Iron', v: '2.3 mg' },
    ],
  },
  {
    id: 'bamboo', name: 'Bamboo Rice', tamil: 'மூங்கில் அரிசி · Moongil arisi',
    era: 'Forest-harvested · rare', cat: 'Millet', base: 520,
    note: 'Rare forest-harvested grain from flowering bamboo',
    tags: ['High protein', 'Phosphorus', 'Calcium'],
    shot: '[ pack shot — 500 g bamboo rice ]',
    story: 'Bamboo rice appears only when a bamboo clump flowers, once in decades, and is gathered by forest communities. It is the rarest grain in the catalogue and traditionally eaten for joints and bone strength.',
    lineage: [
      { k: 'Region', v: 'Western Ghats forest belt' },
      { k: 'Eaten as', v: 'Kanji, payasam, medicinal preparations' },
      { k: 'Season', v: 'Only at bamboo flowering' },
      { k: 'Seed line', v: 'Wild-harvested' },
    ],
    stats: [{ v: 'High', k: 'Protein' }, { v: 'P', k: 'Rich in' }, { v: 'Rare', k: 'Supply' }],
    nutrition: [
      { k: 'Energy', v: '337 kcal' }, { k: 'Protein', v: '12.8 g' },
      { k: 'Dietary fibre', v: '5.2 g' }, { k: 'Phosphorus', v: '310 mg' },
    ],
  },
  {
    id: 'digestion', name: 'Digestion Support Blend', tamil: 'Wellness blend 01',
    era: 'Blend · gut health', cat: 'Blend', base: 520,
    note: 'Heritage rice blend for gut health and daily digestive wellness',
    tags: ['High fibre', 'Prebiotics', 'B vitamins'],
    shot: '[ pack shot — 750 g blend jar ]',
    story: 'A five-grain blend built around Kullakar and Little Millet, formulated for daily digestive comfort: soluble fibre for gut flora, gentle grains for bloating.',
    lineage: [
      { k: 'Grains', v: 'Kullakar · Thooyamalli · Kichili Samba · Red Rice · Little Millet' },
      { k: 'Milled', v: 'To order, week of shipping' },
      { k: 'Serving', v: '60 g dry, once daily' },
      { k: 'Format', v: 'Whole grain or flour' },
    ],
    stats: [{ v: 'High', k: 'Fibre' }, { v: 'Yes', k: 'Prebiotic' }, { v: '5', k: 'Grains' }],
    nutrition: [
      { k: 'Energy', v: '338 kcal' }, { k: 'Protein', v: '7.8 g' },
      { k: 'Dietary fibre', v: '6.4 g' }, { k: 'B vitamins', v: 'Present' },
    ],
  },
  {
    id: 'diabetes', name: 'Diabetes-Friendly Blend', tamil: 'Wellness blend 03',
    era: 'Blend · blood sugar', cat: 'Blend', base: 560,
    note: 'Low-GI heritage grain blend for blood sugar management',
    tags: ['Very low GI', 'High fibre', 'Polyphenols'],
    shot: '[ pack shot — 750 g blend jar ]',
    story: 'The lowest-GI formulation in the range: Kullakar and Karuppu Kavuni with Foxtail and Little Millet, for slow, even release.',
    lineage: [
      { k: 'Grains', v: 'Kullakar · Karuppu Kavuni · Seeraga Samba · Foxtail Millet · Little Millet' },
      { k: 'Milled', v: 'To order' },
      { k: 'Serving', v: '60 g dry, once daily' },
      { k: 'Format', v: 'Whole grain or flour' },
    ],
    stats: [{ v: 'Very low', k: 'GI' }, { v: 'High', k: 'Fibre' }, { v: '5', k: 'Grains' }],
    nutrition: [
      { k: 'Energy', v: '330 kcal' }, { k: 'Protein', v: '8.1 g' },
      { k: 'Dietary fibre', v: '7.2 g' }, { k: 'Polyphenols', v: 'High' },
    ],
  },
  {
    id: 'women', name: "Women's Wellness Blend", tamil: 'Wellness blend 04',
    era: 'Blend · iron & hormones', cat: 'Blend', base: 560,
    note: "Iron-rich heritage blend crafted for women's nutritional needs",
    tags: ['High iron', 'Calcium', 'Phytoestrogens'],
    shot: '[ pack shot — 750 g blend jar ]',
    story: 'Poongar-led, with Kullakar, Thooyamalli, Little Millet and sesame — the grains households have long cooked for iron, bone strength and hormonal balance.',
    lineage: [
      { k: 'Grains', v: 'Poongar · Kullakar · Thooyamalli · Little Millet · Sesame' },
      { k: 'Milled', v: 'To order' },
      { k: 'Serving', v: '60 g dry, once daily' },
      { k: 'Format', v: 'Whole grain or flour' },
    ],
    stats: [{ v: 'High', k: 'Iron' }, { v: 'Ca', k: 'Rich in' }, { v: '5', k: 'Grains' }],
    nutrition: [
      { k: 'Energy', v: '352 kcal' }, { k: 'Protein', v: '9.4 g' },
      { k: 'Dietary fibre', v: '6.1 g' }, { k: 'Iron', v: '4.2 mg' },
    ],
  },
  {
    id: 'immunity', name: 'Immunity Boost Blend', tamil: 'Wellness blend 05',
    era: 'Blend · antioxidants', cat: 'Blend', base: 580,
    note: "Antioxidant-rich grain blend for the body's natural defence",
    tags: ['Anthocyanins', 'Zinc', 'Vitamin E'],
    shot: '[ pack shot — 750 g blend jar ]',
    story: 'Karuppu Kavuni and Mapillai Samba with pumpkin seed — the darkest, most antioxidant-dense grains in the catalogue.',
    lineage: [
      { k: 'Grains', v: 'Karuppu Kavuni · Mapillai Samba · Red Rice · Foxtail Millet · Pumpkin Seed' },
      { k: 'Milled', v: 'To order' },
      { k: 'Serving', v: '60 g dry, once daily' },
      { k: 'Format', v: 'Whole grain or flour' },
    ],
    stats: [{ v: 'High', k: 'Antioxidant' }, { v: 'Zn', k: 'Rich in' }, { v: '5', k: 'Grains' }],
    nutrition: [
      { k: 'Energy', v: '358 kcal' }, { k: 'Protein', v: '9.0 g' },
      { k: 'Dietary fibre', v: '6.0 g' }, { k: 'Zinc', v: '3.4 mg' },
    ],
  },
  {
    id: 'weight', name: 'Weight Management Blend', tamil: 'Wellness blend 08',
    era: 'Blend · satiety', cat: 'Blend', base: 540,
    note: 'High-fibre, low-GI grain blend for healthy weight goals',
    tags: ['Very high fibre', 'Low calorie', 'Chia omega'],
    shot: '[ pack shot — 750 g blend jar ]',
    story: 'Built on Barnyard Millet — the highest-fibre grain milled here — with chia for satiety and Kullakar for slow release.',
    lineage: [
      { k: 'Grains', v: 'Kullakar · Karuppu Kavuni · Little Millet · Barnyard Millet · Chia Seed' },
      { k: 'Milled', v: 'To order' },
      { k: 'Serving', v: '60 g dry, once daily' },
      { k: 'Format', v: 'Whole grain or flour' },
    ],
    stats: [{ v: 'Very high', k: 'Fibre' }, { v: 'Low', k: 'Calorie' }, { v: '5', k: 'Grains' }],
    nutrition: [
      { k: 'Energy', v: '318 kcal' }, { k: 'Protein', v: '8.6 g' },
      { k: 'Dietary fibre', v: '8.4 g' }, { k: 'Omega-3', v: 'Present' },
    ],
  },
  {
    id: 'classic', name: 'Classic Heritage Muesli', tamil: 'Heritage muesli 01',
    era: 'Muesli · breakfast', cat: 'Muesli', base: 640,
    note: 'Traditional rice & millet breakfast blend with nuts and fruit',
    tags: ['Multi-grain fibre', 'Healthy fats', 'Natural sugars'],
    shot: '[ pack shot — 500 g muesli box ]',
    story: 'Kullakar and Seeraga Samba flakes with Foxtail and Little Millet, almonds, cashews, pumpkin and sunflower seeds, dates and raisins. Ready to eat.',
    lineage: [
      { k: 'Base', v: 'Kullakar & Seeraga Samba flakes' },
      { k: 'Millets', v: 'Foxtail · Little Millet' },
      { k: 'Nuts', v: 'Almond · Cashew · Pumpkin · Sunflower' },
      { k: 'Fruit', v: 'Dates · Raisins' },
    ],
    stats: [{ v: 'High', k: 'Fibre' }, { v: 'Yes', k: 'Ready to eat' }, { v: 'No', k: 'Added sugar' }],
    nutrition: [
      { k: 'Energy', v: '402 kcal' }, { k: 'Protein', v: '10.2 g' },
      { k: 'Dietary fibre', v: '8.1 g' }, { k: 'Fat', v: '12.6 g' },
    ],
  },
  {
    id: 'protein', name: 'Power Protein Muesli', tamil: 'Heritage muesli 02',
    era: 'Muesli · high protein', cat: 'Muesli', base: 690,
    note: 'High-protein heritage grain & nut blend',
    tags: ['High protein', 'Omega-3', 'Zinc'],
    shot: '[ pack shot — 500 g muesli box ]',
    story: 'Mapillai Samba and Karuppu Kavuni flakes with Kodo and Barnyard millet, four nuts, flax and chia — the highest-protein breakfast in the range.',
    lineage: [
      { k: 'Base', v: 'Mapillai Samba & Karuppu Kavuni flakes' },
      { k: 'Millets', v: 'Kodo · Barnyard' },
      { k: 'Nuts', v: 'Almond · Walnut · Peanut' },
      { k: 'Seeds', v: 'Flax · Chia · Fig / Banana' },
    ],
    stats: [{ v: '14 g', k: 'Protein' }, { v: 'Yes', k: 'Omega-3' }, { v: 'No', k: 'Added sugar' }],
    nutrition: [
      { k: 'Energy', v: '418 kcal' }, { k: 'Protein', v: '14.1 g' },
      { k: 'Dietary fibre', v: '7.4 g' }, { k: 'Fat', v: '15.2 g' },
    ],
  },
  {
    id: 'lowgi', name: 'Low GI Heritage Muesli', tamil: 'Heritage muesli 03',
    era: 'Muesli · diabetic-friendly', cat: 'Muesli', base: 660,
    note: 'Diabetic-friendly balanced blood sugar blend',
    tags: ['Very low GI', 'High fibre', 'Magnesium'],
    shot: '[ pack shot — 500 g muesli box ]',
    story: 'Kullakar and Poongar flakes with Foxtail and Little Millet, seeds and nuts — slow release, no added sugar.',
    lineage: [
      { k: 'Base', v: 'Kullakar & Poongar flakes' },
      { k: 'Millets', v: 'Foxtail · Little Millet' },
      { k: 'Seeds', v: 'Pumpkin · Flax · Chia' },
      { k: 'Nuts', v: 'Almond · Pistachio' },
    ],
    stats: [{ v: 'Very low', k: 'GI' }, { v: 'High', k: 'Fibre' }, { v: 'No', k: 'Added sugar' }],
    nutrition: [
      { k: 'Energy', v: '389 kcal' }, { k: 'Protein', v: '11.0 g' },
      { k: 'Dietary fibre', v: '9.2 g' }, { k: 'Magnesium', v: '118 mg' },
    ],
  },
];

export interface Currency {
  code: 'INR' | 'USD' | 'GBP';
  sym: string;
  rate: number;
  label: string;
}

export const CURRENCIES: Currency[] = [
  { code: 'INR', sym: '₹', rate: 1, label: '₹ INR' },
  { code: 'USD', sym: '$', rate: 0.0182, label: '$ USD' },
  { code: 'GBP', sym: '£', rate: 0.0143, label: '£ GBP' },
];

export const FORM_MULT: Record<string, number> = {
  'Whole grain': 1,
  'Stone-milled flour': 1.12,
  'Aval (flakes)': 1.18,
};

export const SIZE_MULT: Record<string, number> = {
  '500 g': 0.55,
  '1 kg': 1,
  '5 kg': 4.6,
};

export interface QuizOption {
  label: string;
  k: string;
}

export interface QuizQuestion {
  q: string;
  help: string;
  opts: QuizOption[];
}

export const QUIZ: QuizQuestion[] = [
  {
    q: 'What are you buying grain for?', help: 'This sets the base of the blend.',
    opts: [
      { label: 'Everyday cooking, better nutrition', k: 'everyday' },
      { label: 'A specific health condition', k: 'condition' },
      { label: 'Breakfast that is ready to eat', k: 'breakfast' },
      { label: 'Feeding the whole family', k: 'family' },
    ],
  },
  {
    q: 'Which of these are you managing right now?', help: 'Pick the one that matters most this month.',
    opts: [
      { label: 'Blood sugar / low GI', k: 'diabetes' },
      { label: 'Digestion and gut comfort', k: 'digestion' },
      { label: 'Iron and energy', k: 'women' },
      { label: 'Weight and satiety', k: 'weight' },
    ],
  },
  {
    q: 'How do you want it delivered?', help: 'Subscriptions are milled the week they ship.',
    opts: [
      { label: 'Once, let me try it', k: 'once' },
      { label: 'Every month, milled fresh', k: 'sub' },
      { label: 'Every two months', k: 'sub2' },
    ],
  },
];

export interface QuizResultMetric {
  k: string;
  v: string;
  w: string; // percentage width, e.g. "94%"
}

export interface QuizResult {
  id: string;
  why: string;
  metrics: QuizResultMetric[];
}

export const RESULTS: Record<string, QuizResult> = {
  diabetes: {
    id: 'diabetes',
    why: 'Your answers point at glycaemic control. This is the lowest-GI formulation in the range — Kullakar and Karuppu Kavuni slow the release, Foxtail and Little Millet carry the fibre.',
    metrics: [
      { k: 'Glycaemic control', v: 'Very strong', w: '94%' },
      { k: 'Fibre per serving', v: '7.2 g', w: '80%' },
      { k: 'Polyphenol density', v: 'High', w: '86%' },
    ],
  },
  digestion: {
    id: 'digestion',
    why: 'Built for daily digestive comfort: soluble fibre for gut flora, gentle heritage rices for bloating, and B vitamins from the bran left intact.',
    metrics: [
      { k: 'Gut comfort', v: 'Very strong', w: '91%' },
      { k: 'Fibre per serving', v: '6.4 g', w: '72%' },
      { k: 'Prebiotic content', v: 'High', w: '84%' },
    ],
  },
  women: {
    id: 'women',
    why: 'Iron-led. Poongar and Kullakar with sesame — the combination Tamil households have cooked for iron, bone strength and hormonal balance.',
    metrics: [
      { k: 'Iron delivery', v: '4.2 mg / serving', w: '88%' },
      { k: 'Calcium', v: 'Strong', w: '74%' },
      { k: 'Phytoestrogens', v: 'Present', w: '69%' },
    ],
  },
  weight: {
    id: 'weight',
    why: 'Barnyard Millet is the highest-fibre, lowest-calorie grain milled here; chia adds satiety and Kullakar keeps the release slow.',
    metrics: [
      { k: 'Satiety', v: 'Very strong', w: '92%' },
      { k: 'Fibre per serving', v: '8.4 g', w: '93%' },
      { k: 'Calorie density', v: 'Low', w: '42%' },
    ],
  },
};

export const GOAL_CHIPS = [
  { label: 'Blood sugar', pick: 'condition' as const },
  { label: 'Digestion', pick: 'condition' as const },
  { label: 'Iron & energy', pick: 'condition' as const },
  { label: 'Weight', pick: 'condition' as const },
  { label: 'Immunity', pick: 'condition' as const },
];

export const GRAIN_FORMS = [
  { name: 'Whole grain', note: 'Cleaned, sorted, unpolished' },
  { name: 'Stone-milled flour', note: 'Milled the week it ships' },
  { name: 'Aval (flakes)', note: 'Parboiled and rolled' },
  { name: 'Wellness blend', note: 'Multi-grain, goal-formulated' },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  Rice: 'Heritage rice',
  Millet: 'Millets',
  Blend: 'Wellness blends',
  Muesli: 'Muesli',
};

export const CATEGORY_ORDER: Category[] = ['Rice', 'Millet', 'Blend', 'Muesli'];

export interface OrderTrackStep {
  name: string;
  when: string;
  detail: string;
  state: 'done' | 'active' | 'upcoming';
}

export const ORDER_TRACK: OrderTrackStep[] = [
  { name: 'Order placed', when: '27 Aug, 09:14', detail: '3 items · paid at checkout', state: 'done' },
  { name: 'Milled to order', when: '29 Aug, 06:40', detail: 'Stone-milled at the Dindigul unit and vacuum-sealed the same morning.', state: 'done' },
  { name: 'Quality & FSSAI check', when: '29 Aug, 15:02', detail: 'Moisture 11.4% · batch PP-4471-A', state: 'active' },
  { name: 'In transit · Chennai', when: 'Expected 2 Sep', detail: 'Air freight to Toronto, customs cleared on arrival.', state: 'upcoming' },
  { name: 'Delivered', when: 'Expected 4 Sep', detail: '', state: 'upcoming' },
];

export interface OrderItem {
  name: string;
  form: string;
  priceInr: number;
}

export const ORDER_ITEMS: OrderItem[] = [
  { name: 'Karuppu Kavuni', form: 'Whole grain · 1 kg', priceInr: 340 },
  { name: 'Mapillai Samba', form: 'Stone-milled flour · 1 kg', priceInr: 314 },
  { name: 'Digestion Support Blend', form: 'Subscription · monthly', priceInr: 458 },
];

export const SUBSCRIPTION_DISCOUNT_PCT = 12;
