// ============================================================================
// SECTION 1 : BASE DE DONNÉES DES 21 RECETTES TUNISIENNES
// ============================================================================
const RECETTES = [
  {
    id: "chakchouka",
    nom: "Chakchouka",
    emoji: "🍳",
    alias: ["chakchouka", "chakchuka", "shakshuka"],
    duree: 25,
    personnes: 4,
    difficulte: "Facile",
    tags: ["vegetarien", "sain"],
    cles: ["tomate", "poivron", "oeuf", "oignon", "ail"],
    ingredients: [
      ["Tomates", 6, ""],
      ["Poivrons", 2, ""],
      ["Oignon", 1, ""],
      ["Ail (gousses)", 3, ""],
      ["Œufs", 4, ""],
      ["Huile d'olive", 3, "c. à soupe"],
      ["Harissa", 1, "c. à café"],
      ["Sel", 0, ""]
    ],
    etapes: [
      "Fais revenir l'oignon émincé dans l'huile, puis ajoute les poivrons coupés (10 min).",
      "Ajoute les tomates, l'ail, la harissa et le sel. Laisse mijoter 10 min.",
      "Creuse des puits, casse les œufs dedans et couvre 5 min. Sers avec du pain."
    ],
    astuce: "Ajoute quelques merguez pour une version plus copieuse."
  },
  {
    id: "brik",
    nom: "Brik à l'œuf",
    emoji: "🥟",
    alias: ["brik", "brik a l'oeuf", "brik au thon", "brika"],
    duree: 20,
    personnes: 6,
    difficulte: "Moyen",
    tags: ["street"],
    cles: ["brick", "oeuf", "thon", "persil", "fromage"],
    ingredients: [
      ["Feuilles de brick", 6, ""],
      ["Œufs", 6, ""],
      ["Thon", 240, "g"],
      ["Persil (bouquet)", 1.5, ""],
      ["Câpres", 1.5, "c. à soupe"],
      ["Fromage râpé", 60, "g"],
      ["Huile de friture", 450, "ml"]
    ],
    etapes: [
      "Mélange le thon émietté, le persil haché, les câpres et le fromage.",
      "Pose la garniture sur une feuille, casse un œuf au centre et replie en triangle.",
      "Fais frire 1 à 2 min par face dans l'huile chaude. Égoutte et sers avec du citron."
    ],
    astuce: "Plie la feuille directement dans une assiette pour ne pas casser le jaune."
  },
  {
    id: "couscous-agneau",
    nom: "Couscous à l'agneau",
    emoji: "🍲",
    alias: ["couscous", "couscous a l'agneau", "couscous viande", "kosksi", "kouskous"],
    duree: 90,
    personnes: 6,
    difficulte: "Moyen",
    tags: [],
    cles: ["semoule", "agneau", "pois chiche", "pomme de terre", "carotte", "courgette", "tomate"],
    ingredients: [
      ["Semoule de couscous", 500, "g"],
      ["Viande d'agneau", 600, "g"],
      ["Pois chiches trempés", 150, "g"],
      ["Pommes de terre", 3, ""],
      ["Carottes", 3, ""],
      ["Courgettes", 2, ""],
      ["Concentré de tomate", 2, "c. à soupe"],
      ["Harissa", 1, "c. à soupe"],
      ["Huile d'olive", 4, "c. à soupe"]
    ],
    etapes: [
      "Fais revenir la viande avec l'oignon, le concentré de tomate, la harissa et les épices.",
      "Couvre d'eau, ajoute les pois chiches et laisse cuire 40 min. Ajoute ensuite les légumes.",
      "Fais cuire la semoule à la vapeur en 2 fois en l'arrosant de bouillon avant de servir."
    ],
    astuce: "Ajoute un piment vert frit en décoration sur le dessus du plat."
  },
  {
    id: "couscous-poisson",
    nom: "Couscous au poisson",
    emoji: "🐟",
    alias: ["couscous au poisson", "couscous poisson", "kosksi bel hout", "kosksi bel 7out"],
    duree: 65,
    personnes: 4,
    difficulte: "Moyen",
    tags: ["poisson", "sain"],
    cles: ["semoule", "poisson", "tomate", "poivron", "ail", "citron"],
    ingredients: [
      ["Semoule fine", 400, "g"],
      ["Darnes de poisson (dorade ou mérou)", 600, "g"],
      ["Concentré de tomate", 2, "c. à soupe"],
      ["Ail (gousses)", 4, ""],
      ["Poivrons verts", 2, ""],
      ["Cumin", 1, "c. à café"],
      ["Huile d'olive", 4, "c. à soupe"],
      ["Citron", 1, ""]
    ],
    etapes: [
      "Marine le poisson avec ail pilé, cumin, sel et huile d'olive pendant 20 min.",
      "Prépare une sauce rouge parfumée à l'ail et au cumin, puis plonge le poisson 12 min.",
      "Arrose la semoule cuite à la vapeur avec la sauce et dresse le poisson et les poivrons."
    ],
    astuce: "Ne fais pas trop cuire le poisson pour qu'il reste bien fondant."
  },
  {
    id: "lablabi",
    nom: "Lablabi",
    emoji: "🥣",
    alias: ["lablabi", "lablebi"],
    duree: 45,
    trempage: "12 h",
    personnes: 4,
    difficulte: "Facile",
    tags: ["street", "sain"],
    cles: ["pois chiche", "pain", "ail", "oeuf", "thon", "citron"],
    ingredients: [
      ["Pois chiches secs (trempés la veille)", 300, "g"],
      ["Pain rassis coupé en morceaux", 200, "g"],
      ["Ail (gousses)", 4, ""],
      ["Cumin en poudre", 2, "c. à café"],
      ["Harissa", 2, "c. à café"],
      ["Œufs mollets", 4, ""],
      ["Thon à l'huile", 120, "g"],
      ["Huile d'olive", 4, "c. à soupe"],
      ["Citron", 1, ""]
    ],
    etapes: [
      "Fais cuire les pois chiches dans l'eau avec l'ail et le cumin jusqu'à ce qu'ils soient tendres.",
      "Dispose le pain coupé au fond des bols et arrose généreusement de pois chiches et bouillon.",
      "Ajoute harissa, huile d'olive, jus de citron, thon et un œuf mollet sur chaque bol."
    ],
    astuce: "Mélange tout énergiquement à la cuillère avant de déguster bien chaud."
  },
  {
    id: "salade-mechouia",
    nom: "Salade méchouia",
    emoji: "🥗",
    alias: ["salade mechouia", "mechouia", "slata mechouia"],
    duree: 35,
    personnes: 4,
    difficulte: "Facile",
    tags: ["vegetarien", "sain"],
    cles: ["poivron", "tomate", "ail", "oignon", "thon", "oeuf"],
    ingredients: [
      ["Poivrons verts", 4, ""],
      ["Tomates", 3, ""],
      ["Oignon", 1, ""],
      ["Ail (gousses)", 3, ""],
      ["Huile d'olive", 4, "c. à soupe"],
      ["Carvi (tabel)", 1, "c. à café"],
      ["Thon et œufs durs (décor)", 2, ""]
    ],
    etapes: [
      "Fais griller les poivrons, tomates, oignon et ail au four ou sur le grill.",
      "Enferme-les 10 min dans un sac pour les peler facilement, puis hache-les finement.",
      "Assaisonne d'huile d'olive, sel et carvi, puis décore avec thon, olives et œufs durs."
    ],
    astuce: "Pour une version 100 % végétarienne, retire simplement le thon et les œufs."
  },
  {
    id: "salade-tunisienne",
    nom: "Salade tunisienne",
    emoji: "🥗",
    alias: ["salade tunisienne", "slata tounsia"],
    duree: 15,
    personnes: 4,
    difficulte: "Facile",
    tags: ["vegetarien", "sain"],
    cles: ["tomate", "concombre", "oignon", "poivron", "citron"],
    ingredients: [
      ["Tomates fermes", 3, ""],
      ["Concombre", 1, ""],
      ["Oignon", 1, ""],
      ["Poivron vert", 1, ""],
      ["Pomme", 1, ""],
      ["Menthe séchée", 1, "c. à café"],
      ["Huile d'olive", 3, "c. à soupe"],
      ["Jus de citron", 2, "c. à soupe"]
    ],
    etapes: [
      "Coupe tous les légumes et la pomme en tout petits dés réguliers.",
      "Assaisonne avec l'huile d'olive, le citron, le sel, le poivre et la menthe séchée.",
      "Mélange bien et sers très frais."
    ],
    astuce: "Plus les dés sont coupés finement, meilleure est la salade !"
  },
  {
    id: "ojja-merguez",
    nom: "Ojja merguez",
    emoji: "🌶️",
    alias: ["ojja", "ojja merguez", "3ejja"],
    duree: 25,
    personnes: 4,
    difficulte: "Facile",
    tags: [],
    cles: ["oeuf", "tomate", "poivron", "merguez", "ail"],
    ingredients: [
      ["Merguez", 300, "g"],
      ["Œufs", 4, ""],
      ["Tomates", 4, ""],
      ["Poivrons verts", 2, ""],
      ["Ail (gousses)", 3, ""],
      ["Concentré de tomate", 1, "c. à soupe"],
      ["Harissa", 1, "c. à café"],
      ["Huile d'olive", 2, "c. à soupe"]
    ],
    etapes: [
      "Fais dorer les merguez coupées en tronçons dans une poêle avec un filet d'huile.",
      "Ajoute les poivrons, l'ail, les tomates concassées, le concentré et la harissa. Mijote 12 min.",
      "Casse les œufs par-dessus, laisse prendre le blanc tout en gardant le jaune coulant."
    ],
    astuce: "Parsème de persil frais haché juste avant de servir à la poêle."
  },
  {
    id: "kafteji",
    nom: "Kafteji",
    emoji: "🍆",
    alias: ["kafteji", "kefteji"],
    duree: 40,
    personnes: 4,
    difficulte: "Moyen",
    tags: ["street", "vegetarien"],
    cles: ["pomme de terre", "courgette", "poivron", "tomate", "oeuf", "potiron"],
    ingredients: [
      ["Pommes de terre", 3, ""],
      ["Courgettes", 2, ""],
      ["Poivrons verts", 3, ""],
      ["Tomates", 3, ""],
      ["Potiron (tranche)", 200, "g"],
      ["Œufs", 4, ""],
      ["Persil et oignon hachés", 1, ""]
    ],
    etapes: [
      "Fais frire séparément les pommes de terre, courgettes, potiron et poivrons coupés en dés.",
      "Prépare une sauce tomate à l'ail et fais cuire les œufs au plat.",
      "Hache le tout ensemble au couteau sur une planche et sers avec persil, oignon et harissa."
    ],
    astuce: "Le vrai secret du kafteji, c'est le hachage au couteau qui mélange toutes les saveurs."
  },
  {
    id: "makrouna-salsa",
    nom: "Makrouna salsa",
    emoji: "🍝",
    alias: ["makrouna", "makrouna salsa", "pates tunisiennes", "ma9rouna"],
    duree: 30,
    personnes: 4,
    difficulte: "Facile",
    tags: [],
    cles: ["pates", "tomate", "poulet", "ail", "poivron"],
    ingredients: [
      ["Pâtes (penne ou spaghetti)", 400, "g"],
      ["Poulet ou viande", 300, "g"],
      ["Concentré de tomate", 3, "c. à soupe"],
      ["Ail (gousses)", 4, ""],
      ["Harissa", 1, "c. à soupe"],
      ["Feuilles de laurier", 2, ""],
      ["Huile d'olive", 4, "c. à soupe"]
    ],
    etapes: [
      "Fais revenir le poulet avec l'huile, le concentré de tomate, la harissa et l'ail.",
      "Ajoute un verre d'eau et le laurier, puis laisse réduire la sauce 15 min à feu doux.",
      "Fais cuire les pâtes al dente, égoutte-les et enrobe-les bien de sauce chaude."
    ],
    astuce: "Garde une louche d'eau de cuisson des pâtes pour rendre la sauce encore plus brillante."
  },
  {
    id: "mloukhia",
    nom: "Mloukhia",
    emoji: "🥘",
    alias: ["mloukhia", "mloukhiya", "mouloukhia"],
    duree: 180,
    personnes: 6,
    difficulte: "Difficile",
    tags: [],
    cles: ["mloukhia", "viande", "ail", "huile"],
    ingredients: [
      ["Poudre de mloukhia", 100, "g"],
      ["Viande de bœuf", 600, "g"],
      ["Huile d'olive", 150, "ml"],
      ["Ail (gousses)", 6, ""],
      ["Tabel-karouia", 1, "c. à soupe"],
      ["Feuilles de laurier", 3, ""]
    ],
    etapes: [
      "Délaye la poudre de mloukhia dans l'huile d'olive froide puis ajoute 1,5 L d'eau chaude.",
      "Laisse mijoter à feu très doux pendant 2 h en remuant de temps en temps.",
      "Ajoute la viande marinée à l'ail et aux épices et poursuis la cuisson 1 h jusqu'à ce que l'huile remonte."
    ],
    astuce: "La mloukhia est prête quand une fine couche d'huile brillante remonte à la surface."
  },
  {
    id: "kamounia",
    nom: "Kamounia",
    emoji: "🍲",
    alias: ["kamounia", "kammounia"],
    duree: 50,
    personnes: 4,
    difficulte: "Moyen",
    tags: [],
    cles: ["viande", "tomate", "ail", "cumin"],
    ingredients: [
      ["Viande de bœuf ou d'agneau", 500, "g"],
      ["Concentré de tomate", 2, "c. à soupe"],
      ["Ail (gousses)", 4, ""],
      ["Cumin en poudre", 2, "c. à café"],
      ["Harissa", 1, "c. à café"],
      ["Huile d'olive", 3, "c. à soupe"]
    ],
    etapes: [
      "Fais revenir les morceaux de viande dans l'huile avec le concentré de tomate et la harissa.",
      "Couvre d'eau chaude et laisse mijoter 35 min jusqu'à tendreté.",
      "Ajoute l'ail pilé avec le cumin 5 min avant la fin de la cuisson."
    ],
    astuce: "Ajoute le cumin en fin de cuisson pour qu'il ne devienne pas amer."
  },
  {
    id: "chorba-frik",
    nom: "Chorba frik",
    emoji: "🥣",
    alias: ["chorba", "chorba frik", "shorba"],
    duree: 45,
    personnes: 6,
    difficulte: "Facile",
    tags: ["sain"],
    cles: ["frik", "agneau", "tomate", "pois chiche", "celeri", "citron"],
    ingredients: [
      ["Frik (blé vert concassé)", 120, "g"],
      ["Viande d'agneau en dés", 250, "g"],
      ["Pois chiches trempés", 80, "g"],
      ["Concentré de tomate", 2, "c. à soupe"],
      ["Branche de céleri", 1, ""],
      ["Oignon", 1, ""],
      ["Citron", 1, ""]
    ],
    etapes: [
      "Fais revenir la viande, l'oignon et le céleri haché avec le concentré de tomate.",
      "Ajoute 1,5 L d'eau et les pois chiches, porte à ébullition et cuis 25 min.",
      "Verse le frik lavé et laisse mijoter 15 min à feu doux. Sers avec un filet de citron."
    ],
    astuce: "Remue régulièrement après avoir ajouté le frik pour qu'il n'attache pas au fond."
  },
  {
    id: "tajine-tunisien",
    nom: "Tajine tunisien",
    emoji: "🥧",
    alias: ["tajine", "tajine tunisien", "tajine malsouka"],
    duree: 50,
    personnes: 6,
    difficulte: "Facile",
    tags: [],
    cles: ["oeuf", "poulet", "pomme de terre", "fromage", "persil"],
    ingredients: [
      ["Blanc de poulet", 300, "g"],
      ["Œufs", 6, ""],
      ["Pommes de terre", 2, ""],
      ["Fromage râpé", 100, "g"],
      ["Persil haché (bouquet)", 1, ""],
      ["Oignon", 1, ""],
      ["Curcuma", 1, "c. à café"]
    ],
    etapes: [
      "Fais cuire le poulet émincé avec l'oignon et le curcuma, puis fais frire les dés de pommes de terre.",
      "Mélange dans un saladier le poulet, les pommes de terre, le persil, le fromage et les œufs battus.",
      "Verse dans un moule huilé et enfourne 25 min à 180 °C jusqu'à ce que le dessus soit doré."
    ],
    astuce: "Laisse tiédir 10 min avant de découper de beaux carrés nets."
  },
  {
    id: "poisson-grille",
    nom: "Poisson grillé à la tunisienne",
    emoji: "🐟",
    alias: ["poisson grille", "dorade", "loup grille", "hout mechwi"],
    duree: 30,
    personnes: 2,
    difficulte: "Facile",
    tags: ["poisson", "sain"],
    cles: ["poisson", "citron", "ail", "huile"],
    ingredients: [
      ["Dorades ou loups entiers", 2, ""],
      ["Citron", 1, ""],
      ["Ail (gousses)", 2, ""],
      ["Cumin", 1, "c. à café"],
      ["Huile d'olive", 3, "c. à soupe"]
    ],
    etapes: [
      "Incise légèrement les flancs du poisson et badigeonne d'huile d'olive, ail, cumin et sel.",
      "Fais griller 10 à 12 min de chaque côté sur le grill ou au four bien chaud.",
      "Arrose de jus de citron frais et sers avec une salade méchouia."
    ],
    astuce: "Une marinade simple révèle toute la fraîcheur du poisson méditerranéen."
  },
  {
    id: "fricasse",
    nom: "Fricassé tunisien",
    emoji: "🥖",
    alias: ["fricasse", "fricassee", "frikasse"],
    duree: 60,
    personnes: 6,
    difficulte: "Moyen",
    tags: ["street"],
    cles: ["farine", "thon", "oeuf", "pomme de terre", "olive"],
    ingredients: [
      ["Farine", 500, "g"],
      ["Levure boulangère", 10, "g"],
      ["Pommes de terre cuites", 2, ""],
      ["Thon à l'huile", 160, "g"],
      ["Œufs durs", 3, ""],
      ["Harissa diluée", 2, "c. à soupe"],
      ["Olives noires", 60, "g"]
    ],
    etapes: [
      "Pétris la farine, la levure, une pincée de sel et de l'eau tiède. Laisse lever 40 min.",
      "Façonne des petits pains ovales et fais-les dorer dans l'huile chaude.",
      "Incise chaque petit pain et garnis de harissa, pommes de terre, thon, œuf dur et olives."
    ],
    astuce: "Déguste-les encore tièdes pour un contraste moelleux et croustillant."
  },
  {
    id: "jelbana",
    nom: "Jelbana (ragoût aux petits pois)",
    emoji: "🥘",
    alias: ["jelbana", "jelbena", "ragout petits pois"],
    duree: 45,
    personnes: 4,
    difficulte: "Facile",
    tags: ["sain"],
    cles: ["petits pois", "poulet", "carotte", "tomate", "oignon"],
    ingredients: [
      ["Petits pois", 400, "g"],
      ["Morceaux de poulet ou d'agneau", 400, "g"],
      ["Carottes en rondelles", 2, ""],
      ["Concentré de tomate", 2, "c. à soupe"],
      ["Oignon", 1, ""],
      ["Curcuma", 1, "c. à café"],
      ["Huile d'olive", 3, "c. à soupe"]
    ],
    etapes: [
      "Fais dorer le poulet avec l'oignon émincé, le curcuma et le concentré de tomate.",
      "Mouille à hauteur avec de l'eau chaude et laisse mijoter 20 min.",
      "Ajoute les petits pois et les carottes, puis cuis encore 20 min jusqu'à réduction de la sauce."
    ],
    astuce: "Tu peux aussi ajouter des cœurs d'artichauts coupés en quartiers."
  },
  {
    id: "bambalouni",
    nom: "Bambalouni",
    emoji: "🍩",
    alias: ["bambalouni", "bambaloni", "beignet tunisien"],
    duree: 45,
    personnes: 6,
    difficulte: "Moyen",
    tags: ["dessert", "street", "vegetarien"],
    cles: ["farine", "sucre", "huile"],
    ingredients: [
      ["Farine", 400, "g"],
      ["Levure boulangère", 10, "g"],
      ["Eau tiède", 280, "ml"],
      ["Sucre en poudre", 80, "g"],
      ["Huile de friture", 500, "ml"]
    ],
    etapes: [
      "Mélange la farine, la levure, une pincée de sel et l'eau tiède jusqu'à obtenir une pâte souple.",
      "Laisse reposer 35 min, puis forme des anneaux avec les mains huilées.",
      "Fais frire dans l'huile chaude jusqu'à belle coloration dorée et roule aussitôt dans le sucre."
    ],
    astuce: "Mouille tes doigts avec un peu d'eau ou d'huile pour étirer la pâte sans qu'elle colle."
  },
  {
    id: "assida-zgougou",
    nom: "Assida zgougou",
    emoji: "🍮",
    alias: ["assida", "assida zgougou", "zgougou", "3sida"],
    duree: 50,
    personnes: 6,
    difficulte: "Difficile",
    tags: ["dessert", "vegetarien"],
    cles: ["zgougou", "farine", "sucre", "lait"],
    ingredients: [
      ["Pâte de zgougou (pins d'Alep)", 250, "g"],
      ["Farine", 200, "g"],
      ["Sucre", 150, "g"],
      ["Lait (pour la crème)", 500, "ml"],
      ["Fécule de maïs", 40, "g"],
      ["Fruits secs (noisettes, amandes, pistaches)", 100, "g"]
    ],
    etapes: [
      "Délaye le zgougou dans l'eau, filtre, puis cuis à feu doux avec la farine et le sucre en remuant sans arrêt.",
      "Verse dans des verrines aux deux tiers et laisse refroidir.",
      "Prépare une crème pâtissière au lait, verse-la par-dessus et décore de fruits secs grillés."
    ],
    astuce: "Remue toujours avec une cuillère en bois à feu doux pour éviter les grumeaux."
  },
  {
    id: "makroudh",
    nom: "Makroudh aux dattes",
    emoji: "🥮",
    alias: ["makroudh", "makroud", "ma9roudh"],
    duree: 60,
    personnes: 8,
    difficulte: "Moyen",
    tags: ["dessert", "vegetarien"],
    cles: ["semoule", "dattes", "huile", "miel"],
    ingredients: [
      ["Semoule moyenne", 500, "g"],
      ["Huile d'olive ou beurre fondu", 150, "ml"],
      ["Pâte de dattes", 250, "g"],
      ["Cannelle", 0.5, "c. à café"],
      ["Miel", 200, "g"]
    ],
    etapes: [
      "Sable la semoule avec l'huile tiède, puis ramasse la pâte avec un peu d'eau de fleur d'oranger.",
      "Forme un boudin fourré de pâte de dattes parfumée à la cannelle et découpe des losanges.",
      "Fais frire ou cuire au four puis plonge aussitôt les makroudhs dans le miel tiède."
    ],
    astuce: "Laisse reposer la semoule 30 min avant de façonner pour qu'elle absorbe bien le gras."
  },
  {
    id: "bsissa",
    nom: "Bsissa",
    emoji: "🥣",
    alias: ["bsissa", "bsisa"],
    duree: 10,
    personnes: 2,
    difficulte: "Facile",
    tags: ["dessert", "vegetarien", "sain"],
    cles: ["bsissa", "huile", "dattes"],
    ingredients: [
      ["Farine de bsissa (blé et pois chiches grillés)", 100, "g"],
      ["Huile d'olive", 3, "c. à soupe"],
      ["Sucre ou miel", 1, "c. à soupe"],
      ["Dattes ou amandes (décor)", 4, ""]
    ],
    etapes: [
      "Verse la poudre de bsissa dans un bol avec le sucre ou le miel.",
      "Ajoute progressivement l'huile d'olive en mélangeant jusqu'à obtenir une pâte onctueuse.",
      "Décore avec quelques dattes et amandes, puis déguste au petit-déjeuner."
    ],
    astuce: "Tu peux aussi la diluer avec de l'eau fraîche ou du lait pour en faire une boisson énergétique."
  }
];

