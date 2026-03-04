export type Tag = 'veg' | 'vegan' | 'fish' | 'meat' | 'spicy' | 'gluten-free' | 'dairy' | 'nuts' | 'garlic';
export type Allergen = string;

export interface Dish {
  name_es: string;
  name_de: string;
  desc_de: string;
  tags: Tag[];
  allergens: Allergen[];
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

export const DISHES: Record<string, Dish> = {
  'datteln': {
    name_es: "Dátiles con Beicon",
    name_de: "Datteln im Speckmantel",
    desc_de: "Süße Datteln, krosser Speck, Mandeln",
    tags: ['meat', 'nuts'],
    allergens: ['8']
  },
  'pimientos': {
    name_es: "Pimientos de Padrón",
    name_de: "Pimientos de Padrón",
    desc_de: "In Meersalz geschwenkte Bratpaprika",
    tags: ['vegan', 'gluten-free'],
    allergens: []
  },
  'gambas': {
    name_es: "Gambas al Ajillo",
    name_de: "Gambas al Ajillo",
    desc_de: "Garnelen in brutzelndem Knoblauchöl",
    tags: ['fish', 'spicy', 'garlic'],
    allergens: ['2', '14']
  },
  'chorizo': {
    name_es: "Chorizo al Vino Tinto",
    name_de: "Chorizo al Vino",
    desc_de: "Pikante Paprikawurst in Rotweinsud",
    tags: ['meat', 'garlic'],
    allergens: ['12']
  },
  'albondigas': {
    name_es: "Albóndigas en Salsa",
    name_de: "Albóndigas",
    desc_de: "Hausgemachte Hackbällchen in Tomatensauce",
    tags: ['meat', 'garlic'],
    allergens: ['1', '3', '9']
  },
  'manchego': {
    name_es: "Manchego y Aceitunas",
    name_de: "Manchego & Oliven",
    desc_de: "Marinierte Oliven und gereifter Käse",
    tags: ['veg', 'dairy'],
    allergens: ['7']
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
    name_es: "Dorada Royal",
    name_de: "Dorade Royal",
    desc_de: "Im Ganzen gegrillt mit frischen Kräutern, Zitrone und Salatbouquet.",
    tags: ['fish'],
    allergens: ['4']
  },
  'veggie_tapas_platte': {
    name_es: "Plato de Tapas Vegetarianas",
    name_de: "Vegetarische Tapas-Platte",
    desc_de: "Eine bunte Auswahl unserer besten fleischlosen Kreationen.",
    tags: ['veg'],
    allergens: ['1', '7', '8']
  },
};

export const MENU_BLOCKS: MenuBlock[] = [
  {
    id: 'tapas-block',
    title: 'Tapas',
    temp: 'warm',
    price: 'ab 7,50 €',
    dishIds: ['datteln', 'pimientos', 'gambas', 'chorizo', 'albondigas', 'manchego'],
    short_de: 'Unsere Auswahl an kleinen Köstlichkeiten, die wöchentlich für Sie frisch zusammengestellt wird.',
    sharing_hint: 'Ideal zum Teilen und Probieren für den ganzen Tisch.'
  },
  {
    id: 'hauptspeisen-block',
    title: 'Hauptspeisen',
    temp: 'warm',
    price: 'ab 19,50 €',
    dishIds: ['paella', 'lammkarree', 'dorade', 'veggie_tapas_platte'],
    short_de: 'Herzhafte Gerichte für den großen Hunger, inspiriert von den Küsten des Mittelmeers.',
    sharing_hint: 'Fragen Sie nach unseren Empfehlungen des Tages.'
  }
];
