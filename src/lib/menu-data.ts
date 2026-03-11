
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

export interface MenuItem {
  text: string;
}

export interface MenuBlock {
  id: string;
  title: string;
  temp: 'cold' | 'warm' | 'dessert';
  price: string;
  items: MenuItem[];
  short_de: string;
  sharing_hint?: string;
  description: string;
  imageId: string;
  tags?: Tag[];
}

export interface Dessert {
  name: string;
  description?: string;
  price: string;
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
    id: 'tapas-kalt-clasica',
    title: 'CLÁSICA',
    temp: 'cold',
    price: '31,50 €',
    items: [
      { text: 'Pan con tomate mit Serranoschinken' },
      { text: 'Chorizo / luftgetrocknete Paprikasalami' },
      { text: 'Manchego mit Feigensenf' },
      { text: 'Salsa picante' },
      { text: 'Schwarze & grüne Oliven' },
      { text: 'Backpflaumen im Speckmantel' },
      { text: 'Tortilla española' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Perfekter Einstieg - Einmal quer durch Spanien.',
    imageId: 'culinary-1'
  },
  {
    id: 'tapas-kalt-pescado',
    title: 'PESCADO | FISCH',
    temp: 'cold',
    price: '32,50 €',
    items: [
      { text: 'Pan con tomate mit Anchovis' },
      { text: 'Salat von Flusskrebsen' },
      { text: 'Mediterraner Pulpo-Salat' },
      { text: 'Boquerones in Petersilie-Knoblauch' },
      { text: 'Lachstatar auf Guacamole' },
      { text: 'Räucherfisch-Kartoffelcreme mit Riesengarnele' },
      { text: 'Thunfischcreme' },
      { text: 'Zitronenaioli & Brot' }
    ],
    short_de: '',
    description: 'Frisch & maritim: Eine Reise zu den Küsten Spaniens.',
    imageId: 'gallery-2'
  },
  {
    id: 'tapas-kalt-vegetariana',
    title: 'VEGETARIANA',
    temp: 'cold',
    price: '31,50 €',
    items: [
      { text: 'Tortilla española & Oliven' },
      { text: 'Spitzpaprika mit Ziegenfrischkäse' },
      { text: 'Ensaladilla rusa mit Ei' },
      { text: 'Curry-Dattel-Creme' },
      { text: 'Mediterraner Schafskäsesalat' },
      { text: 'Hummus-Creme' },
      { text: 'Manchego mit Feigensenf' },
      { text: 'Trüffelaioli & Brot' }
    ],
    short_de: '',
    description: 'Gartenfrisch & kreativ: Vegetarische Vielfalt neu entdeckt.',
    imageId: 'culinary-3',
    tags: ['veg']
  },
  {
    id: 'tapas-warm-pescado',
    title: 'PESCADO | FISCH',
    temp: 'warm',
    price: '34,50 €',
    items: [
      { text: 'Bacalao auf Paellareis mit Paprikasalsa' },
      { text: 'Gambas al ajillo' },
      { text: 'Pulpo gegrillt auf Kartoffelstampf' },
      { text: 'Chipirones fritos & Aioli' },
      { text: 'Papas arrugadas mit grüner Mojo' },
      { text: 'Zitronenaioli & Brot' }
    ],
    short_de: '',
    description: 'Aus dem Meer auf den Tisch: Warme Delikatessen für Fischliebhaber.',
    imageId: 'gallery-2'
  },
  {
    id: 'tapas-warm-carne',
    title: 'CARNE | FLEISCH',
    temp: 'warm',
    price: '33,50 €',
    items: [
      { text: 'Albóndigas Fleischbällchen in Tomatensalsa' },
      { text: 'Honighähnchen mit Aioli gratiniert' },
      { text: 'Patatas Bravas in roter Mojosauce' },
      { text: 'Chorizo in Sherry geschmort' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Herzhaft & kräftig: Fleischgenuss nach traditioneller Art.',
    imageId: 'culinary-1'
  },
    {
    id: 'tapas-warm-mediterranea',
    title: 'MEDITERRÁNEA',
    temp: 'warm',
    price: '33,50 €',
    items: [
      { text: 'Feta aus dem Ofen mit Pfefferkruste' },
      { text: 'Hähnchenroulade auf Grillgemüse' },
      { text: 'Schweinelendchen gratiniert mit Aioli' },
      { text: 'Maurische Karotten mit Mandeln' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Sonnengereift & würzig: Die Aromen des Mittelmeers.',
    imageId: 'gallery-4'
  },
  {
    id: 'tapas-warm-vegetariana',
    title: 'VEGETARIANA',
    temp: 'warm',
    price: '33,50 €',
    items: [
      { text: 'Ziegenkäse mit Honig gratiniert' },
      { text: 'Artischockenherzen mit Aioli überbacken' },
      { text: 'Avocadowedges und Curry-Mango-Dip' },
      { text: 'Champiñones à la plancha' },
      { text: 'Patas bravas mit roter Mojo' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Warm & wohltuend: Vegetarische Gerichte voller Geschmack.',
    imageId: 'culinary-3',
    tags: ['veg']
  },
  {
    id: 'tapas-warm-vegana',
    title: 'VEGANA',
    temp: 'warm',
    price: '32,50 €',
    items: [
      { text: 'Couscous-Salat & Feigen' },
      { text: 'Maurische Karotten mit Mandeln' },
      { text: 'Champiñones à la plancha' },
      { text: 'Pimientos de Padrón' },
      { text: 'Falafel mit Auberginencreme' },
      { text: 'Papas arrugadas mit grüner Mojo' },
      { text: 'Brot' }
    ],
    short_de: '',
    description: 'Rein pflanzlich, voller Geschmack: Vegane Tapas, die begeistern.',
    imageId: 'art-2',
    tags: ['vegan', 'veg']
  },
    {
    id: 'tapas-warm-espanola',
    title: 'ESPAÑOLA',
    temp: 'warm',
    price: '34,50 €',
    items: [
      { text: 'Geflügelleber nach Málaga-Art' },
      { text: 'Pimientos de Padrón' },
      { text: 'Estofado vom Lamm' },
      { text: 'Rabas de calamar' },
      { text: 'Morcilla auf karamellisierten Zwiebeln' },
      { text: 'Croquetas mit Chimichurri' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Traditionell & authentisch: Echte spanische Klassiker.',
    imageId: 'gallery-1'
  },
  {
    id: 'tapas-warm-andalucia',
    title: 'ANDALUCÍA',
    temp: 'warm',
    price: '34,50 €',
    items: [
      { text: 'Carrillada – geschmorte Rinderbäckchen' },
      { text: 'Fabada española – weiße Bohnen mit Chorizo' },
      { text: 'Thunfischsteak auf Erbsensalmorejo' },
      { text: 'Champiñones à la plancha' },
      { text: 'Croquetas de Jamón' },
      { text: 'Aioli & Brot' }
    ],
    short_de: '',
    description: 'Feurig & leidenschaftlich: Der Geschmack Andalusiens.',
    imageId: 'gallery-3'
  },
];

export const DESSERT_ITEMS: Dessert[] = [
    {
        name: 'COLANTE DE CHOCOLATE',
        description: 'Warmer Schokoladenkuchen',
        price: '7,50 €'
    },
    {
        name: 'CREMA CATALANA',
        price: '6,50 €'
    },
    {
        name: 'CHURROS MIT SCHOKOSAUSE',
        price: '7,50 €'
    },
    {
        name: 'LECHE FRITTA',
        price: '7,50 €'
    }
];