// ============================================================================
// SECTION 2 : CONSTANTES, SYNONYMES ET FONCTIONS UTILITAIRES
// ============================================================================
const CLE_STOCKAGE = "chef_tounsi_v1";

const PALETTES = [
  ["harissa", "Harissa", "#b3261e"],
  ["sidi-bou-said", "Sidi Bou Saïd", "#1d5fa8"],
  ["zitouna", "Zitouna", "#556b2f"],
  ["sahara", "Sahara", "#c4622d"],
  ["menthe", "Thé à la menthe", "#1e7a5a"],
  ["nuit", "Nuit (sombre)", "#1f1a17"]
];

const TAGS = [
  [["rapide", "express", "vite", "pressé", "presse"], "rapide", "rapides (30 min max)"],
  [["sain", "saine", "sains", "healthy", "leger", "legere"], "sain", "sains"],
  [["vegetarien", "vegetarienne", "vegetariens", "vege", "sans viande"], "vegetarien", "végétariens"],
  [["dessert", "desserts", "sucre", "sucree", "gateau"], "dessert", "desserts"],
  [["mer", "poisson", "poissons", "fruits de mer"], "poisson", "de la mer"],
  [["street", "street food", "sandwich", "rapide a emporter"], "street", "street food"]
];

const LIBELLES_TAGS = {
  rapide: "⚡ Rapide",
  sain: "💚 Sain",
  vegetarien: "🌱 Végétarien",
  dessert: "🍯 Dessert",
  poisson: "🐟 Mer",
  street: "🛵 Street food"
};

