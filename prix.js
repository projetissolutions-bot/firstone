// Prix des ingrédients au Québec ($ CA) — FICHIER GÉNÉRÉ par outils/maj-prix.js, modifiable à la main.
// prix : prix par « par » (kg, L ou unité) ; poids : kg par pièce (conversion pièces <-> kg) ;
// statcan : motif de recherche du produit dans le tableau 18-10-0245-01 de Statistique Canada.
// magasins.coef : écart de prix de l'enseigne par rapport à la moyenne québécoise (1 = moyenne).
const PRIX_DATA = {
  "devise": "CAD",
  "source": "Statistique Canada, tableau 18-10-0245-01 (Québec, 2026-10) + estimations",
  "miseAJour": "2026-12-11",
  "magasins": [
    {
      "id": "costco",
      "nom": "Costco",
      "coef": 0.85
    },
    {
      "id": "superc",
      "nom": "Super C",
      "coef": 0.9
    },
    {
      "id": "walmart",
      "nom": "Walmart",
      "coef": 0.93
    }
  ],
  "ingredients": {
    "ail": {
      "prix": 0.15,
      "par": "unité"
    },
    "aubergine": {
      "prix": 2,
      "par": "unité",
      "poids": 0.35
    },
    "avocat": {
      "prix": 1.52,
      "par": "unité",
      "poids": 0.2,
      "statcan": "Avocado",
      "sourcePrix": "StatCan 2026-10"
    },
    "baguette": {
      "prix": 3,
      "par": "unité"
    },
    "basilic": {
      "prix": 2.5,
      "par": "unité"
    },
    "beurre": {
      "prix": 12.09,
      "par": "kg",
      "statcan": "^Butter",
      "sourcePrix": "StatCan 2026-10"
    },
    "bouillon de légumes": {
      "prix": 3,
      "par": "L"
    },
    "bouquet garni": {
      "prix": 2.5,
      "par": "unité"
    },
    "brocoli": {
      "prix": 2.28,
      "par": "unité",
      "poids": 0.4,
      "statcan": "Broccoli",
      "sourcePrix": "StatCan 2026-10"
    },
    "bœuf haché": {
      "prix": 16.36,
      "par": "kg",
      "statcan": "Ground beef",
      "sourcePrix": "StatCan 2026-10"
    },
    "bœuf à braiser": {
      "prix": 22.31,
      "par": "kg",
      "statcan": "Beef stewing",
      "sourcePrix": "StatCan 2026-10"
    },
    "cabillaud": {
      "prix": 4.5,
      "par": "unité",
      "poids": 0.15
    },
    "cacahuètes": {
      "prix": 9.91,
      "par": "kg",
      "statcan": "Peanuts",
      "sourcePrix": "StatCan 2026-10"
    },
    "carotte": {
      "prix": 1.79,
      "par": "kg",
      "poids": 0.12,
      "statcan": "^Carrots",
      "sourcePrix": "StatCan 2026-10"
    },
    "champignons": {
      "prix": 9.38,
      "par": "kg",
      "statcan": "Mushrooms",
      "sourcePrix": "StatCan 2026-10"
    },
    "chapelure": {
      "prix": 6,
      "par": "kg"
    },
    "cheddar": {
      "prix": 0.35,
      "par": "unité",
      "poids": 0.02
    },
    "chou rouge": {
      "prix": 2.03,
      "par": "kg",
      "statcan": "Cabbage",
      "sourcePrix": "StatCan 2026-10"
    },
    "ciboulette": {
      "prix": 2.5,
      "par": "unité"
    },
    "citron": {
      "prix": 1.09,
      "par": "unité",
      "poids": 0.12,
      "statcan": "Lemons",
      "sourcePrix": "StatCan 2026-10"
    },
    "citron confit": {
      "prix": 2,
      "par": "unité"
    },
    "citron vert": {
      "prix": 0.8,
      "par": "unité",
      "poids": 0.07,
      "statcan": "Limes",
      "sourcePrix": "StatCan 2026-10"
    },
    "concombre": {
      "prix": 1.64,
      "par": "unité",
      "poids": 0.35,
      "statcan": "Cucumber",
      "sourcePrix": "StatCan 2026-10"
    },
    "coulis de tomate": {
      "prix": 6.68,
      "par": "kg",
      "statcan": "Tomato sauce|Pasta sauce",
      "sourcePrix": "StatCan 2026-10"
    },
    "courgette": {
      "prix": 1.5,
      "par": "unité",
      "poids": 0.25,
      "statcan": "Zucchini"
    },
    "crevettes": {
      "prix": 26.63,
      "par": "kg",
      "statcan": "Shrimp",
      "sourcePrix": "StatCan 2026-10"
    },
    "crème fraîche": {
      "prix": 4.4,
      "par": "L",
      "statcan": "^(Table |Whipping )?cream(?! cheese)",
      "sourcePrix": "StatCan 2026-10"
    },
    "cuisses de poulet": {
      "prix": 1.44,
      "par": "unité",
      "poids": 0.25,
      "statcan": "Chicken drumsticks|Chicken thighs",
      "sourcePrix": "StatCan 2026-10"
    },
    "emmental râpé": {
      "prix": 22,
      "par": "kg"
    },
    "farine": {
      "prix": 1.98,
      "par": "kg",
      "statcan": "^Wheat flour|^Flour",
      "sourcePrix": "StatCan 2026-10"
    },
    "farine de sarrasin": {
      "prix": 8,
      "par": "kg"
    },
    "fenouil": {
      "prix": 3,
      "par": "unité"
    },
    "filets de colin": {
      "prix": 18,
      "par": "kg"
    },
    "filets de poulet": {
      "prix": 13.99,
      "par": "kg",
      "statcan": "Chicken breasts",
      "sourcePrix": "StatCan 2026-10"
    },
    "frites surgelées": {
      "prix": 4.5,
      "par": "kg",
      "statcan": "French fries"
    },
    "fromage frais": {
      "prix": 14,
      "par": "kg",
      "statcan": "Cream cheese"
    },
    "gingembre": {
      "prix": 0.8,
      "par": "unité"
    },
    "gnocchis": {
      "prix": 7,
      "par": "kg"
    },
    "haricots rouges": {
      "prix": 3.26,
      "par": "kg",
      "statcan": "Canned beans|Kidney beans",
      "sourcePrix": "StatCan 2026-10"
    },
    "haricots verts": {
      "prix": 7,
      "par": "kg"
    },
    "herbes de provence": {
      "prix": 0,
      "par": "unité"
    },
    "jambon": {
      "prix": 0.6,
      "par": "unité",
      "poids": 0.025,
      "statcan": "^(Sliced )?ham\\b"
    },
    "jaune d'œuf": {
      "prix": 0.45,
      "par": "unité"
    },
    "lait": {
      "prix": 2.87,
      "par": "L",
      "statcan": "^Milk",
      "sourcePrix": "StatCan 2026-10"
    },
    "lait de coco": {
      "prix": 6,
      "par": "L"
    },
    "lardons": {
      "prix": 14.46,
      "par": "kg",
      "statcan": "^Bacon",
      "sourcePrix": "StatCan 2026-10"
    },
    "lasagnes": {
      "prix": 0.25,
      "par": "unité"
    },
    "lentilles corail": {
      "prix": 3.26,
      "par": "kg",
      "statcan": "Lentils",
      "sourcePrix": "StatCan 2026-10"
    },
    "menthe": {
      "prix": 2.5,
      "par": "unité"
    },
    "moules": {
      "prix": 7,
      "par": "kg"
    },
    "mozzarella": {
      "prix": 16,
      "par": "kg"
    },
    "navet": {
      "prix": 2,
      "par": "unité"
    },
    "nouilles": {
      "prix": 6,
      "par": "kg"
    },
    "nouilles de riz": {
      "prix": 7,
      "par": "kg"
    },
    "oignon": {
      "prix": 4.52,
      "par": "kg",
      "poids": 0.15,
      "statcan": "^Onions",
      "sourcePrix": "StatCan 2026-10"
    },
    "oignon rouge": {
      "prix": 0.8,
      "par": "unité"
    },
    "olives noires": {
      "prix": 15,
      "par": "kg"
    },
    "olives vertes": {
      "prix": 15,
      "par": "kg"
    },
    "pain de mie": {
      "prix": 0.18,
      "par": "unité",
      "statcan": "^White bread",
      "poids": 0.03,
      "sourcePrix": "StatCan 2026-10"
    },
    "pains à burger": {
      "prix": 0.7,
      "par": "unité"
    },
    "parmesan": {
      "prix": 35,
      "par": "kg"
    },
    "persil": {
      "prix": 2,
      "par": "unité"
    },
    "poireau": {
      "prix": 2,
      "par": "unité"
    },
    "pois chiches": {
      "prix": 4,
      "par": "kg",
      "statcan": "Chickpeas"
    },
    "poivron": {
      "prix": 1.07,
      "par": "unité",
      "poids": 0.18,
      "statcan": "Peppers",
      "sourcePrix": "StatCan 2026-10"
    },
    "pomme de terre": {
      "prix": 1.1,
      "par": "kg",
      "poids": 0.2,
      "statcan": "^Potatoes",
      "sourcePrix": "StatCan 2026-10"
    },
    "poulet entier (1,5 kg)": {
      "prix": 14.77,
      "par": "unité",
      "poids": 1.5,
      "statcan": "Whole chicken",
      "sourcePrix": "StatCan 2026-10"
    },
    "pousses de soja": {
      "prix": 6,
      "par": "kg"
    },
    "pâte brisée": {
      "prix": 4,
      "par": "unité"
    },
    "pâtes à pizza": {
      "prix": 3.5,
      "par": "unité"
    },
    "quinoa": {
      "prix": 10,
      "par": "kg"
    },
    "reblochon": {
      "prix": 18,
      "par": "unité"
    },
    "riz": {
      "prix": 5.34,
      "par": "kg",
      "statcan": "^White rice|^Rice",
      "sourcePrix": "StatCan 2026-10"
    },
    "riz arborio": {
      "prix": 8,
      "par": "kg"
    },
    "riz basmati": {
      "prix": 5,
      "par": "kg"
    },
    "salade": {
      "prix": 3.26,
      "par": "unité",
      "statcan": "Romaine|Lettuce",
      "sourcePrix": "StatCan 2026-10"
    },
    "saumon": {
      "prix": 3.66,
      "par": "unité",
      "poids": 0.15,
      "statcan": "Salmon",
      "sourcePrix": "StatCan 2026-10"
    },
    "semoule": {
      "prix": 5,
      "par": "kg"
    },
    "spaghetti": {
      "prix": 6.62,
      "par": "kg",
      "statcan": "^Dry.*pasta|^Pasta|Spaghetti",
      "sourcePrix": "StatCan 2026-10"
    },
    "steaks hachés": {
      "prix": 2.5,
      "par": "unité",
      "poids": 0.12
    },
    "sucre": {
      "prix": 1.2,
      "par": "kg",
      "statcan": "^White sugar|^Sugar",
      "sourcePrix": "StatCan 2026-10"
    },
    "thon": {
      "prix": 2.3,
      "par": "unité",
      "statcan": "tuna"
    },
    "tofu ferme": {
      "prix": 7.94,
      "par": "kg",
      "statcan": "Tofu",
      "sourcePrix": "StatCan 2026-10"
    },
    "tomate": {
      "prix": 0.89,
      "par": "unité",
      "poids": 0.15,
      "statcan": "^Tomatoes",
      "sourcePrix": "StatCan 2026-10"
    },
    "tomates cerises": {
      "prix": 9,
      "par": "kg"
    },
    "tomates concassées": {
      "prix": 2.69,
      "par": "kg",
      "statcan": "Canned tomatoes",
      "sourcePrix": "StatCan 2026-10"
    },
    "veau (épaule)": {
      "prix": 28,
      "par": "kg"
    },
    "vin blanc": {
      "prix": 16,
      "par": "L"
    },
    "vin rouge": {
      "prix": 16,
      "par": "L"
    },
    "échalote": {
      "prix": 0.5,
      "par": "unité"
    },
    "échine de porc": {
      "prix": 9.31,
      "par": "kg",
      "statcan": "Pork loin|Pork shoulder",
      "sourcePrix": "StatCan 2026-10"
    },
    "épinards": {
      "prix": 8.07,
      "par": "kg",
      "statcan": "Spinach",
      "sourcePrix": "StatCan 2026-10"
    },
    "œuf": {
      "prix": 0.34,
      "par": "unité",
      "statcan": "^Eggs",
      "sourcePrix": "StatCan 2026-10"
    },
    "céleri": {
      "prix": 2.27,
      "par": "unité",
      "poids": 0.05,
      "statcan": "^Celery",
      "sourcePrix": "StatCan 2026-10"
    }
  }
};
