/* ============================================================
   Anna Lascu — Données galerie
   Remplacez `img` par le chemin d'une vraie photo (ex: "photos/number-foot.jpg")
   et la tuile l'affichera automatiquement. Sinon : placeholder élégant.
   cats: anniv | mariage | bapteme | baby | number | bento | theme | cupcakes | macarons
   r: ratio (hauteur/largeur) pour la mosaïque.
   ============================================================ */
window.AL_GALLERY = [
  { id: 1,  fr: 'Number cake fleuri',        en: 'Floral number cake',     cats:['anniv','number'],        feat:true,  r:1.25 },
  { id: 2,  fr: 'Gâteau PSG',                 en: 'PSG football cake',      cats:['anniv','theme'],         feat:true,  r:1.15 },
  { id: 3,  fr: 'Wedding cake pastel',        en: 'Pastel wedding cake',    cats:['mariage'],               feat:true,  r:1.45 },
  { id: 4,  fr: 'Bento cake cœur',            en: 'Heart bento cake',       cats:['bento'],                 feat:true,  r:1.0  },
  { id: 5,  fr: 'Gâteau baptême nuage',       en: 'Cloud christening cake', cats:['bapteme'],               feat:true,  r:1.3  },
  { id: 6,  fr: 'Macarons assortis',          en: 'Assorted macarons',      cats:['macarons'],              feat:true,  r:0.8  },
  { id: 7,  fr: 'Gâteau licorne',             en: 'Unicorn cake',           cats:['anniv','theme'],         feat:true,  r:1.3  },
  { id: 8,  fr: 'Baby shower bleu ciel',      en: 'Sky-blue baby shower',   cats:['baby'],                  feat:true,  r:1.1  },

  { id: 9,  fr: 'Lettre cake initiale',       en: 'Initial letter cake',    cats:['anniv','number'],        r:1.2  },
  { id: 10, fr: 'Cupcakes pastel',            en: 'Pastel cupcakes',        cats:['cupcakes'],              r:0.85 },
  { id: 11, fr: 'Gâteau Harry Potter',        en: 'Harry Potter cake',      cats:['anniv','theme'],         r:1.35 },
  { id: 12, fr: 'Pièce montée mariage',       en: 'Tiered wedding cake',    cats:['mariage'],               r:1.5  },
  { id: 13, fr: 'Bento cake d’anniversaire',  en: 'Birthday bento cake',    cats:['bento','anniv'],         r:1.0  },
  { id: 14, fr: 'Gâteau Pat’ Patrouille',     en: 'Paw Patrol cake',        cats:['anniv','theme'],         r:1.1  },
  { id: 15, fr: 'Number cake 18 ans',         en: '18th number cake',       cats:['anniv','number'],        r:1.25 },
  { id: 16, fr: 'Gâteau baptême doré',        en: 'Golden christening cake',cats:['bapteme'],               r:1.3  },
  { id: 17, fr: 'Macarons cœur Saint-Valentin',en:'Valentine macarons',     cats:['macarons'],              r:0.9  },
  { id: 18, fr: 'Gâteau foot terrain',        en: 'Football pitch cake',    cats:['anniv','theme'],         r:1.0  },
  { id: 19, fr: 'Cupcakes baby shower',       en: 'Baby shower cupcakes',   cats:['cupcakes','baby'],       r:0.85 },
  { id: 20, fr: 'Wedding cake fleurs fraîches',en:'Fresh-flower wedding cake',cats:['mariage'],             r:1.45 },
  { id: 21, fr: 'Gâteau princesse Disney',    en: 'Disney princess cake',   cats:['anniv','theme'],         r:1.35 },
  { id: 22, fr: 'Bento cake minimaliste',     en: 'Minimalist bento cake',  cats:['bento'],                 r:1.0  },
  { id: 23, fr: 'Number cake baby',           en: 'Baby number cake',       cats:['baby','number'],         r:1.2  },
  { id: 24, fr: 'Gâteau dinosaure',           en: 'Dinosaur cake',          cats:['anniv','theme'],         r:1.1  },
  { id: 25, fr: 'Macarons tour',              en: 'Macaron tower',          cats:['macarons','mariage'],    r:1.4  },
  { id: 26, fr: 'Cupcakes licorne',           en: 'Unicorn cupcakes',       cats:['cupcakes','theme'],      r:0.85 },
  { id: 27, fr: 'Gâteau baptême colombe',     en: 'Dove christening cake',  cats:['bapteme'],               r:1.3  },
  { id: 28, fr: 'Bento cake couple',          en: 'Couple bento cake',      cats:['bento','mariage'],       r:1.0  },
  { id: 29, fr: 'Gâteau Pokémon',             en: 'Pokémon cake',           cats:['anniv','theme'],         r:1.15 },
  { id: 30, fr: 'Lettre cake mariage',        en: 'Wedding letter cake',    cats:['mariage','number'],      r:1.2  },
  { id: 31, fr: 'Gâteau baby shower ourson',  en: 'Teddy baby shower cake', cats:['baby'],                  r:1.1  },
  { id: 32, fr: 'Cupcakes mariage',           en: 'Wedding cupcakes',       cats:['cupcakes','mariage'],    r:0.9  },
  { id: 33, fr: 'Number cake 30 ans',         en: '30th number cake',       cats:['anniv','number'],        r:1.25 },
  { id: 34, fr: 'Gâteau Minecraft',           en: 'Minecraft cake',         cats:['anniv','theme'],         r:1.0  },
  { id: 35, fr: 'Bento cake floral',          en: 'Floral bento cake',      cats:['bento'],                 r:1.0  },
  { id: 36, fr: 'Macarons pastel',            en: 'Pastel macarons',        cats:['macarons'],              r:0.8  },
  { id: 37, fr: 'Gâteau baptême fleurs',      en: 'Floral christening cake',cats:['bapteme'],               r:1.35 },
  { id: 38, fr: 'Gâteau cars',                en: 'Cars cake',              cats:['anniv','theme'],         r:1.1  },
  { id: 39, fr: 'Cupcakes anniversaire',      en: 'Birthday cupcakes',      cats:['cupcakes','anniv'],      r:0.85 },
  { id: 40, fr: 'Wedding cake nu (naked)',    en: 'Naked wedding cake',     cats:['mariage'],               r:1.45 },
  { id: 41, fr: 'Bento cake « surprise »',    en: 'Surprise bento cake',    cats:['bento'],                 r:1.0  },
  { id: 42, fr: 'Gâteau papillons',           en: 'Butterfly cake',         cats:['anniv','baby'],          r:1.3  },
];

/* Couleurs douces de placeholder, variées par catégorie principale */
window.AL_CAT_HUE = {
  anniv: 252, mariage: 268, bapteme: 232, baby: 222,
  number: 248, bento: 30, theme: 200, cupcakes: 340, macarons: 300,
};