const SUGGESTIONS = [
  "J'ai des œufs et des tomates",
  "Recette du couscous",
  "Un plat rapide",
  "Surprise !",
  "Un dessert"
];

const ACCUEIL = `Aslema ! Ena <b>Chef Tounsi</b> 👨‍🍳<br>
Dis-moi quels ingrédients tu as, ou demande une recette (couscous, brik, lablabi...). Je peux adapter les quantités, filtrer (rapide, sain, végétarien, dessert) et garder tes recettes favorites. Tape <b>aide</b> pour tout voir.`;

const AIDE = `Voici ce que je sais faire :<br>
• <b>Par ingrédients :</b> « j'ai des œufs, tomates et poivrons »<br>
• <b>Recette précise :</b> « recette lablabi » ou « kosksi bel 7out »<br>
• <b>Adapter les portions :</b> « pour 8 personnes » ou boutons <b>- / +</b><br>
• <b>Filtrer :</b> « rapide et végétarien », « dessert », « street food »<br>
• <b>Commandes :</b> <b>menu</b>, <b>surprise</b>, <b>mes favoris</b>, <b>mode sombre</b>`;

const SYNONYMES = [
  [/pommes? de terre|patates?|batata/g, "pomme de terre"],
  [/oeufs?|bidh|3dham/g, "oeuf"],
  [/tomates?|tmatem|tamatem/g, "tomate"],
  [/poivrons?|felfel/g, "poivron"],
  [/pois chiches?|hommos|7ommos/g, "pois chiche"],
  [/oignons?|bsal/g, "oignon"],
  [/mouton|alouch|3allouch/g, "agneau"],
  [/citrons?|9ares|qares/g, "citron"],
  [/poissons?|7out|hout/g, "poisson"],
  [/poulets?|djej|dja3/g, "poulet"],
  [/pains?|khobz/g, "pain"],
  [/fromages?|jben/g, "fromage"],
  [/\bail\b|thoum/g, "ail"],
  [/courgettes?|9ra3/g, "courgette"],
  [/carottes?|sfenneria|zrodiya/g, "carotte"],
  [/viandes?|lham/g, "viande"],
  [/macaronis?|pates|spaghettis?|ma9rouna|makrouna/g, "pates"],
  [/piments?/g, "piment"],
  [/dattes?|tmar/g, "dattes"],
  [/feuilles? de brick|malsouka/g, "brick"]
];

