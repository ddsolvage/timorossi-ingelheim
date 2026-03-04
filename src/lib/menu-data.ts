export type Tag = 'veg' | 'vegan' | 'fish' | 'meat' | 'spicy' | 'gluten-free' | 'dairy' | 'nuts' | 'garlic';
export type Allergen = string;

export interface Dish {
  name_es: string;
  name_de: string;
  desc_de: string;
  tags: Tag[];
  allergens: Allergen[];
  price?: string; // Add price for single dishes
}

export interface MenuBlock {
  id: string;
  title: string;
  temp: 'cold' | 'warm' | 'dessert';
  price: string;
  dishIds: string[];
  short_de: string;
  sharing_hint?: string;
}

export const ALLERGENS_MAP: Record<string, string> = {
  '1': 'Glutenhaltiges Getreide',
  '2': 'Krebstiere',
  '3': 'Eier',
  '4': 'Fisch',
  '7': 'Milch & Laktose',
  '8': 'Schalenfrüchte (Nüsse)',
  '9': 'Sellerie',
  '12': 'Sulfite',
  '14': 'Weichtiere',
};

export const TAGS_MAP: Record<Tag, { label: string }> = {
    'veg': { label: 'Vegetarisch' },
    'vegan': { label: 'Vegan' },
    'fish': { label: 'Fisch' },
    'meat': { label: 'Fleisch' },
    'spicy': { label: 'Pikant' },
    'gluten-free': { label: 'Glutenfrei' },
    'dairy': { label: 'Milchprodukte' },
    'nuts': { label: 'Nüsse' },
    'garlic': { label: 'Knoblauch' },
};


export const DISHES: Record<string, Dish> = {
  'manchego': {
    name_es: "Tabla de Manchego, Membrillo y Aceitunas",
    name_de: "Manchego-Käse mit Oliven & Quittenpaste",
    desc_de: "Würziger Schafskäse, serviert mit süßer Quittenpaste und marinierten Arbequina-Oliven.",
    tags: ['veg', 'dairy'],
    allergens: ['7'],
    price: "9,50 €"
  },
    'boquerones': {
    name_es: "Boquerones en Vinagre",
    name_de: "Eingelegte Sardellen",
    desc_de: "In mildem Essig und Olivenöl marinierte weiße Sardellenfilets mit Knoblauch und Petersilie.",
    tags: ['fish', 'garlic'],
    allergens: ['4'],
    price: "8,50 €"
  },
  'datteln': {
    name_es: "Dátiles con Beicon y Almendra",
    name_de: "Datteln im Speckmantel",
    desc_de: "Süße Medjool-Datteln, gefüllt mit einer Mandel und umwickelt mit krossem Ibérico-Speck.",
    tags: ['meat', 'nuts'],
    allergens: ['8'],
    price: "8,50 €"
  },
  'pimientos': {
    name_es: "Pimientos de Padrón",
    name_de: "Pimientos de Padrón",
    desc_de: "Kleine grüne Bratpaprika aus Galicien, in Olivenöl gebraten und mit grobem Meersalz bestreut.",
    tags: ['vegan', 'gluten-free'],
    allergens: [],
    price: "7,50 €"
  },
  'patatas_bravas': {
    name_es: "Patatas Bravas",
    name_de: "Patatas Bravas",
    desc_de: "Knusprig frittierte Kartoffelwürfel mit unserer pikanten, hausgemachten Brava-Sauce und Aioli.",
    tags: ['veg', 'garlic', 'dairy'],
    allergens: ['3', '7'],
    price: "7,50 €"
  },
  'croquetas': {
    name_es: "Croquetas de Jamón Ibérico",
    name_de: "Ibérico-Schinken-Kroketten",
    desc_de: "Zwei handgerollte, cremige Kroketten, gefüllt mit feinstem Ibérico-Schinken.",
    tags: ['meat', 'dairy'],
    allergens: ['1', '7'],
    price: "8,00 €"
  },
  'gambas': {
    name_es: "Gambas al Ajillo",
    name_de: "Gambas al Ajillo",
    desc_de: "Saftige Garnelen, die in einer heißen Cazuela mit brutzelndem Knoblauch-Chili-Öl serviert werden.",
    tags: ['fish', 'spicy', 'garlic'],
    allergens: ['2', '14'],
    price: "11,50 €"
  },
  'chorizo': {
    name_es: "Chorizo a la Sidra",
    name_de: "Chorizo in Apfelwein",
    desc_de: "Würzige Chorizo-Wurst, langsam in asturischem Apfelwein (Sidra) geschmort, was ihr eine süß-säuerliche Note verleiht.",
    tags: ['meat', 'garlic'],
    allergens: ['12'],
    price: "9,00 €"
  },
  'albondigas': {
    name_es: "Albóndigas en Salsa de la Abuela",
    name_de: "Albóndigas nach Großmutters Art",
    desc_de: "Saftige Rinderhackbällchen in einer reichhaltigen, langsam gekochten Tomaten-Gemüse-Sauce.",
    tags: ['meat', 'garlic'],
    allergens: ['1', '3', '9'],
    price: "9,00 €"
  },
  'paella': {
    name_es: "Paella Valenciana",
    name_de: "Paella Valenciana",
    desc_de: "Der Klassiker mit Safranreis, Huhn, Kaninchen und grünen Bohnen. (Auf Vorbestellung ab 2 Personen)",
    tags: ['meat'],
    allergens: ['14']
  },
  'lammkarree': {
    name_es: "Carré de Cordero",
    name_de: "Lammkarree",
    desc_de: "Zartes Lamm vom Grill mit Rosmarinkartoffeln und Ratatouille.",
    tags: ['meat'],
    allergens: []
  },
  'dorade': {
    name_es: "Dorada a la Sal",
    name_de: "Dorade in Salzkruste",
    desc_de: "Im Ganzen in einer Salzkruste gebacken, dadurch besonders saftig, mit frischen Kräutern und Zitrone.",
    tags: ['fish'],
    allergens: ['4']
  },
  'veggie_tapas_platte': {
    name_es: "Selección de Tapas Vegetarianas",
    name_de: "Große vegetarische Tapas-Auswahl",
    desc_de: "Eine reichhaltige Platte mit einer bunten Auswahl unserer besten fleischlosen Kreationen der Woche.",
    tags: ['veg'],
    allergens: ['1', '7', '8']
  },
  'crema_catalana': {
    name_es: "Crema Catalana",
    name_de: "Crema Catalana",
    desc_de: "Klassischer katalanischer Vanillepudding mit einer knusprigen Karamellschicht.",
    tags: ['veg', 'dairy'],
    allergens: ['3', '7'],
    price: "7,50 €"
  },
  'churros': {
    name_es: "Churros con Chocolate",
    name_de: "Churros mit Schokolade",
    desc_de: "Frittiertes Brandteiggebäck, in Zimt und Zucker gewälzt, serviert mit dickflüssiger, heißer Schokolade.",
    tags: ['veg', 'dairy'],
    allergens: ['1', '7'],
    price: "8,00 €"
  }
};

