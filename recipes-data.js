const RECIPES = [
  {
    "id": 1,
    "name": "Power-Porridge mit Banane",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch",
      "vegan"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung",
      "Alltag"
    ],
    "ingredients": [
      "Haferflocken",
      "Banane",
      "Sojadrink",
      "Erdnussmus",
      "Chiasamen"
    ],
    "kcal": 520,
    "protein": 19,
    "carbs": 75,
    "fat": 16,
    "minutes": 10
  },
  {
    "id": 2,
    "name": "Skyr-Beeren-Bowl",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung",
      "Abnehmen"
    ],
    "ingredients": [
      "Skyr",
      "Beeren",
      "Haferflocken",
      "Mandeln",
      "Honig"
    ],
    "kcal": 390,
    "protein": 29,
    "carbs": 43,
    "fat": 10,
    "minutes": 8
  },
  {
    "id": 3,
    "name": "Tofu-Scramble-Toast",
    "meal": "Frühstück",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Leistung",
      "Alltag"
    ],
    "ingredients": [
      "Tofu",
      "Vollkorntoast",
      "Spinat",
      "Tomaten",
      "Kurkuma"
    ],
    "kcal": 410,
    "protein": 25,
    "carbs": 42,
    "fat": 15,
    "minutes": 9
  },
  {
    "id": 4,
    "name": "Overnight Oats Apfel-Zimt",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch",
      "vegan"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Haferflocken",
      "Sojajoghurt",
      "Apfel",
      "Zimt",
      "Walnüsse"
    ],
    "kcal": 440,
    "protein": 16,
    "carbs": 62,
    "fat": 15,
    "minutes": 9
  },
  {
    "id": 5,
    "name": "Protein-Pancakes",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Eier",
      "Magerquark",
      "Haferflocken",
      "Beeren",
      "Backpulver"
    ],
    "kcal": 480,
    "protein": 35,
    "carbs": 52,
    "fat": 13,
    "minutes": 10
  },
  {
    "id": 6,
    "name": "Chia-Pudding Mango",
    "meal": "Frühstück",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Abnehmen"
    ],
    "ingredients": [
      "Chiasamen",
      "Haferdrink",
      "Mango",
      "Sojajoghurt"
    ],
    "kcal": 360,
    "protein": 12,
    "carbs": 42,
    "fat": 16,
    "minutes": 8
  },
  {
    "id": 7,
    "name": "Hüttenkäse-Bagel",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Vollkornbagel",
      "Hüttenkäse",
      "Gurke",
      "Tomate"
    ],
    "kcal": 430,
    "protein": 27,
    "carbs": 55,
    "fat": 10,
    "minutes": 8
  },
  {
    "id": 8,
    "name": "Bananen-Erdnuss-Smoothie",
    "meal": "Snack",
    "diet": [
      "vegetarisch",
      "vegan"
    ],
    "goals": [
      "Ausdauer",
      "Muskelaufbau"
    ],
    "ingredients": [
      "Banane",
      "Sojadrink",
      "Erdnussmus",
      "Haferflocken"
    ],
    "kcal": 390,
    "protein": 16,
    "carbs": 52,
    "fat": 14,
    "minutes": 5
  },
  {
    "id": 9,
    "name": "Vollkornbrot Avocado-Ei",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Leistung"
    ],
    "ingredients": [
      "Vollkornbrot",
      "Ei",
      "Avocado",
      "Kresse"
    ],
    "kcal": 420,
    "protein": 19,
    "carbs": 39,
    "fat": 20,
    "minutes": 8
  },
  {
    "id": 10,
    "name": "Quark-Kirsch-Müsli",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Abnehmen"
    ],
    "ingredients": [
      "Magerquark",
      "Kirschen",
      "Haferflocken",
      "Leinsamen"
    ],
    "kcal": 400,
    "protein": 32,
    "carbs": 48,
    "fat": 9,
    "minutes": 7
  },
  {
    "id": 11,
    "name": "Chicken-Rice-Bowl",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Hähnchenbrust",
      "Reis",
      "Brokkoli",
      "Karotte",
      "Olivenöl"
    ],
    "kcal": 610,
    "protein": 43,
    "carbs": 72,
    "fat": 15,
    "minutes": 25
  },
  {
    "id": 12,
    "name": "Linsen-Bolognese",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Linsen",
      "Vollkornnudeln",
      "Passata",
      "Zwiebel",
      "Karotte"
    ],
    "kcal": 560,
    "protein": 27,
    "carbs": 88,
    "fat": 9,
    "minutes": 30
  },
  {
    "id": 13,
    "name": "Lachs mit Kartoffeln",
    "meal": "Abendessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Leistung",
      "Muskelaufbau"
    ],
    "ingredients": [
      "Lachs",
      "Kartoffeln",
      "grüne Bohnen",
      "Zitrone"
    ],
    "kcal": 620,
    "protein": 39,
    "carbs": 58,
    "fat": 23,
    "minutes": 30
  },
  {
    "id": 14,
    "name": "Tofu-Gemüse-Wok",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Alltag"
    ],
    "ingredients": [
      "Tofu",
      "Basmatireis",
      "Paprika",
      "Zucchini",
      "Sojasauce"
    ],
    "kcal": 570,
    "protein": 28,
    "carbs": 70,
    "fat": 18,
    "minutes": 20
  },
  {
    "id": 15,
    "name": "Puten-Couscous-Salat",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Abnehmen",
      "Leistung"
    ],
    "ingredients": [
      "Putenbrust",
      "Couscous",
      "Gurke",
      "Tomate",
      "Feta"
    ],
    "kcal": 520,
    "protein": 40,
    "carbs": 55,
    "fat": 12,
    "minutes": 20
  },
  {
    "id": 16,
    "name": "Kichererbsen-Curry",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Kichererbsen",
      "Kokosmilch light",
      "Reis",
      "Spinat",
      "Curry"
    ],
    "kcal": 590,
    "protein": 21,
    "carbs": 83,
    "fat": 18,
    "minutes": 25
  },
  {
    "id": 17,
    "name": "Thunfisch-Vollkorn-Wrap",
    "meal": "Mittagessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Thunfisch",
      "Vollkornwrap",
      "Joghurt",
      "Salat",
      "Mais"
    ],
    "kcal": 490,
    "protein": 38,
    "carbs": 54,
    "fat": 12,
    "minutes": 15
  },
  {
    "id": 18,
    "name": "Rindfleisch-Burrito-Bowl",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Rinderhack mager",
      "Reis",
      "Kidneybohnen",
      "Mais",
      "Tomate"
    ],
    "kcal": 650,
    "protein": 42,
    "carbs": 76,
    "fat": 18,
    "minutes": 25
  },
  {
    "id": 19,
    "name": "Quinoa-Feta-Bowl",
    "meal": "Mittagessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Abnehmen"
    ],
    "ingredients": [
      "Quinoa",
      "Feta",
      "Gurke",
      "Tomate",
      "Kichererbsen"
    ],
    "kcal": 540,
    "protein": 23,
    "carbs": 62,
    "fat": 20,
    "minutes": 25
  },
  {
    "id": 20,
    "name": "Süßkartoffel-Bohnen-Blech",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Süßkartoffel",
      "schwarze Bohnen",
      "Paprika",
      "Avocado"
    ],
    "kcal": 560,
    "protein": 18,
    "carbs": 82,
    "fat": 16,
    "minutes": 35
  },
  {
    "id": 21,
    "name": "Pesto-Hähnchen-Pasta",
    "meal": "Abendessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Vollkornnudeln",
      "Hähnchen",
      "Pesto",
      "Tomaten",
      "Rucola"
    ],
    "kcal": 650,
    "protein": 45,
    "carbs": 75,
    "fat": 18,
    "minutes": 25
  },
  {
    "id": 22,
    "name": "Edamame-Nudelpfanne",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Ausdauer"
    ],
    "ingredients": [
      "Edamame",
      "Reisnudeln",
      "Karotte",
      "Pak Choi",
      "Sesam"
    ],
    "kcal": 580,
    "protein": 27,
    "carbs": 78,
    "fat": 17,
    "minutes": 20
  },
  {
    "id": 23,
    "name": "Ofengemüse mit Halloumi",
    "meal": "Abendessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Abnehmen"
    ],
    "ingredients": [
      "Halloumi",
      "Zucchini",
      "Paprika",
      "Aubergine",
      "Kartoffeln"
    ],
    "kcal": 610,
    "protein": 29,
    "carbs": 55,
    "fat": 28,
    "minutes": 35
  },
  {
    "id": 24,
    "name": "Garnelen-Reis-Pfanne",
    "meal": "Abendessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Leistung",
      "Abnehmen"
    ],
    "ingredients": [
      "Garnelen",
      "Reis",
      "Erbsen",
      "Paprika",
      "Limette"
    ],
    "kcal": 520,
    "protein": 35,
    "carbs": 68,
    "fat": 9,
    "minutes": 20
  },
  {
    "id": 25,
    "name": "Falafel-Pita",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Ausdauer"
    ],
    "ingredients": [
      "Falafel",
      "Vollkornpita",
      "Hummus",
      "Salat",
      "Gurke"
    ],
    "kcal": 590,
    "protein": 21,
    "carbs": 76,
    "fat": 22,
    "minutes": 20
  },
  {
    "id": 26,
    "name": "Chili sin Carne",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Muskelaufbau"
    ],
    "ingredients": [
      "Kidneybohnen",
      "Mais",
      "Sojagranulat",
      "Tomaten",
      "Reis"
    ],
    "kcal": 620,
    "protein": 31,
    "carbs": 89,
    "fat": 12,
    "minutes": 30
  },
  {
    "id": 27,
    "name": "Spinat-Ricotta-Lasagne",
    "meal": "Abendessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Alltag"
    ],
    "ingredients": [
      "Lasagneplatten",
      "Ricotta",
      "Spinat",
      "Passata",
      "Mozzarella"
    ],
    "kcal": 630,
    "protein": 32,
    "carbs": 67,
    "fat": 23,
    "minutes": 45
  },
  {
    "id": 28,
    "name": "Hähnchen-Soba-Salat",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Abnehmen",
      "Leistung"
    ],
    "ingredients": [
      "Hähnchen",
      "Sobanudeln",
      "Edamame",
      "Gurke",
      "Sesam"
    ],
    "kcal": 540,
    "protein": 42,
    "carbs": 58,
    "fat": 14,
    "minutes": 20
  },
  {
    "id": 29,
    "name": "Bulgur-Gemüse-Pfanne",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Ausdauer"
    ],
    "ingredients": [
      "Bulgur",
      "Aubergine",
      "Zucchini",
      "Tomate",
      "Kichererbsen"
    ],
    "kcal": 530,
    "protein": 19,
    "carbs": 83,
    "fat": 11,
    "minutes": 25
  },
  {
    "id": 30,
    "name": "Ei-Kartoffel-Spinat-Pfanne",
    "meal": "Abendessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Alltag"
    ],
    "ingredients": [
      "Eier",
      "Kartoffeln",
      "Spinat",
      "Zwiebel",
      "Hüttenkäse"
    ],
    "kcal": 510,
    "protein": 31,
    "carbs": 48,
    "fat": 19,
    "minutes": 25
  },
  {
    "id": 31,
    "name": "Dattel-Hafer-Energy-Balls",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Leistung"
    ],
    "ingredients": [
      "Datteln",
      "Haferflocken",
      "Erdnussmus",
      "Kakao"
    ],
    "kcal": 210,
    "protein": 5,
    "carbs": 31,
    "fat": 8,
    "minutes": 10
  },
  {
    "id": 32,
    "name": "Skyr mit Banane und Honig",
    "meal": "Snack",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Skyr",
      "Banane",
      "Honig",
      "Zimt"
    ],
    "kcal": 250,
    "protein": 22,
    "carbs": 38,
    "fat": 1,
    "minutes": 3
  },
  {
    "id": 33,
    "name": "Geröstete Kichererbsen",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Abnehmen",
      "Alltag"
    ],
    "ingredients": [
      "Kichererbsen",
      "Paprikapulver",
      "Olivenöl"
    ],
    "kcal": 190,
    "protein": 9,
    "carbs": 25,
    "fat": 6,
    "minutes": 30
  },
  {
    "id": 34,
    "name": "Hummus-Gemüse-Box",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Abnehmen"
    ],
    "ingredients": [
      "Hummus",
      "Karotte",
      "Gurke",
      "Paprika",
      "Vollkorncracker"
    ],
    "kcal": 260,
    "protein": 8,
    "carbs": 29,
    "fat": 12,
    "minutes": 10
  },
  {
    "id": 35,
    "name": "Protein-Kakao-Shake",
    "meal": "Snack",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau"
    ],
    "ingredients": [
      "Milch",
      "Kakaopulver",
      "Magerquark",
      "Banane"
    ],
    "kcal": 300,
    "protein": 27,
    "carbs": 38,
    "fat": 5,
    "minutes": 5
  },
  {
    "id": 36,
    "name": "Apfel-Mandel-Snack",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Abnehmen"
    ],
    "ingredients": [
      "Apfel",
      "Mandeln"
    ],
    "kcal": 190,
    "protein": 4,
    "carbs": 24,
    "fat": 10,
    "minutes": 2
  },
  {
    "id": 37,
    "name": "Reiswaffeln mit Erdnussmus",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Leistung"
    ],
    "ingredients": [
      "Reiswaffeln",
      "Erdnussmus",
      "Banane"
    ],
    "kcal": 230,
    "protein": 6,
    "carbs": 32,
    "fat": 9,
    "minutes": 3
  },
  {
    "id": 38,
    "name": "Caprese-Vollkorn-Sandwich",
    "meal": "Snack",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Leistung"
    ],
    "ingredients": [
      "Vollkornbrot",
      "Mozzarella",
      "Tomate",
      "Basilikum"
    ],
    "kcal": 340,
    "protein": 19,
    "carbs": 38,
    "fat": 12,
    "minutes": 8
  },
  {
    "id": 39,
    "name": "Sojajoghurt-Beeren-Smoothie",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Ausdauer"
    ],
    "ingredients": [
      "Sojajoghurt",
      "Beeren",
      "Banane",
      "Haferflocken"
    ],
    "kcal": 280,
    "protein": 13,
    "carbs": 42,
    "fat": 7,
    "minutes": 5
  },
  {
    "id": 40,
    "name": "Thunfisch-Reis-Salat",
    "meal": "Mittagessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Leistung",
      "Abnehmen"
    ],
    "ingredients": [
      "Thunfisch",
      "Reis",
      "Gurke",
      "Mais",
      "Joghurt"
    ],
    "kcal": 470,
    "protein": 36,
    "carbs": 56,
    "fat": 9,
    "minutes": 15
  },
  {
    "id": 41,
    "name": "Veggie-Burger mit Bohnenpatty",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Alltag"
    ],
    "ingredients": [
      "Bohnenpatty",
      "Vollkornbrötchen",
      "Salat",
      "Tomate",
      "Ofenkartoffeln"
    ],
    "kcal": 610,
    "protein": 24,
    "carbs": 85,
    "fat": 17,
    "minutes": 35
  },
  {
    "id": 42,
    "name": "Hähnchen-Fajita-Wrap",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Hähnchen",
      "Wrap",
      "Paprika",
      "Zwiebel",
      "Joghurt"
    ],
    "kcal": 560,
    "protein": 42,
    "carbs": 61,
    "fat": 14,
    "minutes": 20
  },
  {
    "id": 43,
    "name": "Miso-Tofu-Suppe mit Nudeln",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Tofu",
      "Miso",
      "Udon-Nudeln",
      "Pak Choi",
      "Frühlingszwiebel"
    ],
    "kcal": 480,
    "protein": 24,
    "carbs": 65,
    "fat": 12,
    "minutes": 20
  },
  {
    "id": 44,
    "name": "Porridge Kakao-Kirsche",
    "meal": "Frühstück",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Haferflocken",
      "Sojadrink",
      "Kirschen",
      "Kakao",
      "Leinsamen"
    ],
    "kcal": 450,
    "protein": 17,
    "carbs": 66,
    "fat": 13,
    "minutes": 10
  },
  {
    "id": 45,
    "name": "Rührei-Bohnen-Tortilla",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Eier",
      "Kidneybohnen",
      "Tortilla",
      "Salsa",
      "Spinat"
    ],
    "kcal": 460,
    "protein": 27,
    "carbs": 48,
    "fat": 17,
    "minutes": 15
  },
  {
    "id": 46,
    "name": "Zitronen-Couscous mit Feta",
    "meal": "Mittagessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Couscous",
      "Feta",
      "Zitrone",
      "Gurke",
      "Kichererbsen"
    ],
    "kcal": 520,
    "protein": 20,
    "carbs": 73,
    "fat": 16,
    "minutes": 15
  },
  {
    "id": 47,
    "name": "Tempeh-Bowl mit Erdnuss-Dressing",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Tempeh",
      "Reis",
      "Rotkohl",
      "Karotte",
      "Erdnussmus"
    ],
    "kcal": 640,
    "protein": 31,
    "carbs": 76,
    "fat": 23,
    "minutes": 25
  },
  {
    "id": 48,
    "name": "Pasta mit Thunfisch-Tomaten-Sauce",
    "meal": "Abendessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "ingredients": [
      "Vollkornnudeln",
      "Thunfisch",
      "Passata",
      "Kapern",
      "Rucola"
    ],
    "kcal": 570,
    "protein": 39,
    "carbs": 75,
    "fat": 11,
    "minutes": 20
  },
  {
    "id": 49,
    "name": "Zucchini-Feta-Omelett",
    "meal": "Abendessen",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Abnehmen",
      "Alltag"
    ],
    "ingredients": [
      "Eier",
      "Zucchini",
      "Feta",
      "Tomaten",
      "Vollkornbrot"
    ],
    "kcal": 430,
    "protein": 27,
    "carbs": 31,
    "fat": 21,
    "minutes": 20
  },
  {
    "id": 50,
    "name": "Bananen-Hafer-Muffins",
    "meal": "Snack",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag"
    ],
    "ingredients": [
      "Banane",
      "Haferflocken",
      "Sojajoghurt",
      "Backpulver",
      "Zimt"
    ],
    "kcal": 220,
    "protein": 7,
    "carbs": 36,
    "fat": 6,
    "minutes": 25
  },
  {
    "id": 51,
    "name": "Linsen-Dal mit Reis",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Muskelaufbau"
    ],
    "ingredients": [
      "rote Linsen",
      "Reis",
      "Tomaten",
      "Kokosmilch light",
      "Spinat"
    ],
    "kcal": 600,
    "protein": 25,
    "carbs": 91,
    "fat": 13,
    "minutes": 30
  }
];