let favoris = charger("favoris", []);
let historique = [];
let derniere = null;

function charger(cle, defaut) {
  try {
    const v = localStorage.getItem(CLE_STOCKAGE + "." + cle);
    return v ? JSON.parse(v) : defaut;
  } catch (e) {
    return defaut;
  }
}

function sauver(cle, valeur) {
  try {
    localStorage.setItem(CLE_STOCKAGE + "." + cle, JSON.stringify(valeur));
  } catch (e) {
    /* ignore */
  }
}

function normaliser(t) {
  let m = t.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  SYNONYMES.forEach(([re, mot]) => {
    m = m.replace(re, mot);
  });
  return m;
}

// \b = limite de mot : "ail" ne doit pas être trouvé dans "travail"
function contient(m, mots) {
  return mots.some(w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(m));
}

function parId(id) {
  return RECETTES.find(r => r.id === id);
}

function estRapide(r) {
  return r.duree <= 30;
}

function aLeTag(r, tag) {
  return tag === "rapide" ? estRapide(r) : r.tags.includes(tag);
}

function auHasard(liste) {
  const pool = liste.length ? liste : RECETTES;
  return pool[Math.floor(Math.random() * pool.length)];
}

function quantite(q, unite, f) {
  if (q === 0) return "au goût";
  let v = q * f;
  v = (unite === "g" || unite === "ml")
    ? Math.max(5, Math.round(v / 5) * 5)
    : Math.max(0.5, Math.round(v * 2) / 2);

  if (unite === "g" && v >= 1000) {
    v = Math.round(v / 100) / 10;
    unite = "kg";
  }
  if (unite === "ml" && v >= 1000) {
    v = Math.round(v / 100) / 10;
    unite = "l";
  }
  return (String(v).replace(".", ",") + " " + unite).trim();
}