export const MENU_BLOCKS: MenuBlock[] = [
  {
    id: 'tapas-kalt-block-1',
    title: 'Clásica',
    temp: 'cold',
    price: '24,50 €',
    dishIds: ['manchego', 'boquerones', 'pimientos'],
    short_de: 'Der perfekte Einstieg in die Tapas-Welt mit drei unserer beliebtesten kalten Klassiker.',
    sharing_hint: 'Ideal für 2 Personen zum Teilen.'
  },
  {
    id: 'tapas-kalt-block-2',
    title: 'Mar y Tierra',
    temp: 'cold',
    price: '26,50 €',
    dishIds: ['boquerones', 'datteln', 'manchego'],
    short_de: 'Eine ausgewogene Kombination aus den Aromen des Meeres und des Landes.',
    sharing_hint: 'Ideal für 2 Personen zum Teilen.'
  },
  {
    id: 'tapas-warm-block-1',
    title: 'Favoritos',
    temp: 'warm',
    price: '27,50 €',
    dishIds: ['patatas_bravas', 'croquetas', 'albondigas'],
    short_de: 'Die drei beliebtesten warmen Tapas unserer Gäste in einem unwiderstehlichen Block vereint.',
  },
  {
    id: 'tapas-warm-block-2',
    title: 'Fuego',
    temp: 'warm',
    price: '29,50 €',
    dishIds: ['gambas', 'chorizo', 'pimientos'],
    short_de: 'Feurige und würzige Aromen für alle, die es gerne etwas intensiver mögen.',
  },
  {
    id: 'postres-block',
    title: 'Dulce Final',
    temp: 'dessert',
    price: '14,50 €',
    dishIds: ['crema_catalana', 'churros'],
    short_de: 'Der süße Abschluss. Zwei spanische Dessert-Klassiker zum gemeinsamen Genießen.',
  }
];

export const SINGLE_TAPAS_IDS = ['manchego', 'boquerones', 'datteln', 'pimientos', 'patatas_bravas', 'croquetas', 'gambas', 'chorizo', 'albondigas'];
