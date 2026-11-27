const RECIPES = [
  {
    "id": 1,
    "name": "Protein-Porridge mit Banane",
    "meal": "Frühstück",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung",
      "Ausdauer"
    ],
    "mins": 10,
    "kcal": 520,
    "protein": 23,
    "carbs": 76,
    "fat": 14,
    "fiber": 11,
    "salt": 0.2,
    "items": [
      {
        "name": "Haferflocken",
        "amount": 60,
        "unit": "g"
      },
      {
        "name": "Sojadrink",
        "amount": 200,
        "unit": "ml"
      },
      {
        "name": "Banane",
        "amount": 1,
        "unit": "Stück"
      },
      {
        "name": "Erdnussmus",
        "amount": 15,
        "unit": "g"
      },
      {
        "name": "Chiasamen",
        "amount": 8,
        "unit": "g"
      }
    ],
    "emoji": "🥣"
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
      "Abnehmen",
      "Leistung"
    ],
    "mins": 5,
    "kcal": 385,
    "protein": 31,
    "carbs": 43,
    "fat": 9,
    "fiber": 7,
    "salt": 0.2,
    "items": [
      {
        "name": "Skyr",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "Beerenmix",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "Haferflocken",
        "amount": 35,
        "unit": "g"
      },
      {
        "name": "Mandeln",
        "amount": 10,
        "unit": "g"
      },
      {
        "name": "Honig",
        "amount": 5,
        "unit": "g"
      }
    ],
    "emoji": "🫐"
  },
  {
    "id": 3,
    "name": "Rührei-Vollkorn-Toast",
    "meal": "Frühstück",
    "diet": [
      "vegetarisch"
    ],
    "goals": [
      "Leistung",
      "Alltag",
      "Muskelaufbau"
    ],
    "mins": 12,
    "kcal": 430,
    "protein": 25,
    "carbs": 39,
    "fat": 18,
    "fiber": 6,
    "salt": 1.2,
    "items": [
      {
        "name": "Eier",
        "amount": 2,
        "unit": "Stück"
      },
      {
        "name": "Vollkorntoast",
        "amount": 2,
        "unit": "Scheiben"
      },
      {
        "name": "Babyspinat",
        "amount": 40,
        "unit": "g"
      },
      {
        "name": "Tomaten",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Rapsöl",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "emoji": "🍳"
  },
  {
    "id": 4,
    "name": "Hähnchen-Reis-Bowl",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "mins": 25,
    "kcal": 610,
    "protein": 46,
    "carbs": 75,
    "fat": 13,
    "fiber": 7,
    "salt": 1.4,
    "items": [
      {
        "name": "Hähnchenbrust",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "Basmatireis (trocken)",
        "amount": 75,
        "unit": "g"
      },
      {
        "name": "Brokkoli",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "Karotte",
        "amount": 60,
        "unit": "g"
      },
      {
        "name": "Olivenöl",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "emoji": "🍗"
  },
  {
    "id": 5,
    "name": "Lachs mit Kartoffeln & Bohnen",
    "meal": "Abendessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Leistung",
      "Muskelaufbau",
      "Alltag"
    ],
    "mins": 30,
    "kcal": 640,
    "protein": 39,
    "carbs": 58,
    "fat": 25,
    "fiber": 9,
    "salt": 1.1,
    "items": [
      {
        "name": "Lachsfilet",
        "amount": 140,
        "unit": "g"
      },
      {
        "name": "Kartoffeln",
        "amount": 220,
        "unit": "g"
      },
      {
        "name": "Grüne Bohnen",
        "amount": 120,
        "unit": "g"
      },
      {
        "name": "Zitrone",
        "amount": 0.5,
        "unit": "Stück"
      },
      {
        "name": "Olivenöl",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "emoji": "🐟"
  },
  {
    "id": 6,
    "name": "Linsen-Bolognese",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Ausdauer",
      "Alltag",
      "Abnehmen"
    ],
    "mins": 30,
    "kcal": 560,
    "protein": 27,
    "carbs": 88,
    "fat": 9,
    "fiber": 17,
    "salt": 1.5,
    "items": [
      {
        "name": "Rote Linsen (trocken)",
        "amount": 70,
        "unit": "g"
      },
      {
        "name": "Vollkornnudeln (trocken)",
        "amount": 75,
        "unit": "g"
      },
      {
        "name": "Passata",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "Zwiebel",
        "amount": 40,
        "unit": "g"
      },
      {
        "name": "Karotte",
        "amount": 60,
        "unit": "g"
      }
    ],
    "emoji": "🍝"
  },
  {
    "id": 7,
    "name": "Rindfleisch-Burrito-Bowl",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "mins": 25,
    "kcal": 660,
    "protein": 43,
    "carbs": 78,
    "fat": 19,
    "fiber": 12,
    "salt": 1.6,
    "items": [
      {
        "name": "Rinderhack mager",
        "amount": 130,
        "unit": "g"
      },
      {
        "name": "Reis (trocken)",
        "amount": 65,
        "unit": "g"
      },
      {
        "name": "Kidneybohnen",
        "amount": 70,
        "unit": "g"
      },
      {
        "name": "Mais",
        "amount": 40,
        "unit": "g"
      },
      {
        "name": "Tomaten",
        "amount": 80,
        "unit": "g"
      }
    ],
    "emoji": "🥩"
  },
  {
    "id": 8,
    "name": "Tofu-Gemüse-Wok",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Alltag",
      "Ausdauer"
    ],
    "mins": 20,
    "kcal": 570,
    "protein": 29,
    "carbs": 72,
    "fat": 17,
    "fiber": 8,
    "salt": 1.7,
    "items": [
      {
        "name": "Tofu",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "Basmatireis (trocken)",
        "amount": 65,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Zucchini",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Sojasauce",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "emoji": "🥢"
  },
  {
    "id": 9,
    "name": "Puten-Couscous-Salat",
    "meal": "Mittagessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Abnehmen",
      "Leistung",
      "Alltag"
    ],
    "mins": 20,
    "kcal": 535,
    "protein": 42,
    "carbs": 58,
    "fat": 12,
    "fiber": 7,
    "salt": 1.5,
    "items": [
      {
        "name": "Putenbrust",
        "amount": 130,
        "unit": "g"
      },
      {
        "name": "Couscous (trocken)",
        "amount": 65,
        "unit": "g"
      },
      {
        "name": "Gurke",
        "amount": 70,
        "unit": "g"
      },
      {
        "name": "Tomaten",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Feta",
        "amount": 25,
        "unit": "g"
      }
    ],
    "emoji": "🥗"
  },
  {
    "id": 10,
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
    "mins": 25,
    "kcal": 590,
    "protein": 22,
    "carbs": 85,
    "fat": 17,
    "fiber": 13,
    "salt": 1.4,
    "items": [
      {
        "name": "Kichererbsen",
        "amount": 130,
        "unit": "g"
      },
      {
        "name": "Kokosmilch light",
        "amount": 80,
        "unit": "ml"
      },
      {
        "name": "Reis (trocken)",
        "amount": 65,
        "unit": "g"
      },
      {
        "name": "Babyspinat",
        "amount": 50,
        "unit": "g"
      },
      {
        "name": "Currypaste",
        "amount": 10,
        "unit": "g"
      }
    ],
    "emoji": "🍛"
  },
  {
    "id": 11,
    "name": "Thunfisch-Vollkorn-Wrap",
    "meal": "Mittagessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung",
      "Abnehmen"
    ],
    "mins": 15,
    "kcal": 490,
    "protein": 38,
    "carbs": 54,
    "fat": 12,
    "fiber": 8,
    "salt": 1.7,
    "items": [
      {
        "name": "Thunfisch im eigenen Saft",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "Vollkornwrap",
        "amount": 1,
        "unit": "Stück"
      },
      {
        "name": "Naturjoghurt",
        "amount": 40,
        "unit": "g"
      },
      {
        "name": "Blattsalat",
        "amount": 30,
        "unit": "g"
      },
      {
        "name": "Mais",
        "amount": 40,
        "unit": "g"
      }
    ],
    "emoji": "🌯"
  },
  {
    "id": 12,
    "name": "Pesto-Hähnchen-Pasta",
    "meal": "Abendessen",
    "diet": [
      "omnivor"
    ],
    "goals": [
      "Muskelaufbau",
      "Leistung"
    ],
    "mins": 25,
    "kcal": 650,
    "protein": 45,
    "carbs": 75,
    "fat": 18,
    "fiber": 8,
    "salt": 1.8,
    "items": [
      {
        "name": "Vollkornnudeln (trocken)",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Hähnchenbrust",
        "amount": 120,
        "unit": "g"
      },
      {
        "name": "Pesto",
        "amount": 20,
        "unit": "g"
      },
      {
        "name": "Kirschtomaten",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "Rucola",
        "amount": 15,
        "unit": "g"
      }
    ],
    "emoji": "🍝"
  },
  {
    "id": 13,
    "name": "Falafel-Pita mit Hummus",
    "meal": "Mittagessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Alltag",
      "Ausdauer"
    ],
    "mins": 20,
    "kcal": 590,
    "protein": 21,
    "carbs": 76,
    "fat": 22,
    "fiber": 12,
    "salt": 1.8,
    "items": [
      {
        "name": "Falafel",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "Vollkornpita",
        "amount": 1,
        "unit": "Stück"
      },
      {
        "name": "Hummus",
        "amount": 35,
        "unit": "g"
      },
      {
        "name": "Gurke",
        "amount": 50,
        "unit": "g"
      },
      {
        "name": "Tomaten",
        "amount": 60,
        "unit": "g"
      }
    ],
    "emoji": "🧆"
  },
  {
    "id": 14,
    "name": "Garnelen-Reis-Pfanne",
    "meal": "Abendessen",
    "diet": [
      "pescetarisch"
    ],
    "goals": [
      "Leistung",
      "Abnehmen"
    ],
    "mins": 20,
    "kcal": 525,
    "protein": 36,
    "carbs": 68,
    "fat": 10,
    "fiber": 6,
    "salt": 1.5,
    "items": [
      {
        "name": "Garnelen",
        "amount": 140,
        "unit": "g"
      },
      {
        "name": "Reis (trocken)",
        "amount": 70,
        "unit": "g"
      },
      {
        "name": "Erbsen",
        "amount": 60,
        "unit": "g"
      },
      {
        "name": "Paprika",
        "amount": 70,
        "unit": "g"
      },
      {
        "name": "Limette",
        "amount": 0.5,
        "unit": "Stück"
      }
    ],
    "emoji": "🍤"
  },
  {
    "id": 15,
    "name": "Chili sin Carne",
    "meal": "Abendessen",
    "diet": [
      "vegan",
      "vegetarisch"
    ],
    "goals": [
      "Muskelaufbau",
      "Ausdauer",
      "Alltag"
    ],
    "mins": 30,
    "kcal": 615,
    "protein": 31,
    "carbs": 88,
    "fat": 13,
    "fiber": 16,
    "salt": 1.7,
    "items": [
      {
        "name": "Kidneybohnen",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "Sojagranulat (trocken)",
        "amount": 35,
        "unit": "g"
      },
      {
        "name": "Mais",
        "amount": 50,
        "unit": "g"
      },
      {
        "name": "Passata",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "Reis (trocken)",
        "amount": 55,
        "unit": "g"
      }
    ],
    "emoji": "🌶️"
  }
];