function formatDuree(min) {
  if (min < 60) return min + " min";
  const h = Math.floor(min / 60);
  const r = min % 60;
  return h + "h" + (r ? String(r).padStart(2, "0") : "");
}

// Distance de Levenshtein : nombre minimal de lettres à changer entre deux mots
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return d[a.length][b.length];
}

function texteRecette(r, nb) {
  const f = nb / r.personnes;
  const ing = r.ingredients.map(i => `- ${i[0]} : ${quantite(i[1], i[2], f)}`).join("\n");
  const eta = r.etapes.map((e, idx) => `${idx + 1}. ${e}`).join("\n");
  return `${r.emoji} ${r.nom} (${nb} personnes - ${formatDuree(r.duree)})\n\nIngrédients :\n${ing}\n\nPréparation :\n${eta}`;
}

// ============================================================================
// SECTION 3 : AFFICHAGE DES MESSAGES, DES CARTES ET DES PALETTES
// ============================================================================
const zone = document.getElementById("messages");
const champ = document.getElementById("champ");

function ajouter(contenu, auteur, html, memoriser = true) {
  const b = document.createElement("div");
  b.className = "bulle " + auteur;
  if (html) b.innerHTML = contenu;
  else b.textContent = contenu; // textContent : protection XSS
  zone.appendChild(b);
  zone.scrollTop = zone.scrollHeight;
  if (memoriser) {
    historique.push({ contenu, auteur, html });
    sauver("historique", historique.slice(-40));
  }
  return b;
}

function boutons(liste) {
  return liste
    .map(r => `<button class="btn-recette" data-q="recette ${r.nom}">${r.emoji} ${r.nom}</button>`)
    .join("");
}

function carte(r, nb) {
  const f = nb / r.personnes;
  const ing = r.ingredients
    .map(i => `<li><label><input type="checkbox"><span>${i[0]}</span><b>${quantite(i[1], i[2], f)}</b></label></li>`)
    .join("");
  const eta = r.etapes.map(e => `<li>${e}</li>`).join("");
  const tags = [...(estRapide(r) ? ["rapide"] : []), ...r.tags]
    .map(t => `<span class="badge tag">${LIBELLES_TAGS[t]}</span>`)
    .join("");
  const fav = favoris.includes(r.id);

  return `<div class="carte" data-id="${r.id}" data-nb="${nb}">
    <h3>${r.emoji} ${r.nom}</h3>
    <div class="badges">
      <span class="badge">⏱ ${formatDuree(r.duree)}${r.trempage ? " + trempage" : ""}</span>
      <span class="badge">📊 ${r.difficulte}</span>${tags}
    </div>
    <div class="compteur">
      👥 <button data-action="moins" aria-label="Une personne de moins">-</button>
      <b>${nb}</b>
      <button data-action="plus" aria-label="Une personne de plus">+</button> personnes
    </div>
    <h4>Ingrédients</h4>
    <ul class="ingr">${ing}</ul>
    <h4>Préparation</h4>
    <ol class="etapes">${eta}</ol>
    ${r.astuce ? `<p class="astuce">💡 <b>Astuce du chef :</b> ${r.astuce}</p>` : ""}
    <div class="actions">
      <button class="btn-action${fav ? " actif" : ""}" data-action="favori">${fav ? "♥ Dans mes favoris" : "♡ Favori"}</button>
      <button class="btn-action" data-action="copier">📋 Copier</button>
      <button class="btn-action" data-action="autre">✨ Autre idée</button>
    </div>
  </div>`;
}

function appliquerTheme(id) {
  if (!PALETTES.some(p => p[0] === id)) id = "harissa";
  document.documentElement.dataset.theme = id;
  sauver("theme", id);
  document.querySelectorAll(".palette").forEach(b => {
    b.classList.toggle("active", b.dataset.theme === id);
  });
}

function basculerPalettes(forcer) {
  const panneau = document.getElementById("palettes");
  const btn = document.getElementById("btn-theme");
  const ouvrir = typeof forcer === "boolean" ? forcer : panneau.hidden;
  panneau.hidden = !ouvrir;
  btn.setAttribute("aria-expanded", String(ouvrir));
}

function construirePalettes() {
  const conteneur = document.getElementById("liste-palettes");
  conteneur.innerHTML = PALETTES.map(
    ([id, nom, couleur]) =>
      `<button type="button" class="palette" data-theme="${id}">
        <span class="pastille" style="background:${couleur}"></span>${nom}
      </button>`
  ).join("");
  conteneur.addEventListener("click", e => {
    const b = e.target.closest(".palette");
    if (!b) return;
    appliquerTheme(b.dataset.theme);
    basculerPalettes(false);
  });
}

// ============================================================================
// SECTION 4 : LE CERVEAU DU BOT (COMPRÉHENSION DES INTENTIONS)
// ============================================================================
function genererReponse(texte) {
  const m = normaliser(texte);
  const nbMatch = m.match(/(\d+)\s*(personnes?|pers|gens|nfous|persons?)/) || m.match(/pour (\d+)/);
  const nb = nbMatch ? Math.min(50, Math.max(1, parseInt(nbMatch[1], 10))) : null;

  // 1) Commandes
  if (contient(m, ["aide", "help", "3awenni", "que sais-tu faire"])) return AIDE;

  if (contient(m, ["favoris", "favori", "mes recettes"])) {
    const liste = favoris.map(parId).filter(Boolean);
    return liste.length
      ? "Tes recettes favorites :<br>" + boutons(liste)
      : "Tu n'as pas encore de favoris. Ouvre une recette et clique sur « ♡ Favori ».";
  }

  if (contient(m, ["surprise", "hasard", "au pif", "n'importe", "chnowa netayeb", "chnowa ntayeb"])) {
    derniere = auHasard(RECETTES.filter(r => r !== derniere));
    return "Allez, je te propose :<br>" + carte(derniere, nb || derniere.personnes);
  }

  if (contient(m, ["liste", "menu", "toutes"])) {
    return `Voici mes ${RECETTES.length} recettes :<br>` + boutons(RECETTES);
  }

  if (contient(m, ["mode sombre", "sombre", "nuit"])) {
    appliquerTheme("nuit");
    return "Mode nuit activé 🌙";
  }

  if (contient(m, ["theme", "palette", "couleur", "couleurs"])) {
    basculerPalettes(true);
    return "Choisis ta palette dans le menu 🎨";
  }

  // 2) Nom d'une recette (alias le plus long en premier : "couscous au poisson" avant "couscous")
  const parNom = RECETTES
    .flatMap(r => r.alias.map(a => ({ r, a: normaliser(a) })))
    .filter(x => contient(m, [x.a]))
    .sort((x, y) => y.a.length - x.a.length)[0];

  if (parNom) {
    derniere = parNom.r;
    return carte(parNom.r, nb || parNom.r.personnes);
  }

  // 3) Filtres par catégorie (combinables : "rapide et végétarien")
  const tags = TAGS.filter(([mots]) => contient(m, mots));
  if (tags.length) {
    const liste = RECETTES.filter(r => tags.every(([, tag]) => aLeTag(r, tag)));
    const label = tags.map(t => t[2]).join(" + ");
    return liste.length
      ? `Voici mes plats ${label} :<br>` + boutons(liste)
      : `Je n'ai pas de plat ${label} pour l'instant 😅 Essaie un seul filtre.`;
  }

  // 4) Nombre de personnes seul : on l'applique à la dernière recette
  if (nb && derniere) return carte(derniere, nb);

  // 5) Recherche par ingrédients
  const scores = RECETTES
    .map(r => ({ r, trouves: r.cles.filter(c => contient(m, [c])) }))
    .filter(x => x.trouves.length > 0)
    .sort((a, b) => b.trouves.length - a.trouves.length || b.trouves.length / b.r.cles.length - a.trouves.length / a.r.cles.length)
    .slice(0, 3);

  if (scores.length) {
    const details = scores.map(x => {
      const manque = x.r.cles.filter(c => !x.trouves.includes(c) && c !== "viande");
      return (
        boutons([x.r]) +
        `<span class="correspondance">${x.trouves.length}/${x.r.cles.length} ingrédients · ` +
        (manque.length ? `il te manque : ${manque.slice(0, 3).join(", ")}` : "tu as tout !") +
        "</span>"
      );
    }).join("");
    return "Avec ce que tu as, je te propose :<br>" + details;
  }

  // 6) Politesse et salutations (testées avant Levenshtein pour éviter que "coucou" -> "couscous")
  if (contient(m, ["merci", "yarham", "yaatik saha", "3aychek"])) {
    return "Bsaha w raha ! Bon appétit 😋";
  }
  
  if (contient(m, ["ca va", "labes", "cv"])) {
    return "Hamdoullah ! Et toi ? Qu'est-ce qu'on cuisine aujourd'hui ? 👨‍🍳";
  }
  if (contient(m, ["salut", "bonjour", "bonsoir", "hello", "coucou", "aslema", "ahla", "salam"])) {
    return ACCUEIL;
  }

  // 7) Faute de frappe sur un nom de recette ("cousous", "chakchoka"...)
  const mots = m.split(/[^a-z0-9]+/).filter(w => w.length >= 5);
  let proche = null;
  let meilleure = 3;

  RECETTES.forEach(r => {
    r.alias.forEach(a => {
      const an = normaliser(a);
      if (an.includes(" ")) return;
      mots.forEach(w => {
        const d = distance(w, an);
        const limite = w.length < 6 ? 1 : 2;
        if (d <= limite && d < meilleure) {
          meilleure = d;
          proche = r;
        }
      });
    });
  });

  if (proche) {
    derniere = proche;
    return `Tu voulais dire <b>${proche.nom}</b> ? La voici :<br>` + carte(proche, nb || proche.personnes);
  }

  return "Je n'ai pas compris 🤔 Essaie : « j'ai des pommes de terre », « recette chakchouka », « dessert » ou « aide ».";
}

// ============================================================================
// SECTION 5 : ÉVÉNEMENTS, DICTÉE VOCALE ET DÉMARRAGE
// ============================================================================
function envoyer(texte) {
  ajouter(texte, "user", false);
  const attente = ajouter("<span></span><span></span><span></span>", "bot saisie-en-cours", true, false);
  setTimeout(() => {
    attente.remove();
    ajouter(genererReponse(texte), "bot", true);
  }, 500 + Math.random() * 400);
}

document.getElementById("formulaire").addEventListener("submit", e => {
  e.preventDefault();
  const t = champ.value.trim();
  if (t) {
    champ.value = "";
    envoyer(t);
  }
});

// Délégation d'événements pour les boutons dans les messages
zone.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.classList.contains("btn-recette")) return envoyer(btn.dataset.q);

  const c = btn.closest(".carte");
  if (!c) return;
  const r = parId(c.dataset.id);
  let nb = parseInt(c.dataset.nb, 10);
  const action = btn.dataset.action;

  if (action === "plus" || action === "moins") {
    nb = Math.min(50, Math.max(1, nb + (action === "plus" ? 1 : -1)));
    derniere = r;
    c.outerHTML = carte(r, nb);
  } else if (action === "favori") {
    favoris = favoris.includes(r.id) ? favoris.filter(id => id !== r.id) : [...favoris, r.id];
    sauver("favoris", favoris);
    c.outerHTML = carte(r, nb);
  } else if (action === "copier") {
    const ok = () => {
      btn.textContent = "✅ Copié !";
      setTimeout(() => (btn.textContent = "📋 Copier"), 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(texteRecette(r, nb)).then(ok, () => (btn.textContent = "Copie impossible"));
    }
  } else if (action === "autre") {
    envoyer("surprise");
  }
});

// Boutons de l'en-tête
document.getElementById("btn-favoris").addEventListener("click", () => envoyer("mes favoris"));
document.getElementById("btn-theme").addEventListener("click", () => basculerPalettes());

// Reconnaissance vocale (Web Speech API)
const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Reco) {
  const micro = document.getElementById("micro");
  const reco = new Reco();
  reco.lang = "fr-FR";
  micro.hidden = false;
  micro.onclick = () => {
    micro.classList.add("ecoute");
    reco.start();
  };
  reco.onresult = e => {
    champ.value = e.results[0][0].transcript;
    champ.focus();
  };
  reco.onend = () => micro.classList.remove("ecoute");
}

function demarrer(restaurer) {
  zone.innerHTML = "";
  derniere = null;
  historique = [];
  const ancien = restaurer ? charger("historique", []) : [];
  if (ancien.length) ancien.forEach(h => ajouter(h.contenu, h.auteur, h.html));
  else ajouter(ACCUEIL, "bot", true);
  if (!restaurer) sauver("historique", historique);
}

document.getElementById("reset").addEventListener("click", () => demarrer(false));

SUGGESTIONS.forEach(s => {
  const b = document.createElement("button");
  b.textContent = s;
  b.onclick = () => envoyer(s);
  document.getElementById("suggestions").appendChild(b);
});

document.getElementById("compteur").textContent = RECETTES.length;
construirePalettes();
appliquerTheme(charger("theme", "harissa"));
demarrer(true);
