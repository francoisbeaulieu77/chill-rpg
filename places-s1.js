export const places = {
  "archives": {
    "name": "Archives de la Ville — l'annexe, après les heures",
    "grid": [
      "##WW#O#WW#########",
      "#or....r.o#.RRRRR#",
      "#..TT..TT.#......#",
      "#.........#.RRRRR#",
      "#MM...QQ..p......#",
      "#.........#.RRRRR#",
      "####p######.....o#",
      "#o.k....g.#.RRRRR#",
      "#.........########",
      "#P################"
    ],
    "walk": ".pP",
    "start": [
      2,
      8
    ],
    "city": false,
    "points": [
      {
        "name": "La porte de service",
        "cell": [
          1,
          9
        ],
        "target": "",
        "passage": true,
        "dialogue": "archives_sortie",
        "conditions": [],
        "text": "La porte de service."
      },
      {
        "name": "Le lecteur de microfilms",
        "cell": [
          1,
          4
        ],
        "target": "",
        "passage": false,
        "dialogue": "archives_lecteur",
        "conditions": [],
        "text": "La salle de lecture, frette. Le lecteur de microfilms, les boîtes du fonds."
      },
      {
        "name": "La table de plans",
        "cell": [
          3,
          2
        ],
        "target": "",
        "passage": false,
        "dialogue": "archives_table",
        "conditions": [],
        "text": "La table de plans."
      },
      {
        "name": "Réal Pelletier",
        "cell": [
          9,
          7
        ],
        "target": "",
        "dialogue": "archives_real_parle",
        "conditions": [],
        "npc": "real",
        "text": "Réal Pelletier"
      }
    ],
    "intro": "archives_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "radiateur",
        "cell": [
          2,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "radiateur",
        "cell": [
          7,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_lecture",
        "cell": [
          3,
          2
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_boites",
        "cell": [
          7,
          2
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "lecteur_microfilms",
        "cell": [
          1,
          4
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "meuble_plans",
        "cell": [
          6,
          4
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "distributeur_cafe",
        "cell": [
          3,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "poste_gardien",
        "cell": [
          8,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          12,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          13,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          14,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          15,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          16,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          12,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          13,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          14,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          15,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          16,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          12,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          13,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          14,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          15,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          16,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          12,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          13,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          14,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          15,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          16,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge_archives",
        "cell": [
          5,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cadre_portrait",
        "cell": [
          3.689,
          0.12
        ],
        "size": [
          0.422,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "pile_journaux",
        "cell": [
          1.231,
          1.575
        ],
        "size": [
          0.438,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "carton_dossiers",
        "cell": [
          9.231,
          1.544
        ],
        "size": [
          0.438,
          0.406
        ],
        "angle": 0
      },
      {
        "kind": "telephone_mural",
        "cell": [
          7.338,
          6.416
        ],
        "size": [
          0.125,
          0.368
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          1.153,
          7.403
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "boites_empilees",
        "cell": [
          16.005,
          6.075
        ],
        "size": [
          0.891,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          9,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "chambre_elodie": {
    "name": "Maison des Martel — la chambre d'Élodie",
    "grid": [
      ",,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,",
      "##W#######W###,,,,",
      "#LL..no#S..LL#,,,,",
      "#LL....#...LLW,,,,",
      "#......#n....W,,,,",
      "#......#.....#,,,,",
      "#S.....#....t#rrr,",
      "###p######p###rrr,",
      "#u..#........#rrr,",
      "#...p.HH.....Wrrr,",
      "#uu.#.HH....o#rrr,",
      "##############,,,,"
    ],
    "walk": ".p",
    "start": [
      9,
      10
    ],
    "city": false,
    "points": [
      {
        "name": "L'escalier, vers la cuisine",
        "cell": [
          6,
          10
        ],
        "target": "martel",
        "passage": true,
        "dialogue": null,
        "conditions": [],
        "text": "L'escalier, vers la cuisine"
      },
      {
        "name": "Le mur, la marque de suie",
        "cell": [
          9,
          2
        ],
        "target": "",
        "passage": false,
        "dialogue": "chambre_suie",
        "conditions": [],
        "text": "Sur le mur, la marque de suie de la chandelle. Autour, un cercle d'un pied où il n'y a pas un grain, ni au plancher ni au plafond."
      },
      {
        "name": "Le plafonnier, l'ampoule éclatée",
        "cell": [
          10,
          5
        ],
        "target": "",
        "passage": false,
        "dialogue": "chambre_plafonnier",
        "conditions": [],
        "text": "Au plafond, la douille du plafonnier est vide. Sur le tapis, des éclats de verre fin que personne n'a ramassés."
      },
      {
        "name": "La fenêtre",
        "cell": [
          13,
          4
        ],
        "target": "",
        "passage": false,
        "dialogue": "chambre_fenetre",
        "conditions": [],
        "text": "Patrice ouvre la fenêtre, se penche, passe la main sur le cadre extérieur : quatre griffures, profondes, en descendant vers le toit du porche."
      }
    ],
    "intro": "chambre_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "lit_double",
        "cell": [
          1,
          3
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "chevet",
        "cell": [
          5,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bibliotheque",
        "cell": [
          1,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "lit_mauve",
        "cell": [
          11,
          3
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "chevet",
        "cell": [
          8,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "coffre_jouets",
        "cell": [
          12,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bibliotheque",
        "cell": [
          8,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "baignoire",
        "cell": [
          1,
          11
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "grand_escalier",
        "cell": [
          6,
          10
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "marque_suie",
        "cell": [
          9,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cercle_sans_sable",
        "cell": [
          9,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "sable_sous_lit",
        "cell": [
          11,
          5
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cadres_trio",
        "cell": [
          5.38,
          2.466
        ],
        "size": [
          0.641,
          0.368
        ],
        "angle": 0
      },
      {
        "kind": "lampe_pied",
        "cell": [
          6.188,
          2.216
        ],
        "size": [
          0.625,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "cadre_paysage",
        "cell": [
          11.88,
          2.325
        ],
        "size": [
          0.641,
          0.649
        ],
        "angle": 0
      },
      {
        "kind": "panier_linge",
        "cell": [
          1.227,
          9.356
        ],
        "size": [
          0.547,
          0.594
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          12.153,
          11.353
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      }
    ]
  },
  "dortoir": {
    "name": "Pensionnat Saint-Côme — le dortoir",
    "grid": [
      "#####O###W###O####",
      "#.l.L.l.L.l.L.L.o#",
      "#.l.L.l.L.l.L.L..#",
      "#................#",
      "O................O",
      "O................O",
      "#.L.l.L.l.L.l.L..#",
      "#.L.l.L.l.L.l.LHH#",
      "#o.............HH#",
      "##################"
    ],
    "walk": ".",
    "start": [
      14,
      8
    ],
    "city": false,
    "points": [
      {
        "name": "L'escalier, vers le rez-de-chaussée",
        "cell": [
          15,
          7
        ],
        "target": "pensionnat",
        "passage": true,
        "dialogue": null,
        "conditions": [],
        "text": "L'escalier, vers le rez-de-chaussée"
      },
      {
        "name": "L'horloge d'école",
        "cell": [
          5,
          0
        ],
        "target": "",
        "passage": false,
        "dialogue": "horloge_dortoir",
        "conditions": [],
        "text": "Une horloge d'école ronde, arrêtée à 19 h. Sa clé est encore dans son dos."
      },
      {
        "name": "Un lit brisé",
        "cell": [
          14,
          1
        ],
        "target": "",
        "passage": false,
        "dialogue": "lit_brise",
        "conditions": [],
        "text": "Un lit brisé : deux pattes de fer, des bandes de drap."
      }
    ],
    "intro": "dortoir_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "craie_rejean",
        "cell": [
          12,
          5
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "craie_louise",
        "cell": [
          8,
          5
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "craie_gilles",
        "cell": [
          4,
          5
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "craie_sami",
        "cell": [
          10,
          2
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "craie_rosalie",
        "cell": [
          6,
          2
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "craie_mathis",
        "cell": [
          2,
          2
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "lit_fait",
        "cell": [
          2,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          4,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_fait",
        "cell": [
          6,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          8,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_fait",
        "cell": [
          10,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          12,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_brise",
        "cell": [
          14,
          1
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          2,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_fait",
        "cell": [
          4,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          6,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_fait",
        "cell": [
          8,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_poussiereux",
        "cell": [
          10,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "lit_fait",
        "cell": [
          12,
          6
        ],
        "size": [
          1,
          2
        ],
        "angle": 90
      },
      {
        "kind": "horloge",
        "cell": [
          5,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          13,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          0,
          4
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          0,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          17,
          4
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          17,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "grand_escalier",
        "cell": [
          15,
          7
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "crucifix",
        "cell": [
          2.875,
          0.02
        ],
        "size": [
          0.25,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "sacre_coeur",
        "cell": [
          10.828,
          0.02
        ],
        "size": [
          0.344,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "commode",
        "cell": [
          15.861,
          0.7
        ],
        "size": [
          1.078,
          1.25
        ],
        "angle": 0
      },
      {
        "kind": "boites_empilees",
        "cell": [
          1.055,
          8.075
        ],
        "size": [
          0.891,
          0.875
        ],
        "angle": 0
      }
    ]
  },
  "ecole": {
    "name": "École Saint-Laurent",
    "grid": [
      "ffffffffffffffffffffffffff",
      "...JJJ......o.............",
      "...JJJ..............a.....",
      "..........................",
      "###WWWWWW#######PP########",
      "#.........d.#d.....#....F#",
      "#.TT..TT....#.TTTT.#.DD..#",
      "#.TT..TT....#......#.....#",
      "#d..........#......#.....#",
      "######p###########p###p###",
      "#......bbb...ZZZZZ..Z...Q#",
      "#........................#",
      "#........................#",
      "######p###########..######",
      "#.TTTT.TTTT.o#o..........#",
      "#............#........CC.#",
      "#.TTTT.TTTT..#...........#",
      "##################PP######"
    ],
    "walk": ".pP",
    "start": [
      18,
      16
    ],
    "city": false,
    "points": [
      {
        "name": "La sortie",
        "cell": [
          18,
          17
        ],
        "target": "",
        "passage": true,
        "dialogue": "ecole_sortie",
        "conditions": [],
        "text": "La porte de l'école."
      },
      {
        "name": "Les casiers bleus, celui de Rosalie",
        "cell": [
          13,
          10
        ],
        "target": "",
        "passage": false,
        "dialogue": "casier",
        "conditions": [],
        "text": "Une rangée de casiers bleus. Sur l'un d'eux, une photo de Rosalie, et un cadenas à combinaison."
      },
      {
        "name": "Les dessins punaisés au mur",
        "cell": [
          3,
          4
        ],
        "target": "",
        "passage": false,
        "dialogue": "ecole_dessins",
        "conditions": [],
        "text": "Une dizaine de dessins d'enfants, punaisés au mur. La même silhouette noire, trop grande, avec un sac. Sur l'un, elle regarde par une fenêtre."
      },
      {
        "name": "Nicole Ouellet",
        "cell": [
          8,
          7
        ],
        "target": "",
        "dialogue": "ouellet",
        "conditions": [],
        "npc": "ouellet",
        "text": "Nicole Ouellet"
      },
      {
        "name": "Félix",
        "cell": [
          8,
          10
        ],
        "target": "",
        "dialogue": "felix",
        "conditions": [],
        "npc": "felix",
        "text": "Félix"
      },
      {
        "name": "Claire Fortier",
        "cell": [
          22,
          7
        ],
        "target": "",
        "dialogue": "directrice",
        "conditions": [],
        "npc": "directrice",
        "text": "Claire Fortier"
      }
    ],
    "intro": "ecole_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "tables_enfants",
        "cell": [
          2,
          6
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "tables_enfants",
        "cell": [
          6,
          6
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "table_cafeteria",
        "cell": [
          14,
          6
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_cafeteria",
        "cell": [
          2,
          14
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_cafeteria",
        "cell": [
          7,
          14
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_cafeteria",
        "cell": [
          2,
          16
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_cafeteria",
        "cell": [
          7,
          16
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bureau_directrice",
        "cell": [
          21,
          6
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          24,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "comptoir_accueil",
        "cell": [
          22,
          15
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "module_jeux",
        "cell": [
          3,
          1
        ],
        "size": [
          3,
          2
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          20,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          12,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_bleus",
        "cell": [
          13,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_bleus",
        "cell": [
          14,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_bleus",
        "cell": [
          16,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_bleus",
        "cell": [
          17,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_bleus",
        "cell": [
          20,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "crochets_banc",
        "cell": [
          7,
          9
        ],
        "size": [
          3,
          2
        ],
        "angle": 0
      },
      {
        "kind": "boite_mitaines",
        "cell": [
          23,
          15
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          9.312,
          4.513
        ],
        "size": [
          0.375,
          0.415
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          10.203,
          5.403
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "boite_carton",
        "cell": [
          1.227,
          8.387
        ],
        "size": [
          0.547,
          0.562
        ],
        "angle": 0
      },
      {
        "kind": "cadre_paysage",
        "cell": [
          20.58,
          4.395
        ],
        "size": [
          0.641,
          0.649
        ],
        "angle": 0
      },
      {
        "kind": "poubelle",
        "cell": [
          12.305,
          14.373
        ],
        "size": [
          0.391,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          20.812,
          13.483
        ],
        "size": [
          0.375,
          0.634
        ],
        "angle": 0
      },
      {
        "kind": "ficus",
        "cell": [
          14.0,
          13.216
        ],
        "size": [
          1.0,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          18.531,
          16.449
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          8,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "npc_child",
        "cell": [
          8,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          22,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "gagnon": {
    "name": "Maison des Gagnon — la chambre de Mathis",
    "grid": [
      "###WW#O#####",
      "#LLno...#o.#",
      "#LL.....#..#",
      "#.....DD#..#",
      "#.....c.p..#",
      "#.......#..#",
      "#.......#HH#",
      "#to...oS#HH#",
      "############"
    ],
    "walk": ".p",
    "start": [
      7,
      4
    ],
    "city": false,
    "points": [
      {
        "name": "L'escalier, vers la sortie",
        "cell": [
          9,
          6
        ],
        "target": "",
        "passage": true,
        "dialogue": "gagnon_sortie",
        "conditions": [],
        "text": "L'escalier, la porte d'entrée."
      },
      {
        "name": "Sous le lit",
        "cell": [
          1,
          1
        ],
        "target": "",
        "passage": false,
        "dialogue": "gagnon_lit",
        "conditions": [],
        "text": "Sous le lit, un petit tas de sable noir. Vous en prélevez une pincée."
      },
      {
        "name": "La lampe jaune, l'ampoule éclatée",
        "cell": [
          3,
          1
        ],
        "target": "",
        "passage": false,
        "dialogue": "gagnon_lampe",
        "conditions": [],
        "text": "La vieille lampe jaune. Des éclats de verre fin sur le bois de la table de chevet."
      },
      {
        "name": "L'horloge en plastique",
        "cell": [
          6,
          0
        ],
        "target": "",
        "passage": false,
        "dialogue": "gagnon_horloge",
        "conditions": [],
        "text": "[i]Devant l'horloge.[/i] « Elle marche. Les aiguilles avancent pas. Écoutez. »"
      },
      {
        "name": "Stéphane Gagnon",
        "cell": [
          10,
          3
        ],
        "target": "",
        "dialogue": "gagnon",
        "conditions": [],
        "npc": "stephane",
        "text": "Stéphane Gagnon"
      }
    ],
    "intro": "gagnon_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "lit_bleu",
        "cell": [
          1,
          1
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "chevet_lampe_jaune",
        "cell": [
          3,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bureau_enfant",
        "cell": [
          6,
          3
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "chaise_chandail",
        "cell": [
          6,
          4
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "coffre_jouets",
        "cell": [
          1,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etagere_roches",
        "cell": [
          7,
          7
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          6,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cadre_paysage",
        "cell": [
          1.68,
          0.02
        ],
        "size": [
          0.641,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "radiateur",
        "cell": [
          4.388,
          1.137
        ],
        "size": [
          0.625,
          0.812
        ],
        "angle": 0
      },
      {
        "kind": "panier_linge",
        "cell": [
          2.177,
          7.356
        ],
        "size": [
          0.547,
          0.594
        ],
        "angle": 0
      },
      {
        "kind": "pile_livres",
        "cell": [
          6.309,
          7.619
        ],
        "size": [
          0.281,
          0.281
        ],
        "angle": 0
      },
      {
        "kind": "crochets_mitaines",
        "cell": [
          9.289,
          0.12
        ],
        "size": [
          0.422,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "bottes",
        "cell": [
          9.22,
          1.525
        ],
        "size": [
          0.359,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          10,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "martel": {
    "name": "Maison des Martel",
    "grid": [
      "##WW#######WW###",
      "#SSSffl#CCCCO..#",
      "#......#.......#",
      "#.bb......cTTc.#",
      "#.........cTTc.#",
      "#.....V#.......#",
      "#......###.#####",
      "#......#v....HH#",
      "#u...........HH#",
      "#u.....#.......#",
      "#o.....#o...o..#",
      "##########PP####"
    ],
    "walk": ".P",
    "start": [
      10,
      10
    ],
    "city": false,
    "points": [
      {
        "name": "L'escalier, vers la chambre d'Élodie",
        "cell": [
          13,
          7
        ],
        "target": "chambre_elodie",
        "passage": true,
        "dialogue": null,
        "conditions": [],
        "text": "L'escalier, vers la chambre d'Élodie"
      },
      {
        "name": "La porte d'entrée",
        "cell": [
          10,
          11
        ],
        "target": "",
        "passage": true,
        "dialogue": "martel_sortie",
        "conditions": [],
        "text": "La porte d'entrée.",
        "doubleDoor": [
          [
            10,
            11
          ],
          [
            11,
            11
          ]
        ]
      },
      {
        "name": "Le dessin original, sur la table",
        "cell": [
          11,
          3
        ],
        "target": "",
        "passage": false,
        "dialogue": "martel_dessin",
        "conditions": [],
        "text": "Sur la table de la cuisine, le dessin d'Élodie, l'original. Six enfants derrière une porte noire. Sur la porte, une horloge, les deux aiguilles en haut. Le noir a troué le papier."
      },
      {
        "name": "Élodie Martel",
        "cell": [
          10,
          3
        ],
        "target": "",
        "dialogue": "elodie",
        "conditions": [
          "au_moins:1:!drapeau:elodie_prise,drapeau:elodie_sauve"
        ],
        "npc": "elodie",
        "text": "Élodie Martel"
      },
      {
        "name": "Sophie Martel",
        "cell": [
          14,
          2
        ],
        "target": "",
        "dialogue": "sophie",
        "conditions": [],
        "npc": "sophie",
        "text": "Sophie Martel"
      }
    ],
    "intro": "martel_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "sofa",
        "cell": [
          1,
          1
        ],
        "size": [
          3,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_basse",
        "cell": [
          2,
          3
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "television",
        "cell": [
          6,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "comptoir",
        "cell": [
          8,
          1
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "comptoir",
        "cell": [
          10,
          1
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cuisiniere",
        "cell": [
          12,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_cuisine",
        "cell": [
          11,
          3
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "grand_escalier",
        "cell": [
          13,
          7
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "foyer",
        "cell": [
          4,
          0
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "buffet_lampions",
        "cell": [
          1,
          8
        ],
        "size": [
          1,
          2
        ],
        "angle": -90
      },
      {
        "kind": "horloge_trotteuse",
        "cell": [
          1,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "lampe_pied",
        "cell": [
          6.188,
          0.216
        ],
        "size": [
          0.625,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "ficus",
        "cell": [
          0.95,
          9.216
        ],
        "size": [
          1.0,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          9.113,
          0.02
        ],
        "size": [
          0.375,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "telephone_mural",
        "cell": [
          14.338,
          0.12
        ],
        "size": [
          0.125,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "patere_manteaux",
        "cell": [
          8.123,
          9.216
        ],
        "size": [
          0.953,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "bottes",
        "cell": [
          12.22,
          10.525
        ],
        "size": [
          0.359,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          10.531,
          10.449
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      },
      {
        "kind": "npc_child",
        "cell": [
          10,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          14,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "pensionnat": {
    "name": "Pensionnat Saint-Côme",
    "grid": [
      "####################+#####",
      "#XXXXXXXX#.......#......F#",
      "#XXXXXXXX#.TTTTT.#..DD...#",
      "#XX...XXX#.......#.......#",
      "#XX...XXX#.TTTTT.#.......#",
      "#XXXXXXXX#.......#.......#",
      "#####x#######p#######p####",
      "#..o.....................#",
      "#........................#",
      "########..........########",
      "#YY....~..........Nee.BBB#",
      "#YY....~..........N...BBB#",
      "#......p..........p......#",
      "#...SS.#.......HH.#...w.j#",
      "#o.....#.......HH.#o..w.k#",
      "############PP############"
    ],
    "walk": ".pP",
    "start": [
      12,
      13
    ],
    "city": false,
    "points": [
      {
        "name": "Le grand escalier, vers le dortoir",
        "cell": [
          15,
          13
        ],
        "target": "dortoir",
        "passage": true,
        "dialogue": null,
        "conditions": [],
        "text": "Le grand escalier, vers le dortoir"
      },
      {
        "name": "La porte d'entrée",
        "cell": [
          12,
          15
        ],
        "target": "",
        "passage": true,
        "dialogue": "pensionnat_porte",
        "conditions": [],
        "text": "La porte d'entrée.",
        "doubleDoor": [
          [
            12,
            15
          ],
          [
            13,
            15
          ]
        ]
      },
      {
        "name": "Le bureau de sœur Agathe",
        "cell": [
          20,
          2
        ],
        "target": "",
        "passage": false,
        "dialogue": "bureau_agathe",
        "conditions": [],
        "text": "Le bureau de sœur Agathe. Un tiroir coincé."
      },
      {
        "name": "La chaufferie",
        "cell": [
          22,
          10
        ],
        "target": "",
        "passage": false,
        "dialogue": "chaufferie",
        "conditions": [],
        "text": "La chaufferie : une bonbonne de propane, un bidon de carburant, des extincteurs, des chiffons et du fil de fer. Un vieux brûleur au mazout dont le tuyau descend sous le plancher."
      },
      {
        "name": "Le mur de plâtre",
        "cell": [
          1,
          10
        ],
        "target": "",
        "passage": false,
        "dialogue": "escalier_mure",
        "conditions": [
          "!drapeau:escalier_ouvert"
        ],
        "text": "Un mur de plâtre récent. Un filet de sable passe dessous et disparaît dans la plinthe."
      },
      {
        "name": "L'escalier, vers le bas",
        "cell": [
          1,
          10
        ],
        "target": "",
        "passage": true,
        "dialogue": "escalier_descente",
        "conditions": [
          "drapeau:escalier_ouvert"
        ],
        "text": "L'escalier descend beaucoup plus profondément que ne le permet la hauteur du bâtiment."
      },
      {
        "name": "La trappe, sous le brûleur",
        "cell": [
          23,
          12
        ],
        "target": "",
        "passage": true,
        "dialogue": "escalier_descente",
        "conditions": [
          "drapeau:trappe_ouverte"
        ],
        "text": "L'escalier descend beaucoup plus profondément que ne le permet la hauteur du bâtiment."
      },
      {
        "name": "Thérèse Lavoie",
        "cell": [
          4,
          11
        ],
        "target": "",
        "dialogue": "therese_pensionnat",
        "conditions": [
          "drapeau:therese_vient"
        ],
        "npc": "therese",
        "text": "Thérèse Lavoie"
      }
    ],
    "intro": "pensionnat_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "decombres",
        "cell": [
          2,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "decombres",
        "cell": [
          5,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "decombres",
        "cell": [
          1,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "decombres",
        "cell": [
          7,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "decombres",
        "cell": [
          2,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "decombres",
        "cell": [
          6,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_refectoire",
        "cell": [
          11,
          2
        ],
        "size": [
          5,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_refectoire",
        "cell": [
          11,
          4
        ],
        "size": [
          5,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etabli_outils",
        "cell": [
          22,
          13
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "extincteurs",
        "cell": [
          19,
          10
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "chalumeau",
        "cell": [
          24,
          13
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bidon",
        "cell": [
          24,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_seaux",
        "cell": [
          4,
          13
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "fresque",
        "cell": [
          7,
          10
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "mur_noms",
        "cell": [
          18,
          10
        ],
        "size": [
          1,
          2
        ],
        "angle": 0
      },
      {
        "kind": "grand_escalier",
        "cell": [
          15,
          13
        ],
        "size": [
          2,
          2
        ],
        "angle": 0
      },
      {
        "kind": "porte_double",
        "cell": [
          12,
          15
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_service_chaufferie",
        "cell": [
          19,
          9
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "crucifix",
        "cell": [
          12.875,
          0.12
        ],
        "size": [
          0.25,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "sacre_coeur",
        "cell": [
          22.628,
          0.12
        ],
        "size": [
          0.344,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          24.098,
          0.544
        ],
        "size": [
          0.703,
          1.406
        ],
        "angle": 0
      },
      {
        "kind": "radiateur",
        "cell": [
          3.188,
          7.138
        ],
        "size": [
          0.625,
          0.812
        ],
        "angle": 0
      },
      {
        "kind": "boites_empilees",
        "cell": [
          1.055,
          14.045
        ],
        "size": [
          0.891,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "pelle_balai",
        "cell": [
          19.044,
          13.544
        ],
        "size": [
          0.812,
          1.406
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          4,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "police": {
    "name": "Poste de police — le sergent Dufresne",
    "grid": [
      "####WW####KKOW##",
      "#FF.EE...#.f..F#",
      "#........p.DD..#",
      "#...EE...#.cc..#",
      "#.......o#....o#",
      "##CCCCg###AA####",
      "#.........BBBo.#",
      "#..............#",
      "#o.............#",
      "######PP########"
    ],
    "walk": ".pPg",
    "start": [
      6,
      8
    ],
    "city": false,
    "points": [
      {
        "name": "La porte du poste",
        "cell": [
          6,
          9
        ],
        "target": "",
        "passage": true,
        "dialogue": "police_sortie",
        "conditions": [],
        "text": "Le comptoir, la porte du poste.",
        "doubleDoor": [
          [
            6,
            9
          ],
          [
            7,
            9
          ]
        ]
      },
      {
        "name": "Un papillon jaune collé sur l'écran",
        "cell": [
          12,
          1
        ],
        "target": "",
        "passage": false,
        "dialogue": "police_papillon",
        "conditions": [],
        "text": "Un papillon jaune, collé sur l'écran du sergent. De là, impossible de le lire."
      },
      {
        "name": "Sergent Marc-André Dufresne",
        "cell": [
          11,
          1
        ],
        "target": "",
        "dialogue": "dufresne",
        "conditions": [],
        "npc": "dufresne",
        "text": "Sergent Marc-André Dufresne"
      }
    ],
    "intro": "police_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "classeur",
        "cell": [
          1,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          2,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bureau_enqueteur",
        "cell": [
          4,
          1
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bureau_enqueteur",
        "cell": [
          4,
          3
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "tableau_liege",
        "cell": [
          10,
          0
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge_bureau",
        "cell": [
          12,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "fauteuil_dufresne",
        "cell": [
          11,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          14,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bureau_dufresne",
        "cell": [
          11,
          2
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "chaise_visiteur",
        "cell": [
          11,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "chaise_visiteur",
        "cell": [
          12,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "comptoir_police",
        "cell": [
          2,
          5
        ],
        "size": [
          4,
          1
        ],
        "angle": 0
      },
      {
        "kind": "portillon",
        "cell": [
          6,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "avis_recherche",
        "cell": [
          10,
          5
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "banc_attente",
        "cell": [
          10,
          6
        ],
        "size": [
          3,
          1
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          7.112,
          0.02
        ],
        "size": [
          0.375,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "carton_dossiers",
        "cell": [
          8.231,
          4.194
        ],
        "size": [
          0.438,
          0.406
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          14.153,
          4.053
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "ficus",
        "cell": [
          0.95,
          7.216
        ],
        "size": [
          1.0,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "cendrier_pied",
        "cell": [
          13.467,
          6.309
        ],
        "size": [
          0.266,
          0.641
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          6.531,
          8.449
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          11,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "qg": {
    "name": "QG de SAVE — bureau régional",
    "grid": [
      "#M#WW######WWWW#########",
      "#F..A.ho#.......o#SSSSS#",
      "#F.DDD..#..cccc..#.....#",
      "#F.DDD..#.PTTTT..#.SSSS#",
      "#.......#..TTTT..#.....#",
      "#..c.c..#..cccc..#.tt..#",
      "#o......#........#....o#",
      "#####p######p#######p###",
      "#......................#",
      "#......................#",
      "####..######.#####X#####",
      "#.......V#......#K.K.K.#",
      "#BBB.....#..uu..#..RR..#",
      "#........#......#......#",
      "#o.o.....#QQQQQQ#K.K.K.#",
      "####PP##################"
    ],
    "walk": ".pPX",
    "start": [
      12,
      6
    ],
    "city": false,
    "points": [
      {
        "name": "La porte, vers la fourgonnette",
        "cell": [
          4,
          15
        ],
        "target": "",
        "passage": true,
        "dialogue": "qg_sortie",
        "conditions": [],
        "text": "La porte, la fourgonnette garée dans la neige.",
        "doubleDoor": [
          [
            4,
            15
          ],
          [
            5,
            15
          ]
        ]
      },
      {
        "name": "La table de conférence, le dossier et le dessin",
        "cell": [
          11,
          3
        ],
        "target": "",
        "passage": false,
        "dialogue": "qg_dossier",
        "conditions": [],
        "text": "Le dossier : les fiches des trois enfants, l'adresse des Gagnon, un mot d'introduction pour le sergent Dufresne."
      },
      {
        "name": "Les casiers d'équipement",
        "cell": [
          10,
          14
        ],
        "target": "",
        "passage": false,
        "dialogue": "qg_casiers",
        "conditions": [],
        "text": "Les casiers : lampes puissantes, piles, trousses."
      },
      {
        "name": "Le contenant, sur le classeur",
        "cell": [
          6,
          1
        ],
        "target": "",
        "passage": false,
        "dialogue": "qg_contenant",
        "conditions": [],
        "text": "Sur le classeur, un cylindre d'acier gravé de cercles de confinement, couvercle à vis, vide, propre. L'étiquette, de la main d'Armand, est datée d'avant-hier."
      },
      {
        "name": "Armand Verville",
        "cell": [
          16,
          4
        ],
        "target": "",
        "dialogue": "armand",
        "conditions": [],
        "npc": "armand",
        "text": "Armand Verville"
      }
    ],
    "intro": "qg_briefing",
    "minutes": 0,
    "props": [
      {
        "kind": "bureau_armand",
        "cell": [
          3,
          2
        ],
        "size": [
          3,
          2
        ],
        "angle": 0
      },
      {
        "kind": "table_conference",
        "cell": [
          11,
          3
        ],
        "size": [
          4,
          2
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          17,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          19,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          21,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          17,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          19,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          21,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          10,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          11,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          12,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          13,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          14,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          15,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          18,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          19,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          20,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          21,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          22,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          19,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          20,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          21,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          22,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_lecture",
        "cell": [
          19,
          5
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "banc",
        "cell": [
          1,
          12
        ],
        "size": [
          3,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_examen",
        "cell": [
          19,
          12
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etabli",
        "cell": [
          12,
          12
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          8,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur_contenant",
        "cell": [
          6,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cadre_paysage",
        "cell": [
          1.88,
          -0.14
        ],
        "size": [
          0.641,
          1.12
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          4.203,
          1.373
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "lampe_pied",
        "cell": [
          7.138,
          0.216
        ],
        "size": [
          0.625,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "ficus",
        "cell": [
          0.95,
          5.216
        ],
        "size": [
          1.0,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          10.113,
          -0.14
        ],
        "size": [
          0.375,
          1.12
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          16.148,
          0.544
        ],
        "size": [
          0.703,
          1.406
        ],
        "angle": 0
      },
      {
        "kind": "boites_empilees",
        "cell": [
          22.005,
          6.075
        ],
        "size": [
          0.891,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "patere_manteaux",
        "cell": [
          1.023,
          13.216
        ],
        "size": [
          0.953,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "bottes",
        "cell": [
          3.27,
          14.525
        ],
        "size": [
          0.359,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          4.511,
          14.419
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      }
    ]
  },
  "qg_epilogue": {
    "name": "QG de SAVE — à l'aube",
    "grid": [
      "#M#WW######WWWW#########",
      "#F..A.ho#.......o#SSSSS#",
      "#F.DDD..#..cccc..#.....#",
      "#F.DDD..#.PTTTT..#.SSSS#",
      "#.......#..TTTT..#.....#",
      "#..c.c..#..cccc..#.tt..#",
      "#o......#........#....o#",
      "#####p######p#######p###",
      "#......................#",
      "#......................#",
      "####..######.#####X#####",
      "#.......V#......#K.K.K.#",
      "#BBB.....#..uu..#..RR..#",
      "#........#......#......#",
      "#o.o.....#QQQQQQ#K.K.K.#",
      "####PP##################"
    ],
    "walk": ".pPX",
    "start": [
      4,
      6
    ],
    "city": false,
    "points": [
      {
        "name": "Armand Verville",
        "cell": [
          4,
          4
        ],
        "target": "",
        "dialogue": "epilogue_armand",
        "conditions": [],
        "npc": "armand",
        "text": "Armand Verville"
      }
    ],
    "intro": "epilogue",
    "minutes": 0,
    "props": [
      {
        "kind": "bureau_armand",
        "cell": [
          3,
          2
        ],
        "size": [
          3,
          2
        ],
        "angle": 0
      },
      {
        "kind": "table_conference",
        "cell": [
          11,
          3
        ],
        "size": [
          4,
          2
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          2
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          1,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          17,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          19,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          21,
          11
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          17,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          19,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "armoire_confinement",
        "cell": [
          21,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          10,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          11,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          12,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          13,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          14,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "casiers_gris",
        "cell": [
          15,
          14
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          18,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          19,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          20,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          21,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          22,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          19,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          20,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          21,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etageres_archives",
        "cell": [
          22,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_lecture",
        "cell": [
          19,
          5
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "banc",
        "cell": [
          1,
          12
        ],
        "size": [
          3,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_examen",
        "cell": [
          19,
          12
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "etabli",
        "cell": [
          12,
          12
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge",
        "cell": [
          8,
          0
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cadre_paysage",
        "cell": [
          1.88,
          -0.14
        ],
        "size": [
          0.641,
          1.12
        ],
        "angle": 0
      },
      {
        "kind": "plante_pot",
        "cell": [
          4.203,
          1.373
        ],
        "size": [
          0.594,
          0.547
        ],
        "angle": 0
      },
      {
        "kind": "lampe_pied",
        "cell": [
          7.138,
          0.216
        ],
        "size": [
          0.625,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "ficus",
        "cell": [
          0.95,
          5.216
        ],
        "size": [
          1.0,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          10.113,
          -0.14
        ],
        "size": [
          0.375,
          1.12
        ],
        "angle": 0
      },
      {
        "kind": "classeur",
        "cell": [
          16.148,
          0.544
        ],
        "size": [
          0.703,
          1.406
        ],
        "angle": 0
      },
      {
        "kind": "boites_empilees",
        "cell": [
          22.005,
          6.075
        ],
        "size": [
          0.891,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "patere_manteaux",
        "cell": [
          1.023,
          13.216
        ],
        "size": [
          0.953,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "bottes",
        "cell": [
          3.27,
          14.525
        ],
        "size": [
          0.359,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          4.511,
          14.419
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      }
    ]
  },
  "quebec": {
    "name": "Charlesbourg, fin novembre",
    "grid": [
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "ffffffffffffffffffffffffffffffffffffffffffffssssffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnssssnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnssssnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnaannttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnaannttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnaannttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnaannttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnn####nnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnn####nnnnnnnnnnnttrrrrttnnnnnnnn######nnnnnnnnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnn####nnnnnnnnnnnttrrrrttnnnnnnnn######nnnnnnnnnnttrrrrttnnn####nnnnn",
      "nnnnn###################nnnnttrrrrttnnnnnnnnn####nnnnnnnnnnnttrrrrttnnnnnnnn######nnnnnnnnnnttrrrrttnnn####nnnnn",
      "nnnnn###################nnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnn####nnnnn",
      "nnnnn###################nnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnn####nnnnn",
      "nnnnnnnnnnnnttttnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnaannttrrrrttnnnnnnnnttnnnnnnnnnnaannttrrrrttnnnnttnnnnnn",
      "nnnnnnnnnnnnttttnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnaannttrrrrttnnnnnnnnttnnnnnnnnnnaannttrrrrttnnnnttnnnnnn",
      "nnaannnnnnnnttttnnjjjjnnaannttrrrrtthhhhhhnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnttnnnnaa",
      "nnaannnnnnnnttttnnjjjjnnaannttrrrrtthhhhhhnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnttnnnnaa",
      "nnnnnnnnnnnnttttnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnttnnnnnn",
      "nnnnnnnnnnnnttttnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnnnnnttnnnnnnnnnnnnnnttrrrrttnnnnttnnnnnn",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrvvvvvvrrrrrrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrvvvvvvrrrrrrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnnnaattrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttaannnnnnnnnnnnnnnnnnnnaattrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnaannnnttrrrrttaannnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnaannnnttrrrrttaannnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrccttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrccttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnn####nnnnnnnnnnnnttrrccttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnn####nnnnnnnnnnnnttrrccttnnnnkkkkkkkkkkkkkkkknnnnttrrrrttnnnnnnnnnnnn",
      "nnnnnnnn########nnnnnnnnaannttrrrrttnnnnnnnn####nnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnn#######nn",
      "nnnnnnnn########nnnnnnnnaannttrrrrttnnnnnnnn####nnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnn#######nn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnnnnttnnnnnnnnaannttrrrrttaannnnnnnnnnaannnnnnnnaattrrrrttnnnnttnnnnnn",
      "nnnnnnnn########nnnnnnnnnnnnttrrrrttnnnnnnnnnnttnnnnnnnnaannttrrrrttaannnnnnnnnnaannnnnnnnaattrrrrttnnnnttnnnnnn",
      "nnnnnnnnnnttttnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnttnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnttnncccc",
      "nnnnnnnnnnttttnnnnnnnnnnnnnnttrrrrttnnnnnnnnnnttnnnnnnnnnnnnttrrrrttnnnnnnnnnnnnnnnnnnnnnnnnttrrrrttnnnnttnncccc",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrccccrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "ttttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrttttttttttttttttttttttttttttrrrrtttttttttttttt",
      "nnnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnaannnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnaannnnnnnnnn",
      "nnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnaa",
      "nnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnaannnnnnnnnnnnnnnnnnnnnnnnnnnnaa",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn######nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
      "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn######nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn"
    ],
    "walk": "nrts",
    "start": [
      60,
      40
    ],
    "city": true,
    "points": [],
    "intro": "",
    "minutes": 1,
    "props": [
      {
        "kind": "ecole",
        "cell": [
          5.03,
          24.344
        ],
        "size": [
          18.008,
          3.656
        ],
        "angle": 0
      },
      {
        "kind": "martel",
        "cell": [
          45.289,
          21.859
        ],
        "size": [
          2.766,
          4.141
        ],
        "angle": 0
      },
      {
        "kind": "gagnon",
        "cell": [
          76.267,
          22.688
        ],
        "size": [
          4.938,
          3.312
        ],
        "angle": 0
      },
      {
        "kind": "triplex",
        "cell": [
          103.44,
          23.18
        ],
        "size": [
          3.18,
          4.82
        ],
        "angle": 0
      },
      {
        "kind": "eglise",
        "cell": [
          8.864,
          46.578
        ],
        "size": [
          6.273,
          9.422
        ],
        "angle": 0
      },
      {
        "kind": "archives",
        "cell": [
          44.172,
          49.312
        ],
        "size": [
          3.5,
          4.688
        ],
        "angle": 0
      },
      {
        "kind": "police",
        "cell": [
          103.782,
          51.414
        ],
        "size": [
          6.125,
          2.586
        ],
        "angle": 0
      },
      {
        "kind": "caisse",
        "cell": [
          51.052,
          69.523
        ],
        "size": [
          5.898,
          2.477
        ],
        "angle": 0
      },
      {
        "kind": "patinoire",
        "cell": [
          77.457,
          49.164
        ],
        "size": [
          5.086,
          2.836
        ],
        "angle": 0
      },
      {
        "kind": "module_jeux",
        "cell": [
          19.16,
          30.643
        ],
        "size": [
          1.68,
          1.477
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          0.62,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          4.222,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          8.822,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          12.022,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          17.022,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          20.422,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          25.224,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          28.622,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          33.022,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          36.822,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          40.422,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          42.02,
          1.481
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          41.822,
          -0.919
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          48.822,
          2.081
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          49.02,
          -0.519
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          50.422,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          54.624,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          58.422,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          63.02,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          66.222,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          71.222,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          74.822,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          79.622,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          83.022,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          87.82,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          91.422,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          96.022,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          99.622,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          104.622,
          4.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          108.222,
          4.381
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          110.622,
          4.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          2.125,
          30.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          24.125,
          30.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          36.422,
          18.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          56.422,
          20.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          56.125,
          28.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          68.125,
          18.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          88.125,
          18.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          88.422,
          28.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          110.422,
          30.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          22.42,
          44.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          24.42,
          52.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          36.125,
          44.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          56.422,
          54.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          68.125,
          42.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          90.125,
          42.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          68.125,
          54.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          90.125,
          54.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          80.422,
          54.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          4.42,
          68.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          18.125,
          66.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          80.125,
          68.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          100.422,
          66.281
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "arbre",
        "cell": [
          110.125,
          68.506
        ],
        "size": [
          1.75,
          1.594
        ],
        "angle": 0
      },
      {
        "kind": "sapin_noel",
        "cell": [
          60.617,
          68.93
        ],
        "size": [
          0.766,
          1.07
        ],
        "angle": 0
      },
      {
        "kind": "voiture_bleue",
        "cell": [
          16.875,
          12.936
        ],
        "size": [
          2.25,
          1.062
        ],
        "angle": 0
      },
      {
        "kind": "voiture_bordeaux",
        "cell": [
          6.939,
          39.039
        ],
        "size": [
          2.125,
          0.961
        ],
        "angle": 0
      },
      {
        "kind": "voiture_verte",
        "cell": [
          81.099,
          39.078
        ],
        "size": [
          1.805,
          0.922
        ],
        "angle": 0
      },
      {
        "kind": "voiture_grise",
        "cell": [
          38.953,
          63.031
        ],
        "size": [
          2.094,
          0.969
        ],
        "angle": 0
      },
      {
        "kind": "auto_police",
        "cell": [
          108.98,
          57.109
        ],
        "size": [
          2.039,
          0.891
        ],
        "angle": 0
      },
      {
        "kind": "voiture_verticale",
        "cell": [
          64.48,
          50.453
        ],
        "size": [
          1.039,
          1.547
        ],
        "angle": 0
      },
      {
        "kind": "fourgonnette_save",
        "cell": [
          55.735,
          38.727
        ],
        "size": [
          2.531,
          1.273
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          26.636,
          16.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          58.637,
          16.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          100.636,
          16.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          26.636,
          42.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          68.636,
          32.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          100.636,
          32.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          36.637,
          56.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          58.637,
          56.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "lampadaire",
        "cell": [
          100.636,
          56.041
        ],
        "size": [
          0.727,
          1.859
        ],
        "angle": 0
      },
      {
        "kind": "cedre_rond",
        "cell": [
          40.486,
          25.072
        ],
        "size": [
          0.828,
          0.828
        ],
        "angle": 0
      },
      {
        "kind": "bois_de_chauffage",
        "cell": [
          52.578,
          25.205
        ],
        "size": [
          0.844,
          0.695
        ],
        "angle": 0
      },
      {
        "kind": "bac_vert",
        "cell": [
          72.383,
          25.093
        ],
        "size": [
          0.43,
          0.805
        ],
        "angle": 0
      },
      {
        "kind": "bac_bleu",
        "cell": [
          73.266,
          25.218
        ],
        "size": [
          0.469,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "traineau",
        "cell": [
          80.597,
          31.198
        ],
        "size": [
          0.805,
          0.602
        ],
        "angle": 0
      },
      {
        "kind": "bac_vert",
        "cell": [
          100.683,
          27.093
        ],
        "size": [
          0.43,
          0.805
        ],
        "angle": 0
      },
      {
        "kind": "support_velos",
        "cell": [
          108.712,
          27.384
        ],
        "size": [
          0.773,
          0.516
        ],
        "angle": 0
      },
      {
        "kind": "epinette",
        "cell": [
          53.922,
          52.181
        ],
        "size": [
          1.156,
          1.719
        ],
        "angle": 0
      },
      {
        "kind": "boite_aux_lettres",
        "cell": [
          100.706,
          53.025
        ],
        "size": [
          0.391,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "cedre_rond",
        "cell": [
          36.586,
          31.132
        ],
        "size": [
          0.828,
          0.828
        ],
        "angle": 0
      },
      {
        "kind": "cedre_rond",
        "cell": [
          38.586,
          31.132
        ],
        "size": [
          0.828,
          0.828
        ],
        "angle": 0
      },
      {
        "kind": "cedre_rond",
        "cell": [
          40.586,
          31.132
        ],
        "size": [
          0.828,
          0.828
        ],
        "angle": 0
      },
      {
        "kind": "support_velos",
        "cell": [
          6.612,
          29.384
        ],
        "size": [
          0.773,
          0.516
        ],
        "angle": 0
      },
      {
        "kind": "jardiniere",
        "cell": [
          8.678,
          57.158
        ],
        "size": [
          0.641,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "jardiniere",
        "cell": [
          14.678,
          57.158
        ],
        "size": [
          0.641,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_enneige",
        "cell": [
          78.566,
          53.259
        ],
        "size": [
          0.867,
          0.641
        ],
        "angle": 0
      },
      {
        "kind": "panneau_sentier",
        "cell": [
          48.825,
          7.08
        ],
        "size": [
          0.75,
          0.82
        ],
        "angle": 0
      },
      {
        "kind": "arret_autobus",
        "cell": [
          70.258,
          40.847
        ],
        "size": [
          0.281,
          0.953
        ],
        "angle": 0
      },
      {
        "kind": "borne_fontaine",
        "cell": [
          27.133,
          33.212
        ],
        "size": [
          0.531,
          0.688
        ],
        "angle": 0
      },
      {
        "kind": "borne_fontaine",
        "cell": [
          91.133,
          57.212
        ],
        "size": [
          0.531,
          0.688
        ],
        "angle": 0
      },
      {
        "kind": "boite_journaux",
        "cell": [
          58.967,
          33.056
        ],
        "size": [
          0.469,
          0.844
        ],
        "angle": 0
      },
      {
        "kind": "panneau_rue",
        "cell": [
          68.581,
          56.947
        ],
        "size": [
          0.438,
          0.953
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          16.062,
          7.158
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          84.061,
          7.158
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          72.061,
          67.158
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          2.582,
          17.431
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          108.582,
          43.431
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          40.582,
          67.431
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          25.663,
          16.658
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          69.062,
          46.658
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          100.062,
          56.658
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "banc_de_neige",
        "cell": [
          36.062,
          66.158
        ],
        "size": [
          1.875,
          0.742
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          42.982,
          27.131
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          81.182,
          26.931
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "tas_de_neige",
        "cell": [
          106.382,
          28.731
        ],
        "size": [
          0.836,
          0.469
        ],
        "angle": 0
      },
      {
        "kind": "boite_aux_lettres",
        "cell": [
          49.405,
          32.725
        ],
        "size": [
          0.391,
          0.875
        ],
        "angle": 0
      },
      {
        "kind": "boite_aux_lettres",
        "cell": [
          79.205,
          32.725
        ],
        "size": [
          0.391,
          0.875
        ],
        "angle": 0
      }
    ]
  },
  "sept_portes": {
    "name": "Sous le pensionnat — la salle aux sept portes",
    "grid": [
      "",
      "     O#0#O",
      "   6#.....#1",
      "  #.........#",
      "  #.........#",
      " O...*...*...O",
      " #...........#",
      " 5...........2",
      " #...........#",
      " O...*...*...O",
      "  #.........#",
      "  #.........3",
      "   4#.....##",
      "     ##H#B",
      ""
    ],
    "walk": ".H",
    "start": [
      7,
      12
    ],
    "city": false,
    "points": [
      {
        "name": "Porte noire",
        "cell": [
          7.0,
          1.75
        ],
        "target": "",
        "text": "La porte noire domine la salle."
      },
      {
        "name": "Porte 6",
        "cell": [
          3.0,
          2.75
        ],
        "target": "",
        "text": "La porte 6 est fermée."
      },
      {
        "name": "Porte 1",
        "cell": [
          11.0,
          2.75
        ],
        "target": "",
        "text": "La porte 1 est fermée."
      },
      {
        "name": "Porte 5",
        "cell": [
          1.35,
          7.5
        ],
        "target": "",
        "text": "La porte 5 est fermée."
      },
      {
        "name": "Porte 2",
        "cell": [
          12.65,
          7.5
        ],
        "target": "",
        "text": "La porte 2 est fermée."
      },
      {
        "name": "Porte 3",
        "cell": [
          11.65,
          11.5
        ],
        "target": "",
        "text": "La porte 3 est fermée."
      },
      {
        "name": "Porte 4",
        "cell": [
          3.0,
          12.5
        ],
        "target": "",
        "text": "La porte 4 est fermée."
      },
      {
        "name": "Le brûleur",
        "cell": [
          9,
          13
        ],
        "target": "",
        "text": "Le vieux brûleur repose sur les dalles."
      }
    ],
    "intro": "",
    "minutes": 0,
    "props": [
      {
        "kind": "porte_noire",
        "cell": [
          7.0,
          1.75
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          3.0,
          2.75
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          11.0,
          2.75
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          1.35,
          7.5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          12.65,
          7.5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          11.65,
          11.5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "porte_fermee",
        "cell": [
          3.0,
          12.5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bruleur",
        "cell": [
          9,
          13
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "therese": {
    "name": "Appartement de Thérèse Lavoie",
    "grid": [
      "##WW###+##",
      "#ao..l.CC#",
      "#........#",
      "#..TTc...#",
      "#........#",
      "#.......S#",
      "#o....k.S#",
      "####PP####"
    ],
    "walk": ".",
    "start": [
      4,
      6
    ],
    "city": false,
    "points": [
      {
        "name": "La porte de l'appartement",
        "cell": [
          4,
          7
        ],
        "target": "",
        "passage": true,
        "dialogue": "therese_sortie",
        "conditions": [],
        "text": "La porte de l'appartement.",
        "doubleDoor": [
          [
            4,
            7
          ],
          [
            5,
            7
          ]
        ]
      },
      {
        "name": "La boîte à chaussures de coupures",
        "cell": [
          3,
          3
        ],
        "target": "",
        "passage": false,
        "dialogue": "therese",
        "conditions": [],
        "text": "La boîte à chaussures est ouverte sur la table."
      },
      {
        "name": "Thérèse Lavoie",
        "cell": [
          2,
          3
        ],
        "target": "",
        "dialogue": "therese",
        "conditions": [],
        "npc": "therese",
        "text": "Thérèse Lavoie"
      }
    ],
    "intro": "therese_entree",
    "minutes": 0,
    "props": [
      {
        "kind": "berceuse",
        "cell": [
          1,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "table_boite_therese",
        "cell": [
          3,
          3
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "comptoir",
        "cell": [
          7,
          1
        ],
        "size": [
          2,
          1
        ],
        "angle": 0
      },
      {
        "kind": "bibliotheque",
        "cell": [
          8,
          5
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "horloge_grand_pere",
        "cell": [
          8,
          6
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "patere",
        "cell": [
          6,
          6
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "cafetiere",
        "cell": [
          8,
          1
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      },
      {
        "kind": "crucifix",
        "cell": [
          1.325,
          0.02
        ],
        "size": [
          0.25,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "sacre_coeur",
        "cell": [
          6.178,
          0.02
        ],
        "size": [
          0.344,
          0.96
        ],
        "angle": 0
      },
      {
        "kind": "calendrier",
        "cell": [
          6.963,
          0.12
        ],
        "size": [
          0.375,
          0.86
        ],
        "angle": 0
      },
      {
        "kind": "lampe_pied",
        "cell": [
          5.188,
          0.216
        ],
        "size": [
          0.625,
          1.734
        ],
        "angle": 0
      },
      {
        "kind": "tricot",
        "cell": [
          2.212,
          1.478
        ],
        "size": [
          0.375,
          0.422
        ],
        "angle": 0
      },
      {
        "kind": "pile_journaux",
        "cell": [
          1.231,
          6.525
        ],
        "size": [
          0.438,
          0.375
        ],
        "angle": 0
      },
      {
        "kind": "tapis_entree",
        "cell": [
          4.531,
          6.769
        ],
        "size": [
          0.938,
          0.531
        ],
        "angle": 0
      },
      {
        "kind": "npc",
        "cell": [
          2,
          3
        ],
        "size": [
          1,
          1
        ],
        "angle": 0
      }
    ]
  },
  "terrain": {
    "name": "Terrain du pensionnat",
    "grid": [
      "tttttttttttttttttttttttttttttt",
      "tttttttttttttttttttttttttttttt",
      "ttttww############XXXXXXwwtttt",
      "ttttww############XXXXXXwwtttt",
      "ttttww############XXXXXXwwtttt",
      "ttttww##################wwtttt",
      "ttttww##################wwtttt",
      "ttttww##################wwtttt",
      "ttttww##################wwtttt",
      "ttttww##m#m#m#PP#m#m#m##wwtttt",
      "ttttwwwwwwwwww:wwwwwwwwwwwtttt",
      "ttttwwwwwwwwww:wwwwwwwwwwwtttt",
      "ttttwwwwwwwwww:wwwwwwwwwwwtttt",
      "ttttwwwwwwwww:wwwwwwwwwwwwtttt",
      "ttttwwwwwwwww:wwwwwwwwwwwwtttt",
      "wwwwwwwwwwwww:wwwwwwwwwwwwwwww",
      "wwwwfffffffG:wwwwGffffffffwwww",
      ",,,,,,,,,,,,:,,,,,,,,,,,,,,,,,",
      ",,,,,,,vvv,,,,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"
    ],
    "walk": ".twpP:,",
    "start": [
      14,
      18
    ],
    "city": false,
    "points": []
  }
};
export const dialogues = {
  "archives_entree": {
    "lignes": [
      "L'annexe des Archives de la Ville, après les heures. Une porte de service, un gardien."
    ],
    "choix": [
      {
        "texte": "Frapper à la porte de service",
        "etiquette": "Dominique",
        "si": [
          "envoye_debout:dominique"
        ],
        "suite": "archives_real"
      },
      {
        "texte": "Frapper à la porte de service",
        "si": [
          "!envoye_debout:dominique"
        ],
        "suite": "archives_real_inconnu"
      }
    ]
  },
  "archives_real": {
    "lignes": [
      "Réal|« Mademoiselle Ferland? Vous savez l'heure qu'il est? »",
      "Dominique|« Trois enfants, Réal. »",
      "Réal|Il sort ses clés. « C'est frette dans la salle de lecture. Le chauffage part à six heures. Vos amis gardent leurs mains dans leurs poches. »",
      "Patrice|« Promis. »",
      "Réal|« Toi, surtout. »"
    ],
    "effets": {
      "visite": "archives"
    },
    "fin": true
  },
  "archives_real_inconnu": {
    "lignes": [
      "Réal|Le gardien hésite. « Je vous connais pas, vous autres. » Il sort ses clés quand même. « La salle de lecture est frette, le chauffage part à six heures. Vos amis touchent à rien. »"
    ],
    "effets": {
      "heure": 10,
      "visite": "archives"
    },
    "fin": true
  },
  "archives_real_parle": {
    "lignes": [
      "Réal|« Vos amis touchent à rien. »"
    ],
    "fin": true
  },
  "archives_lecteur": {
    "lignes": [
      "La salle de lecture, frette. Le lecteur de microfilms, les boîtes du fonds."
    ],
    "choix": [
      {
        "texte": "« Saint-Côme, novembre 1967 »",
        "si": [
          "!drapeau:archives_cherche",
          "indice:article_67"
        ],
        "effets": {
          "heure": 20,
          "drapeau": {
            "archives_cherche": true
          }
        },
        "jet": {
          "competence": "recherche",
          "qui": "dominique",
          "resultats": {
            "echec": "archives_echec",
            "reussite": "archives_reussite",
            "haute": "archives_haute"
          }
        }
      },
      {
        "texte": "« Un incendie avec des enfants, avant 1980 »",
        "si": [
          "!drapeau:archives_cherche",
          "indice:sable_os"
        ],
        "effets": {
          "heure": 30,
          "drapeau": {
            "archives_cherche": true
          }
        },
        "jet": {
          "competence": "recherche",
          "qui": "dominique",
          "resultats": {
            "echec": "archives_echec",
            "reussite": "archives_reussite",
            "haute": "archives_haute"
          }
        }
      },
      {
        "texte": "« Toutes les disparitions d'enfants du fonds »",
        "si": [
          "!drapeau:archives_cherche"
        ],
        "effets": {
          "heure": 50,
          "drapeau": {
            "archives_cherche": true
          }
        },
        "jet": {
          "competence": "recherche",
          "qui": "dominique",
          "resultats": {
            "echec": "archives_echec",
            "reussite": "archives_reussite",
            "haute": "archives_haute"
          }
        }
      },
      {
        "texte": "Relire ce qu'on a trouvé",
        "si": [
          "drapeau:archives_cherche"
        ],
        "suite": "archives_table"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "archives_echec": {
    "lignes": [
      "Dominique lit à voix haute, par morceaux, comme on lit pour soi. Ce qu'elle trouve, elle le pose sur la table, une pièce à la fois."
    ],
    "effets": {
      "drapeau": {
        "archives_niveau": 0
      }
    },
    "suite": "archives_microfilm"
  },
  "archives_reussite": {
    "lignes": [
      "Dominique lit à voix haute, par morceaux, comme on lit pour soi. Ce qu'elle trouve, elle le pose sur la table, une pièce à la fois."
    ],
    "effets": {
      "drapeau": {
        "archives_niveau": 1
      }
    },
    "suite": "archives_microfilm"
  },
  "archives_haute": {
    "lignes": [
      "Dominique lit à voix haute, par morceaux, comme on lit pour soi. Ce qu'elle trouve, elle le pose sur la table, une pièce à la fois."
    ],
    "effets": {
      "drapeau": {
        "archives_niveau": 2
      }
    },
    "suite": "archives_microfilm"
  },
  "archives_microfilm": {
    "lignes": [
      "Dominique|« 8 novembre 1967. \"Trois pensionnaires introuvables après l'incendie de Saint-Côme.\" Gilles Bérubé, neuf ans. Louise Fortin, huit ans. Réjean Caron, dix ans. \"Les recherches n'ont permis de retrouver aucun reste humain dans les décombres de l'aile nord. La thèse de la fugue est privilégiée.\" »",
      "Yvon|« En novembre? Sans bottes? Essaie donc de me faire croire à une fugue avec ça. »",
      "Dominique|« \"Mme Germaine Lavoie, concierge de l'établissement, a donné l'alerte.\" » Elle fait défiler. « Un suivi, en 87. \"Vingt ans après.\" La fille de la concierge. Thérèse Lavoie, \"qui habite toujours Charlesbourg\". Le triplex de la 4e Avenue. »",
      "Dominique|Elle lit, plus lentement. « \"On chantait pour pas entendre la cloche.\" Le pensionnat est \"au bout du chemin du boisé\". »"
    ],
    "image": "res://art/scenario1/pieces/photocopie_1967_microfilm.png",
    "effets": {
      "indice": [
        "trois_noms",
        "germaine"
      ]
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:archives_niveau>=1"
        ],
        "suite": "archives_pompiers"
      },
      {
        "texte": "Continuer",
        "si": [
          "drapeau:archives_niveau<1"
        ],
        "suite": "archives_conduite_tard"
      }
    ]
  },
  "archives_pompiers": {
    "lignes": [
      "Dominique|« Rapport du capitaine des pompiers. \"Une forme humaine est sortie par une fenêtre du corridor nord, le manteau en flammes, et s'est éloignée dans la neige. Le manteau brûlait encore à cinquante pieds. Aucune empreinte.\" »",
      "Patrice|« Cinquante pieds dans la neige avec le manteau en feu? Tu te roules à terre pis ça s'éteint. Lui, y a continué d'avancer. »",
      "Lucie|« Il est resté debout. »"
    ],
    "image": "res://art/scenario1/pieces/rapport_pompiers.png",
    "effets": {
      "indice": "pompiers"
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:archives_niveau>=2"
        ],
        "suite": "archives_cloche"
      },
      {
        "texte": "Continuer",
        "si": [
          "drapeau:archives_niveau<2"
        ],
        "suite": "archives_conduite"
      }
    ]
  },
  "archives_cloche": {
    "lignes": [
      "Dominique|« La chronique de la paroisse. \"La cloche de la chapelle, démontée depuis septembre pour être refondue, a sonné sept coups à sept heures ce soir-là.\" » Un temps. « Démontée. Elle était à terre, dans la sacristie. »",
      "Yvon|« Pis elle a sonné. »",
      "Dominique|« Sept coups. »"
    ],
    "effets": {
      "indice": "cloche_67"
    },
    "suite": "archives_conduite"
  },
  "archives_conduite_tard": {
    "lignes": [
      "Il faut encore vingt minutes de boîtes mal classées, de cotes qui ne mènent nulle part. Puis Dominique tire un carton de l'entrepôt municipal."
    ],
    "effets": {
      "heure": 15
    },
    "suite": "archives_conduite"
  },
  "archives_conduite": {
    "lignes": [
      "Dominique|Elle ouvre une autre boîte. « Classé sous “Divers”. Le tiroir où les réponses vont mourir. Attendez. Le dossier de l'entrepôt municipal, le plan du pensionnat… Il y a une trappe de service sous le brûleur de la chaufferie. »",
      "Dominique|Puis un feuillet récent, agrafé par-dessus. « Réfection de la conduite de l'ancien pensionnat. Daté d'il y a trois semaines. »",
      "Patrice|« Trois semaines. Le premier, c'est onze jours. »",
      "Dominique|« Le temps de trouver le chemin. »"
    ],
    "image": "res://art/scenario1/pieces/permis_egout.png",
    "effets": {
      "indice": "conduite"
    },
    "fin": true
  },
  "archives_table": {
    "lignes": [
      "La table de plans."
    ],
    "choix": [
      {
        "texte": "Le plan et le permis",
        "si": [
          "indice:conduite"
        ],
        "suite": "archives_relire_plan"
      },
      {
        "texte": "Le microfilm",
        "si": [
          "indice:trois_noms"
        ],
        "suite": "archives_relire_microfilm"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "archives_relire_plan": {
    "lignes": [
      "Le plan de 1967 : la chaufferie, le brûleur, et dessous, une trappe de service. Agrafé par-dessus, le permis : réfection de la conduite, il y a trois semaines."
    ],
    "image": "res://art/scenario1/pieces/plan_1967.png",
    "fin": true
  },
  "archives_relire_microfilm": {
    "lignes": [
      "Gilles Bérubé, neuf ans. Louise Fortin, huit ans. Réjean Caron, dix ans. « Aucun reste humain. »"
    ],
    "image": "res://art/scenario1/pieces/photocopie_1967_microfilm.png",
    "fin": true
  },
  "archives_sortie": {
    "lignes": [
      "La porte de service."
    ],
    "choix": [
      {
        "texte": "Partir",
        "suite": "archives_partir"
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "archives_partir": {
    "lignes": [
      "Réal|[i]En refermant derrière vous.[/i] « Vous avez trouvé ? »",
      "Dominique|« Oui. »",
      "Réal|« Vous avez pas l'air contente. »"
    ],
    "effets": {
      "aller": "dehors"
    },
    "fermer": true
  },
  "therese_entree": {
    "lignes": [
      "Le troisième étage d'un triplex. Thérèse Lavoie ouvre avant que vous ayez sonné. Sur la table de la cuisine, une boîte à chaussures pleine de coupures jaunies. Près de la porte, une clé de fer pend à un clou.",
      "Thérèse|« Je savais que quelqu'un finirait par venir. » Elle s'efface pour vous laisser passer. « Entrez. Je vais refaire du café. Celui-là, ça fait trois jours que je le réchauffe. »",
      "Thérèse|Elle regarde Lucie. « Vous, vous êtes docteur. Ça se voit aux mains. »",
      "Lucie|« Je l'étais. »",
      "Thérèse|« On l'est toujours. Comme concierge. »"
    ],
    "effets": {
      "visite": "therese"
    },
    "fin": true
  },
  "therese": {
    "lignes": [
      "Thérèse|La boîte à chaussures est ouverte sur la table."
    ],
    "choix": [
      {
        "texte": "« Parlez-nous de sœur Agathe. »",
        "si": [
          "!drapeau:therese_sujet_agathe"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "therese_sujet_agathe": true
          }
        },
        "suite": "therese_agathe",
        "retour": true
      },
      {
        "texte": "« Le feu. »",
        "si": [
          "!drapeau:therese_sujet_feu"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "therese_sujet_feu": true
          }
        },
        "suite": "therese_feu",
        "retour": true
      },
      {
        "texte": "« Comment on y va ? »",
        "si": [
          "!drapeau:therese_sujet_chemin"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "therese_sujet_chemin": true
          }
        },
        "suite": "therese_chemin",
        "retour": true
      },
      {
        "texte": "Se lever",
        "suite": "therese_depart"
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "therese_agathe": {
    "lignes": [
      "Thérèse|« Tous les soirs, à sept heures moins cinq, elle passait entre les lits. \"Le Bonhomme Sept-Heures va venir chercher ceux qui dorment pas.\" Comme un employé de la maison. Le Bonhomme va passer. Le Bonhomme t'a vu. »",
      "Lucie|« Vous y croyiez, vous ? »",
      "Thérèse|« J'avais treize ans, j'étais la fille de la concierge, je couchais pas là. » Elle s'arrête. « Les petits le voyaient dans les fenêtres. Ils me le montraient. Moi, je voyais rien. Je leur disais d'arrêter d'inventer. »",
      "Thérèse|Un silence. Elle sort une photo de classe, pointe trois visages. « Louise Fortin. C'était mon amie. Huit ans, elle me suivait partout. Gilles Bérubé. Pis Réjean Caron, le grand. Il faisait le brave. »",
      "Yvon|« Ils sont jamais revenus. »",
      "Thérèse|« Ils sont jamais partis, ma mère disait. »"
    ],
    "image": "res://art/scenario1/pieces/photo_classe.png",
    "effets": {
      "indice": [
        "agathe",
        "louise"
      ]
    },
    "fin": true
  },
  "therese_feu": {
    "lignes": [
      "Thérèse|« C'est ma mère qui l'a mis. »",
      "Yvon|« L'incendie de l'aile nord ? »",
      "Thérèse|« Elle l'a vu sortir du dortoir avec son sac. Elle l'a pas suivi : elle l'a barré. Le bidon d'huile à chauffage dans le corridor, pis ça. » Elle pose sur la table un briquet tempête en laiton, usé jusqu'au cuivre aux arêtes.",
      "Patrice|« De l'huile à chauffage dans un corridor en bois? Votre mère avait du front tout le tour de la tête. »",
      "Thérèse|« Ma mère avait peur. C'est pas pareil. Ça pousse plus fort. » Elle tire une photo de la boîte. « Un pompier l'a prise. Il me l'a donnée en 87, pour l'article. Il est sorti en feu. Il a pas roulé dans la neige. »",
      "Sur la photo : une forme noire dans une fenêtre en flammes. Tout le reste est noir ; seul le manteau brûle.",
      "Thérèse|Elle pousse le briquet vers vous. « Il est pas magique. Mais il s'éteint pas quand il faut pas. »"
    ],
    "effets": {
      "indice": "photo_feu",
      "objet": "briquet"
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "indice:feu"
        ],
        "suite": "therese_feu_frisson"
      },
      {
        "texte": "Continuer",
        "si": [
          "!indice:feu"
        ],
        "suite": "therese_feu_fin"
      }
    ]
  },
  "therese_feu_frisson": {
    "lignes": [
      "Thérèse|[i]Plus bas.[/i] « Le feu l'a pas tué. Ma mère disait qu'il avait appris à attendre. »"
    ],
    "fin": true
  },
  "therese_feu_fin": {
    "lignes": [
      "Thérèse referme la boîte."
    ],
    "fin": true
  },
  "therese_chemin": {
    "lignes": [
      "Thérèse|« Par le sentier du boisé, au bout de la rue, au nord. Dix minutes. Quinze avec mes genoux. »",
      "Thérèse|Elle décroche la clé de fer du clou près de la porte. « La porte de service de la chaufferie. Ma mère l'a jamais rendue. »",
      "Thérèse|Un temps. « La conduite que la Ville a rouverte au mois passé, je l'ai vue. J'ai appelé la Ville. On m'a dit merci madame. »"
    ],
    "effets": {
      "indice": "cle_chaufferie",
      "objet": "cle_sous_sol"
    },
    "fin": true
  },
  "therese_depart": {
    "lignes": [
      "Thérèse|Quand vous vous levez, elle prend son manteau à la patère. « Je veux venir. Je veux voir Louise. »",
      "Yvon|« Madame Lavoie… »",
      "Thérèse|« Thérèse. »"
    ],
    "choix": [
      {
        "texte": "Accepter",
        "suite": "therese_accepter"
      },
      {
        "texte": "Refuser doucement",
        "suite": "therese_refuser"
      }
    ]
  },
  "therese_accepter": {
    "lignes": [
      "Lucie|« Restez en haut de l'escalier. Même si vous entendez du bruit, vous restez là. »",
      "Thérèse|« J'ai pas descendu en 67. Je descendrai pas à soir. »"
    ],
    "effets": {
      "drapeau": {
        "therese_vient": true
      },
      "aller": "dehors"
    },
    "fermer": true
  },
  "therese_refuser": {
    "lignes": [
      "Yvon|« Gardez le téléphone près de vous. Si on la trouve, vous allez le savoir de ma bouche. »",
      "Thérèse|Elle hoche la tête. « Dites-lui que je suis vieille. Qu'elle rie pas. »"
    ],
    "effets": {
      "aller": "dehors"
    },
    "fermer": true
  },
  "therese_sortie": {
    "lignes": [
      "La porte de l'appartement."
    ],
    "choix": [
      {
        "texte": "Partir",
        "suite": "therese_depart"
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "ecole_entree": {
    "lignes": [
      "Les corridors sentent les bottes mouillées, la cire à plancher et la cafétéria. Sur une dizaine de dessins punaisés au mur, la même silhouette noire, trop grande, avec un sac.",
      "Nicole|Une éducatrice vient à votre rencontre avant que vous la cherchiez. « Excusez-moi. Vous êtes de la police? Je peux vous parler deux minutes? »",
      "Yvon|« Presque. »",
      "Nicole|« Ça fait trois semaines que j'essaie de le dire. Trois fois, près de la clôture. Toujours un peu avant sept, quand il reste des parents à attendre. Il était trop grand. Le lendemain, j'ai été voir dans la neige. Aucune trace. »",
      "Lucie|« Trop grand comment ? »",
      "Nicole|« Comme… Vous savez, quand on se penche pour parler à un enfant ? Lui, il se penchait pour regarder par-dessus les adultes. Son visage, je l'ai jamais vu. »",
      "Yvon|« Il regardait où ? »",
      "Nicole|« Pas la cour. La rue d'en haut. La dernière fois, je l'ai vu monter sur un porche comme… » Elle cherche. « Comme une ombre qui monte un mur. »",
      "Dominique|« Quelle maison ? »",
      "Nicole|« Je sais pas. Une maison blanche, un porche vert. D'ici, on voit juste les toits. »"
    ],
    "effets": {
      "heure": 5,
      "visite": "ecole"
    },
    "fin": true
  },
  "ecole_dessins": {
    "lignes": [
      "Une dizaine de dessins d'enfants, punaisés au mur. La même silhouette noire, trop grande, avec un sac. Sur l'un, elle regarde par une fenêtre.",
      "Dominique|[i]Devant les dessins.[/i] « Dix enfants. Le même. Ils l'ont pas tous vu. Ils se le sont raconté. »"
    ],
    "fin": true
  },
  "ouellet": {
    "lignes": [
      "Nicole|« Personne m'a demandé, avant vous autres. Une maison blanche, un porche vert, dans la rue d'en haut. C'est tout ce que je sais. »"
    ],
    "fin": true
  },
  "felix": {
    "lignes": [
      "Félix|Assis sous les crochets à manteaux, bottes aux pieds, manteau fermé jusqu'au nez."
    ],
    "choix": [
      {
        "texte": "« Salut, mon homme. Le monsieur de la clôture, tu l'as vu, toi ? »",
        "si": [
          "!drapeau:felix_brusque",
          "!drapeau:felix_parle"
        ],
        "effets": {
          "drapeau": {
            "felix_brusque": true
          }
        },
        "suite": "felix_brusque"
      },
      {
        "texte": "S'accroupir à côté de lui, promettre de ne pas rire",
        "etiquette": "Lucie",
        "si": [
          "envoye_debout:lucie",
          "!drapeau:felix_parle"
        ],
        "effets": {
          "heure": 10
        },
        "suite": "felix_lucie"
      },
      {
        "texte": "S'accroupir à côté de lui, promettre de ne pas rire",
        "etiquette": "Patrice",
        "si": [
          "!envoye_debout:lucie",
          "envoye_debout:patrice",
          "!drapeau:felix_parle"
        ],
        "effets": {
          "heure": 10
        },
        "suite": "felix_patrice"
      },
      {
        "texte": "Le laisser"
      }
    ]
  },
  "felix_brusque": {
    "lignes": [
      "Félix|« J'sais pas. » Il serre les lèvres et rentre le menton dans son manteau.",
      "Nicole|« Il parle pus depuis Rosalie. »"
    ],
    "fin": true
  },
  "felix_lucie": {
    "lignes": [
      "Lucie|Lucie s'accroupit à sa hauteur, pas en face : à côté, le dos aux crochets, comme lui. « Moi, c'est Lucie. J'étais docteure à l'urgence. J'ai vu des affaires que personne me croyait. »",
      "Félix|« Vous allez rire. »",
      "Lucie|« Non. »",
      "Félix|« Promets. »",
      "Lucie|« Promis. »"
    ],
    "suite": "felix_lampion"
  },
  "felix_patrice": {
    "lignes": [
      "Patrice|Patrice s'accroupit à sa hauteur, pas en face : à côté, le dos aux crochets, comme lui. « Moi, je monte sur les toits. Le plus haut, c'est le clocher de Beauport. J'ai vu des affaires, de là-haut, que je conte à personne. »",
      "Félix|« Vous allez rire. »",
      "Patrice|« Non. »",
      "Félix|« Promets. »",
      "Patrice|« Promis. »"
    ],
    "suite": "felix_lampion"
  },
  "felix_lampion": {
    "lignes": [
      "Félix|« Rosalie avait toujours un lampion dans son sac. Un de l'église, rouge. Elle l'allumait au club, des fois. Elle disait : \"C'est pour lui.\" » Il hausse les épaules. « On riait d'elle. »",
      "Lucie|« Pis toi, t'en penses quoi ? »",
      "Félix|« Le soir où il l'a prise, son lampion était dans son casier. Elle l'avait oublié. »",
      "Félix|Il hésite. « Son cahier aussi, il est dans son casier. Elle voulait pas que les grands le voient. Le code, c'est sa fête. Zéro trois, un deux. » Puis, sans lever les yeux : « Vous allez la ramener ? »",
      "Lucie|« On va essayer fort. »",
      "Félix|« Essayer fort, c'est ce que les adultes disent quand ils vont pas. »",
      "Lucie|« Pas moi. »"
    ],
    "effets": {
      "indice": "lampion_rosalie",
      "drapeau": {
        "felix_parle": true,
        "code_casier": true,
        "promesse_felix": true
      }
    },
    "fin": true
  },
  "directrice": {
    "lignes": [
      "Fortier|« Claire Fortier, je suis la directrice. Je sais pas qui vous êtes, mais je sais ce que vous allez me demander. Je veux pas de panique. Les enfants ont assez peur comme ça. »"
    ],
    "choix": [
      {
        "texte": "« Ils se connaissaient. Par Rosalie. »",
        "si": [
          "au_moins:1:indice:petite_cote,indice:service_garde",
          "!drapeau:fortier_fait"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "fortier_fait": true
          }
        },
        "suite": "fortier_club"
      },
      {
        "texte": "« Les trois étaient au service de garde ensemble. Vous le saviez. »",
        "si": [
          "!indice:petite_cote",
          "!indice:service_garde",
          "!drapeau:fortier_fait"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "fortier_fait": true
          }
        },
        "jet": {
          "competence": "interview",
          "qui": "yvon",
          "resultats": {
            "echec": "fortier_club_echec",
            "reussite": "fortier_club"
          }
        }
      },
      {
        "texte": "« Assez peur de quoi ? »",
        "si": [
          "!drapeau:fortier_peur"
        ],
        "effets": {
          "drapeau": {
            "fortier_peur": true
          }
        },
        "suite": "fortier_assez_peur",
        "retour": true
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "fortier_assez_peur": {
    "lignes": [
      "Dominique|« Assez peur de quoi ? »",
      "Fortier|« De rien. D'une histoire. »"
    ],
    "fin": true
  },
  "fortier_club": {
    "lignes": [
      "Fortier|Elle s'assoit sur le bord d'une petite table d'enfant. « …Ils avaient un club. Un club de légendes, le midi. C'est Rosalie qui l'avait parti. »",
      "Fortier|Un temps. « Si je disais \"club de légendes\" au sergent, le lendemain matin, j'avais quatre cents enfants qui dormaient pus. »",
      "Fortier|Elle prend une clé à son trousseau. « Élodie Martel en faisait partie. C'est elle qui a fait le dessin. Elle vient plus depuis deux semaines. »"
    ],
    "effets": {
      "indice": "club",
      "drapeau": {
        "cle_casier": true
      }
    },
    "fin": true
  },
  "fortier_club_echec": {
    "lignes": [
      "Fortier|« Je vous dois rien, monsieur. »",
      "Elle appelle la commission scolaire. Vingt minutes sur des chaises de plastique faites pour des enfants de huit ans.",
      "Fortier|[i]En raccrochant.[/i] « …Ils avaient un club. Un club de légendes, le midi. Rosalie, Mathis, Sami. Élodie Martel aussi : c'est elle qui a fait le dessin. Elle vient plus depuis deux semaines. »",
      "Elle retourne à son bureau. Quand vous repassez, la clé du casier est sur le comptoir, posée sur la boîte des mitaines perdues.",
      "Fortier|[i]De sa porte, sans lever les yeux de son écran.[/i] « Je l'ai pas vue, cette clé-là. »"
    ],
    "effets": {
      "heure": 20,
      "indice": "club",
      "drapeau": {
        "cle_casier": true
      }
    },
    "fin": true
  },
  "casier": {
    "lignes": [
      "Une rangée de casiers bleus. Sur l'un d'eux, une photo de Rosalie, et un cadenas à combinaison."
    ],
    "choix": [
      {
        "texte": "Faire le code de Félix : 0-3-1-2",
        "si": [
          "drapeau:code_casier",
          "!drapeau:casier_ouvert"
        ],
        "effets": {
          "heure": 10
        },
        "suite": "casier_ouvert"
      },
      {
        "texte": "L'ouvrir avec la clé de la directrice",
        "si": [
          "drapeau:cle_casier",
          "!drapeau:code_casier",
          "!drapeau:casier_ouvert"
        ],
        "effets": {
          "heure": 10
        },
        "suite": "casier_ouvert"
      },
      {
        "texte": "Relire le cahier",
        "si": [
          "drapeau:casier_ouvert"
        ],
        "suite": "casier_relire"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "casier_ouvert": {
    "lignes": [
      "Une photo de Rosalie collée sur la porte, des cahiers, un sac de gymnastique, un lampion rouge éteint. Et un cahier à spirale : « Mes légendes — Rosalie C., 5e année ». Dominique tourne les pages, puis s'arrête.",
      "[i]QUI L'A VU À SA FENÊTRE\n1. Mathis — 28 oct.\n2. Moi — 2 nov.\n3. Sami — 9 nov.\n4. Élodie — 13 nov.\nIl vient chercher ceux qui l'ont vu. Dans l'ordre.[/i]",
      "Dominique|[i]Le doigt sur la liste.[/i] « Mathis, Rosalie, Sami. Disparus dans cet ordre-là. »",
      "Yvon|« Pis le quatrième nom, c'est notre dessinatrice. »",
      "Lucie|« Il est quelle heure ? »"
    ],
    "image": "res://art/scenario1/pieces/cahier_rosalie.png",
    "effets": {
      "drapeau": {
        "casier_ouvert": true
      },
      "indice": "ordre_fenetres"
    },
    "suite": "casier_article"
  },
  "casier_article": {
    "lignes": [
      "Glissée dans le cahier, la photocopie d'un article : [i]L'Action catholique[/i], 8 novembre 1967, « Trois pensionnaires introuvables après l'incendie de Saint-Côme », avec le tampon « Archives de la Ville de Québec — reproduction ».",
      "Dominique|« Page douze. Voilà donc à qui elle sert. Rosalie l'a lue. »",
      "Et, sur une page à part, d'une écriture appliquée : [i]« J'ai pas le droit d'écrire son nom. Quand on l'écrit, il l'entend. »[/i]",
      "Patrice|« Elle a quel âge, déjà ? »",
      "Dominique|« Dix ans. »",
      "Patrice|« À dix ans, je savais même pas écrire mon nom drette sur une ligne. »"
    ],
    "image": "res://art/scenario1/pieces/photocopie_1967.png",
    "effets": {
      "indice": "article_67"
    },
    "fin": true
  },
  "casier_relire": {
    "lignes": [
      "[i]QUI L'A VU À SA FENÊTRE\n1. Mathis — 28 oct.\n2. Moi — 2 nov.\n3. Sami — 9 nov.\n4. Élodie — 13 nov.\nIl vient chercher ceux qui l'ont vu. Dans l'ordre.[/i]"
    ],
    "image": "res://art/scenario1/pieces/cahier_rosalie.png",
    "fin": true
  },
  "ecole_sortie": {
    "lignes": [
      "La porte de l'école."
    ],
    "choix": [
      {
        "texte": "Quitter l'école",
        "si": [
          "!drapeau:cloche_entendue"
        ],
        "suite": "ecole_cloche"
      },
      {
        "texte": "Quitter l'école",
        "si": [
          "drapeau:cloche_entendue"
        ],
        "effets": {
          "aller": "dehors"
        }
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "ecole_cloche": {
    "scenes": {
      "2": "silhouette_couloir"
    },
    "lignes": [
      "Au moment où vous poussez la porte, la cloche intérieure sonne.",
      "Dominique|[i]Tout haut, sans s'en rendre compte.[/i] « …cinq, six, sept. »",
      "Au bout du corridor, une silhouette trop grande, la tête penchée sous le plafond. Les néons clignent, se rallument : plus rien. Une poignée de sable noir sur le terrazzo.",
      "Dominique|« La cloche de fin des classes sonne une fois. Une. »",
      "Lucie|[i]Deux doigts sur son propre poignet.[/i] « Cent dix au repos. C'est mon pouls. »",
      "Yvon|[i]Accroupi, il ramasse le sable dans un mouchoir.[/i] « Même sable. »",
      "Patrice|« Pis ça, c'était pas un concierge. »"
    ],
    "effets": {
      "drapeau": {
        "cloche_entendue": true
      },
      "resolution": {
        "rang": "mineur",
        "type": "Terreur"
      },
      "indice": "cloche_ecole",
      "objet": "sable_preleve",
      "aller": "dehors"
    },
    "fermer": true
  },
  "epilogue": {
    "lignes": [
      "Au QG, à l'aube.",
      "Le jour blanchit les fenêtres quand vous posez le sac sur le bureau d'Armand. Il ne demande pas comment. Il ne demande pas combien. Il ouvre le contenant qu'il avait préparé et, quand le sable noir coule entre les fibres, ses épaules s'affaissent."
    ],
    "choix": [
      {
        "texte": "Regarder le contenant",
        "si": [
          "au_moins:1:drapeau:armand_observe,indice:contenant"
        ],
        "suite": "epilogue_etiquette"
      },
      {
        "texte": "Continuer",
        "suite": "epilogue_armand"
      }
    ]
  },
  "epilogue_etiquette": {
    "lignes": [
      "Sur le couvercle, une étiquette neuve, de la main d'Armand : [i]Pièce no 1[/i].",
      "Dominique|[i]Pour vous seuls.[/i] « Un numéro un. Ça veut dire qu'il compte en avoir un deux. »"
    ],
    "suite": "epilogue_armand"
  },
  "epilogue_armand": {
    "lignes": [
      "Armand|Armand attend, la main sur le contenant."
    ],
    "choix": [
      {
        "texte": "« Vous aviez préparé ce contenant avant de nous appeler. »",
        "si": [
          "indice:contenant"
        ],
        "suite": "epi_contenant",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "« Au téléphone, vous avez demandé le sable avant la petite. »",
        "si": [
          "indice:armand_appel"
        ],
        "suite": "epi_telephone",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "« Vous regardiez le sac, pas les enfants. »",
        "si": [
          "indice:armand_sac"
        ],
        "suite": "epi_sac",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "Les enfants de 1967",
        "si": [
          "au_moins:1:drapeau:gilles_sauve,drapeau:louise_sauve,drapeau:rejean_sauve",
          "!drapeau:debat_1967"
        ],
        "suite": "epi_1967",
        "retour": true
      },
      {
        "texte": "Le sac",
        "si": [
          "!drapeau:sac_remis"
        ],
        "suite": "remise",
        "retour": true
      },
      {
        "texte": "Ce qui arrive aux autres",
        "si": [
          "!drapeau:autres_vus"
        ],
        "effets": {
          "drapeau": {
            "autres_vus": true
          }
        },
        "suite": "autres",
        "retour": true
      },
      {
        "texte": "Relire le carnet",
        "suite": "epi_carnet",
        "retour": true
      },
      {
        "texte": "Fermer le dossier",
        "suite": "fin_scenario"
      }
    ]
  },
  "epi_contenant": {
    "lignes": [
      "Armand|« Nous avons des procédures. » Plus bas : « Merci pour ce que vous avez fait pour les enfants. »"
    ],
    "fin": true
  },
  "epi_telephone": {
    "lignes": [
      "Armand|Un long temps. « J'ai demandé ce que je pouvais encore sauver depuis mon bureau. Vous, vous étiez là pour la petite. »"
    ],
    "fin": true
  },
  "epi_sac": {
    "lignes": [
      "Armand|« Je regardais ce que je ne comprenais pas. »"
    ],
    "choix": [
      {
        "texte": "Le regarder",
        "jet": {
          "competence": "investigation",
          "qui": [
            "dominique",
            "yvon"
          ],
          "resultats": {
            "echec": "epi_regard_echec",
            "reussite": "epi_regard_reussite"
          }
        }
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "epi_regard_reussite": {
    "lignes": [
      "Il dit la vérité, mais pas toute. Il ne voulait pas étudier ce sable. Il en avait besoin."
    ],
    "fin": true
  },
  "epi_regard_echec": {
    "lignes": [
      "Il a l'air soulagé. Fatigué. Rien de plus."
    ],
    "fin": true
  },
  "epi_1967": {
    "lignes": [
      "Armand|« L'organisation s'occupera d'eux. Vous ne trouverez leurs noms dans aucun rapport officiel. »",
      "Lucie|« On les emmène à l'hôpital. Le dossier peut attendre. »",
      "Yvon|« Louise Fortin a une sœur à Beauport. Elle a soixante-quinze ans. Elle a le droit de savoir. »",
      "Armand|« Et vous lui direz quoi ? Que sa sœur a huit ans ? »"
    ],
    "choix": [
      {
        "texte": "Contester",
        "si": [
          "drapeau:dufresne_allie"
        ],
        "effets": {
          "drapeau": {
            "debat_1967": "conteste"
          }
        },
        "suite": "debat_dufresne"
      },
      {
        "texte": "Contester",
        "si": [
          "!drapeau:dufresne_allie"
        ],
        "effets": {
          "drapeau": {
            "debat_1967": "conteste"
          }
        },
        "suite": "debat_sans_dufresne"
      },
      {
        "texte": "Accepter",
        "effets": {
          "drapeau": {
            "debat_1967": "accepte"
          }
        },
        "suite": "debat_accepte"
      }
    ]
  },
  "debat_dufresne": {
    "lignes": [
      "Dufresne s'en charge avec SAVE : les familles sont prévenues, en privé."
    ],
    "fin": true
  },
  "debat_sans_dufresne": {
    "lignes": [
      "Armand cède sur l'hôpital, pas sur les familles."
    ],
    "fin": true
  },
  "debat_accepte": {
    "lignes": [
      "Armand hoche la tête, une fois. Il a déjà décroché le téléphone."
    ],
    "fin": true
  },
  "remise": {
    "lignes": [
      "Le sac est sur le bureau."
    ],
    "choix": [
      {
        "texte": "Le remettre à Armand",
        "effets": {
          "drapeau": {
            "sac_remis": true
          }
        },
        "suite": "remise_simple"
      },
      {
        "texte": "Exiger qu'il soit inscrit au registre central de SAVE",
        "effets": {
          "drapeau": {
            "sac_remis": true
          }
        },
        "suite": "remise_registre"
      }
    ]
  },
  "remise_simple": {
    "lignes": [
      "Armand range le sac dans son armoire et donne un tour de clé."
    ],
    "effets": {
      "retirer_objet": "sac_sept_heures"
    },
    "fin": true
  },
  "remise_registre": {
    "lignes": [
      "Dominique|« Au registre central de SAVE. En trois exemplaires. Le sac va se sentir moins seul. »",
      "Armand|« Bien sûr. »",
      "Trop vite. Il signe. Le sac va quand même dans son armoire, mais il existe une trace."
    ],
    "effets": {
      "drapeau": {
        "sac_consigne": true
      },
      "retirer_objet": "sac_sept_heures"
    },
    "fin": true
  },
  "epi_carnet": {
    "lignes": [
      "Le carnet, ouvert sur la table. Ce que l'enquête vous a donné, et ce qui a manqué."
    ],
    "effets": {
      "bilan_carnet": true
    },
    "fin": true
  },
  "autres": {
    "lignes": [
      "Ce qui arrive aux autres."
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "au_moins:1:!drapeau:elodie_prise,drapeau:elodie_sauve"
        ],
        "suite": "autres_elodie"
      },
      {
        "texte": "Continuer",
        "si": [
          "drapeau:elodie_prise",
          "!drapeau:elodie_sauve"
        ],
        "suite": "autres_mathis"
      }
    ]
  },
  "autres_elodie": {
    "lignes": [
      "Élodie dort, la chandelle éteinte sur la table de chevet. Sophie dort dans le fauteuil, à côté, la main sur la couverture."
    ],
    "suite": "autres_mathis"
  },
  "autres_mathis": {
    "lignes": [
      "Lucie a parlé à Stéphane Gagnon. Mathis a demandé sa lampe jaune ; Stéphane en a acheté une neuve. Il ne dit plus la phrase."
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:therese_vient",
          "drapeau:louise_sauve"
        ],
        "suite": "autres_louise"
      },
      {
        "texte": "Continuer",
        "si": [
          "au_moins:1:!drapeau:therese_vient,!drapeau:louise_sauve"
        ],
        "suite": "autres_dufresne"
      }
    ]
  },
  "autres_louise": {
    "lignes": [
      "En haut de l'escalier du pensionnat, une vieille femme et une petite fille de huit ans se regardent.",
      "Louise|« Thérèse ? T'es ben vieille. »"
    ],
    "suite": "autres_dufresne"
  },
  "autres_dufresne": {
    "lignes": [
      "Pour Dufresne, la version officielle tient : un ravisseur, une partie inconnue du bâtiment."
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:dufresne_allie"
        ],
        "suite": "autres_patron"
      },
      {
        "texte": "Continuer",
        "si": [
          "drapeau:dufresne_allie"
        ],
        "suite": "autres_fin"
      }
    ]
  },
  "autres_patron": {
    "lignes": [
      "Le patron de Dufresne veut des noms. Yvon ment, et il n'aime pas ça."
    ],
    "suite": "autres_fin"
  },
  "autres_fin": {
    "lignes": [
      "Plus tard, seul, Armand retire une poignée de sable du contenant et trace un cercle sur le plancher de son bureau. Son téléphone sonne sans afficher de numéro. Il ne répond pas."
    ],
    "fin": true
  },
  "fin_scenario": {
    "lignes": [
      "[b]Fin du scénario 1 — Le Sac de sept heures.[/b]"
    ],
    "effets": {
      "aller": "bilan"
    },
    "fermer": true
  },
  "gagnon_entree": {
    "lignes": [
      "Stéphane|Il ouvre avant que vous frappiez. « Entrez, entrez. Gardez vos bottes. La neige, je ramasserai ça plus tard. »",
      "Stéphane|Il monte devant vous et s'arrête dans le corridor, sur le seuil, sans entrer. « J'ai rien touché. Ma femme voulait refaire le lit. Je lui ai dit de le laisser comme Mathis l'avait laissé. »",
      "La chambre attend son occupant. Un chandail sur le dossier de la chaise, un livre ouvert à l'envers. Au mur, une horloge en plastique indique 19 h. Sur la table de chevet, une vieille lampe à abat-jour jaune, l'ampoule éclatée. Sous le lit, quelque chose brille dans la lumière du corridor.",
      "Lucie|« Le lit a pas été défait. Il s'est pas couché. »"
    ],
    "effets": {
      "heure": 5,
      "visite": "gagnon"
    },
    "fin": true
  },
  "gagnon_horloge": {
    "lignes": [
      "Patrice|[i]Devant l'horloge.[/i] « Elle marche. Les aiguilles avancent pas. Écoutez. »",
      "[i]Clac.[/i] La grande aiguille saute et retombe sur le douze.",
      "Stéphane|[i]Du corridor.[/i] « Depuis ce soir-là, elle fait ça. J'ai changé la pile deux fois. Je pensais que c'était la pile. »"
    ],
    "fin": true
  },
  "gagnon_lampe": {
    "lignes": [
      "La vieille lampe jaune. Des éclats de verre fin sur le bois de la table de chevet.",
      "Patrice|[i]Penché sur les éclats de l'ampoule.[/i] « Elle a pété de l'intérieur. Ça, c'est pas un coup. »",
      "Stéphane|[i]Du corridor.[/i] « Elle était allumée. Il voulait qu'elle reste allumée. »"
    ],
    "effets": {
      "indice": "ampoule_mathis"
    },
    "fin": true
  },
  "gagnon_lit": {
    "lignes": [
      "Sous le lit, un petit tas de sable noir. Vous en prélevez une pincée."
    ],
    "effets": {
      "objet": "sable_preleve"
    },
    "choix": [
      {
        "texte": "L'examiner (Dominique)",
        "si": [
          "!drapeau:gagnon_sable_examine",
          "envoye_debout:dominique"
        ],
        "effets": {
          "heure": 5,
          "drapeau": {
            "gagnon_sable_examine": true
          }
        },
        "jet": {
          "competence": "investigation",
          "specialisation": "Analyse des indices",
          "qui": "dominique",
          "resultats": {
            "echec": "gagnon_sable_echec",
            "reussite": "gagnon_sable_reussite"
          }
        }
      },
      {
        "texte": "L'examiner (Lucie)",
        "si": [
          "!drapeau:gagnon_sable_examine",
          "envoye_debout:lucie"
        ],
        "effets": {
          "heure": 5,
          "drapeau": {
            "gagnon_sable_examine": true
          }
        },
        "jet": {
          "competence": "investigation",
          "specialisation": "Médecine",
          "qui": "lucie",
          "resultats": {
            "echec": "gagnon_sable_echec",
            "reussite": "gagnon_sable_reussite"
          }
        }
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "gagnon_sable_echec": {
    "lignes": [
      "Dominique|« C'est pas du sable de plage. Pas de l'abrasif d'hiver non plus. Ça vient pas d'ici. »",
      "Dominique|[i]Elle le fait rouler longtemps.[/i] « Des éclats d'os, brûlés. Vieux. Ce sable-là sort d'un feu. Un vieux. »",
      "Stéphane|« Y en avait pas, avant. Je passe la balayeuse le samedi. »"
    ],
    "effets": {
      "heure": 5,
      "drapeau": {
        "sable_os_echec": true
      },
      "indice": "sable_os"
    },
    "fin": true
  },
  "gagnon_sable_reussite": {
    "lignes": [
      "Lucie|[i]Elle roule un fragment entre ses doigts gantés.[/i] « De l'os. Humain. Brûlé, puis vieilli. »",
      "Dominique|« De la cendre, de la terre, de l'os. Ce sable-là sort d'un feu. Un vieux. »",
      "Lucie|[i]Plus bas, pour vous seuls.[/i] « Pas son os à lui. C'est trop vieux. »"
    ],
    "effets": {
      "indice": "sable_os"
    },
    "fin": true
  },
  "gagnon": {
    "lignes": [
      "Stéphane|Stéphane reste sur le seuil, sans entrer. Il fixe la porte."
    ],
    "choix": [
      {
        "texte": "« Parlez-moi de Mathis. »",
        "si": [
          "!drapeau:gagnon_aborde"
        ],
        "effets": {
          "heure": 15,
          "drapeau": {
            "gagnon_aborde": true
          }
        },
        "jet": {
          "competence": "interview",
          "qui": "lucie",
          "bonus": 10,
          "resultats": {
            "echec": "gagnon_mathis_echec",
            "reussite": "gagnon_mathis_reussite"
          }
        }
      },
      {
        "texte": "« À quelle heure, exactement ? »",
        "etiquette": "Yvon",
        "si": [
          "!drapeau:gagnon_aborde"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "gagnon_aborde": true
          }
        },
        "suite": "gagnon_heure"
      },
      {
        "texte": "« Qu'est-ce que vous lui avez dit, ce soir-là ? »",
        "etiquette": "Yvon",
        "si": [
          "!drapeau:gagnon_aborde"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "gagnon_aborde": true
          }
        },
        "suite": "gagnon_menace"
      },
      {
        "texte": "Le laisser tranquille"
      }
    ]
  },
  "gagnon_mathis_reussite": {
    "lignes": [
      "Stéphane|Il sourit malgré lui. « Mathis… Il collectionne les roches. Il dit que c'est des météorites. C'est du gravier de l'entrée. »",
      "Stéphane|« Le soir, il voulait pas se coucher. Comme tous les enfants. Moi, j'étais brûlé. Je lui ai dit : \"T'es pas couché à sept heures, le Bonhomme va venir te chercher.\" Mon père me le disait. »",
      "Stéphane|Il fixe la porte. « Il en parlait tout le temps avec la petite Côté, au service de garde de Saint-Laurent. »",
      "Yvon|[i]Bas, pour vous.[/i] « Rosalie Côté. La deuxième. »"
    ],
    "effets": {
      "indice": [
        "menace_gagnon",
        "petite_cote"
      ]
    },
    "fin": true
  },
  "gagnon_mathis_echec": {
    "lignes": [
      "Stéphane|Il sourit malgré lui. « Mathis… Il collectionne les roches. Il dit que c'est des météorites. C'est du gravier de l'entrée. »",
      "Stéphane|« Il avait peur du noir. Comme tous les enfants. C'est tout. » Un temps. « Il en parlait avec la petite Côté, au service de garde de Saint-Laurent. Des histoires. »",
      "Il descend l'escalier sans se retourner. En bas, le robinet de la cuisine coule longtemps."
    ],
    "effets": {
      "heure": 10,
      "indice": "petite_cote"
    },
    "fin": true
  },
  "gagnon_heure": {
    "lignes": [
      "Stéphane|« Sept heures. » Pas une hésitation. « J'ai regardé l'horloge en criant après lui. »",
      "Yvon|« Vous avez crié quoi ? »",
      "Stéphane|« … Qu'il se couche. »",
      "Yvon|« La police, elle a pris quoi ? »",
      "Stéphane|« Sa photo. Sa brosse à dents, pour l'ADN, qu'ils ont dit. » Amer : « Ils m'ont demandé s'il fuguait. À huit ans. En pyjama. »",
      "Stéphane|Un temps. « Les autres parents, je les connais pas. Rosalie Côté, oui. Ils étaient au service de garde ensemble, à Saint-Laurent. »"
    ],
    "effets": {
      "indice": "petite_cote"
    },
    "fin": true
  },
  "gagnon_menace": {
    "lignes": [
      "Stéphane|« Quoi ? »",
      "Yvon|« Avant qu'il parte. Vous lui avez dit quelque chose. »",
      "Stéphane|« Vous pensez que c'est d'ma faute ? »",
      "Yvon|« On pense rien. On demande. »",
      "Stéphane|Un long silence. Puis, si bas qu'il faut se pencher : « \"T'es pas couché à sept heures, le Bonhomme va venir te chercher.\" »",
      "Stéphane|Sa voix casse sur [i]chercher[/i]. « Sortez. S'il vous plaît. Sortez de sa chambre. »"
    ],
    "effets": {
      "indice": "menace_gagnon",
      "drapeau": {
        "gagnon_perron": true
      }
    },
    "suite": "gagnon_perron"
  },
  "gagnon_perron": {
    "lignes": [
      "Vous redescendez. Sur le perron, Stéphane vous rattrape, en bas de laine dans la neige mouillée.",
      "Stéphane|« Rosalie Côté. Ils en parlaient ensemble, au service de garde de Saint-Laurent. Allez la… » Il s'arrête. « Elle aussi. Hein. Elle aussi. »"
    ],
    "effets": {
      "indice": "petite_cote",
      "aller": "dehors"
    },
    "fermer": true
  },
  "gagnon_sortie": {
    "lignes": [
      "L'escalier, la porte d'entrée."
    ],
    "choix": [
      {
        "texte": "Quitter la maison des Gagnon",
        "suite": "gagnon_seuil"
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "gagnon_seuil": {
    "lignes": [
      "Stéphane|[i]Sur le seuil.[/i] « Vous allez le trouver ? »",
      "Lucie|« On va tout faire. »",
      "Stéphane|« C'est ce que la police a dit. »"
    ],
    "effets": {
      "aller": "dehors"
    },
    "fermer": true
  },
  "police_entree": {
    "lignes": [
      "Poste de quartier. Un bureau encombré, trois dossiers ouverts, un papillon jaune collé sur l'écran.",
      "Dufresne|Le sergent Marc-André Dufresne ne se lève pas. « Verville m'a appelé. Vingt minutes. Devant les parents, on s'en tient aux faits. » Il cherche le mot. « Les faits qu'on peut écrire dans un rapport. »",
      "Dufresne|Il désigne les deux chaises. À Patrice : « Pas vous. Y a pas assez de chaises. »",
      "Patrice|« J'suis bien debout. »",
      "Dufresne|« Tant mieux. Ça va aller plus vite. »"
    ],
    "effets": {
      "heure": 5,
      "visite": "police"
    },
    "fin": true
  },
  "dufresne": {
    "lignes": [
      "Dufresne|« Vous avez vingt minutes. »"
    ],
    "choix": [
      {
        "texte": "« Les familles, comment elles tiennent ? »",
        "etiquette": "Lucie",
        "si": [
          "!drapeau:police_familles"
        ],
        "effets": {
          "heure": 5,
          "drapeau": {
            "police_familles": true
          }
        },
        "suite": "police_familles",
        "retour": true
      },
      {
        "texte": "Parler de flic à flic",
        "si": [
          "!drapeau:police_flic"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "police_flic": true
          }
        },
        "jet": {
          "competence": "interview",
          "qui": "yvon",
          "resultats": {
            "echec": "police_flic_echec",
            "reussite": "police_flic_reussite"
          }
        },
        "retour": true
      },
      {
        "texte": "Partir",
        "suite": "police_partir"
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "police_familles": {
    "lignes": [
      "Dufresne|Il la regarde comme si elle avait parlé une autre langue. « Personne me demande ça. »",
      "Dufresne|Il se frotte les yeux. « La mère Benali dort pus. Le père Gagnon parle tout seul. La mère Côté m'appelle tous les soirs. À sept heures. Pile. »",
      "Dufresne|Un temps. « Les trois allaient au service de garde de Saint-Laurent. La directrice m'a juré qu'ils se connaissaient pas. Je l'ai crue. J'avais pas le temps de pas la croire. »",
      "Lucie|« Pis vous, vous dormez ? »",
      "Dufresne|« Ça paraît pas ? »"
    ],
    "effets": {
      "indice": "service_garde"
    },
    "fin": true
  },
  "police_flic_reussite": {
    "lignes": [
      "Yvon|« J'ai fait trente ans à la SQ. Des dossiers d'enfants, j'en ai fermé trois. J'en ai encore deux d'ouverts, dans ma tête. Toi, t'en as trois d'ouverts sur ton bureau. »",
      "Dufresne|« Pis ? »",
      "Yvon|« Pis tu dors pas. »",
      "Dufresne|Dufresne regarde la porte, puis se penche. « Sept heures. Les trois. Pas moins cinq, pas et quart. »",
      "Dufresne|Plus bas : « Un vieux m'a parlé de Saint-Côme, en 67. Il m'a dit d'aller voir la fille de la concierge, une Lavoie, sur la 4e Avenue. J'y suis jamais allé. »",
      "Yvon|« Pourquoi ? »",
      "Dufresne|« Parce que mon boss veut des fugues. Pis qu'un pensionnat de 67, ça donne pas de suspect en 2026. Si vous trouvez de quoi, vous m'appelez, moi. Pas mon boss. »"
    ],
    "effets": {
      "indice": [
        "sept_pile",
        "papillon"
      ],
      "drapeau": {
        "adresse_therese": true,
        "dufresne_allie": true
      }
    },
    "fin": true
  },
  "police_flic_echec": {
    "lignes": [
      "Yvon|« J'ai fait trente ans à la SQ. Des dossiers d'enfants, j'en ai fermé trois. Toi, t'en as trois d'ouverts sur ton bureau. »",
      "Dufresne|« Trois enfants, trois soirs, sept heures pile. Pas moins cinq, pas et quart. Je cherche un homme. Je cherche rien d'autre. » Il se lève. « Merci d'être passés. »",
      "En se levant, Yvon lit le papillon jaune sur l'écran : [i]St-Côme 67 — fille Lavoie ?[/i] Dufresne l'a vu lire.",
      "Dufresne|« Ça, c'est pas pour vous. »",
      "Yvon|« Trop tard. »"
    ],
    "effets": {
      "heure": 5,
      "indice": [
        "sept_pile",
        "papillon"
      ],
      "drapeau": {
        "papillon_lu": true
      }
    },
    "fin": true
  },
  "police_papillon": {
    "lignes": [
      "Un papillon jaune, collé sur l'écran du sergent. De là, impossible de le lire."
    ],
    "choix": [
      {
        "texte": "Se pencher pour le lire",
        "si": [
          "!indice:papillon"
        ],
        "suite": "police_papillon_tasse"
      },
      {
        "texte": "Le relire",
        "si": [
          "indice:papillon"
        ],
        "suite": "police_papillon_lu"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "police_papillon_tasse": {
    "lignes": [
      "Dufresne|Sans un mot, Dufresne pose sa tasse de café dessus. Il vous regarde. « Autre chose ? »"
    ],
    "fin": true
  },
  "police_papillon_lu": {
    "lignes": [
      "[i]St-Côme 67 — fille Lavoie ?[/i]"
    ],
    "fin": true
  },
  "police_partir": {
    "lignes": [
      "Dufresne|« Mes vingt minutes sont finies. » Il vous raccompagne jusqu'au comptoir. « Devant les parents… »",
      "Yvon|« On parle pas d'affaires de même. Je sais. »"
    ],
    "effets": {
      "aller": "dehors"
    },
    "fermer": true
  },
  "police_sortie": {
    "lignes": [
      "Le comptoir, la porte du poste."
    ],
    "choix": [
      {
        "texte": "Partir",
        "suite": "police_partir"
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "martel_entree": {
    "lignes": [
      "Sophie|Sophie ouvre la porte à moitié. « Monsieur Verville vous envoie? » Elle ouvre en grand. « Elle est dans la cuisine. Son assiette est encore pleine. »",
      "Élodie est assise à la table de la cuisine, emmitouflée dans une couverture malgré la chaleur. Devant elle, six crayons noirs usés jusqu'au bois. Elle ne regarde pas les photos des disparus. Elle regarde l'horloge du four."
    ],
    "effets": {
      "heure": 5,
      "visite": "martel"
    },
    "fin": true
  },
  "sophie": {
    "lignes": [
      "Sophie|Sophie reste près du comptoir, les bras serrés contre elle."
    ],
    "choix": [
      {
        "texte": "« Racontez-nous hier soir. Prenez votre temps. »",
        "si": [
          "!drapeau:sophie_abordee"
        ],
        "effets": {
          "heure": 5,
          "drapeau": {
            "sophie_abordee": true
          }
        },
        "suite": "sophie_hier"
      },
      {
        "texte": "« Madame, à quelle heure exactement, et qui était dans la maison ? »",
        "etiquette": "Yvon",
        "si": [
          "!drapeau:sophie_abordee"
        ],
        "effets": {
          "heure": 5,
          "drapeau": {
            "sophie_abordee": true,
            "sophie_fermee": true
          }
        },
        "suite": "sophie_enquete"
      },
      {
        "texte": "« On reste ici ce soir. »",
        "si": [
          "heure<1130",
          "!drapeau:soiree_martel"
        ],
        "suite": "soiree_entree"
      },
      {
        "texte": "« Les préparations. »",
        "si": [
          "drapeau:soiree_martel",
          "!drapeau:escarmouche_faite"
        ],
        "suite": "soiree_preparations"
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "sophie_hier": {
    "lignes": [
      "Sophie|« Ça fait deux semaines que je la chicane parce qu'elle veut pas se coucher. Elle disait qu'il y avait un monsieur dans la fenêtre. Je pensais qu'elle voulait gagner cinq minutes. Je lui ai dit d'arrêter. Tous les soirs. »",
      "Sophie|Elle se mord la lèvre. « Hier, elle a lancé sa chandelle de fête sur le mur. Il en restait une, du gâteau. Elle l'avait allumée en cachette. Pis là… il était pus là. Montez voir. »",
      "Lucie|« Vous avez bien fait d'appeler. »",
      "Sophie|« C'est pas moi qui ai appelé. C'est la travailleuse sociale de l'école. » Un temps. « Vous allez pas me l'enlever ? »",
      "Lucie|« Non. »"
    ],
    "effets": {
      "indice": "chandelle"
    },
    "fin": true
  },
  "sophie_enquete": {
    "lignes": [
      "Sophie|« Moi. Elle. Personne d'autre. » Elle se redresse. « Elle fait des cauchemars. C'est tout. Elle va bien. » Elle regarde le calepin d'Yvon. « Vous allez écrire ça où ? »",
      "Yvon|[i]Pour vous seuls, en rangeant le calepin.[/i] « Elle a peur qu'on lui enlève la petite. »",
      "Lucie|« Ben oui. »"
    ],
    "fin": true
  },
  "elodie": {
    "lignes": [
      "Élodie|Élodie regarde l'horloge du four."
    ],
    "choix": [
      {
        "texte": "S'asseoir près d'elle",
        "etiquette": "Lucie",
        "si": [
          "!drapeau:elodie_parlee"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "elodie_parlee": true
          }
        },
        "jet": {
          "competence": "interview",
          "qui": "lucie",
          "resultats": {
            "echec": "elodie_echec",
            "reussite": "elodie_n1",
            "haute": "elodie_n2",
            "colossale": "elodie_n3"
          }
        }
      },
      {
        "texte": "Dessiner avec elle",
        "etiquette": "Dominique",
        "si": [
          "!drapeau:elodie_parlee",
          "!envoye_debout:lucie"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "elodie_parlee": true
          }
        },
        "jet": {
          "competence": "communication",
          "qui": "dominique",
          "resultats": {
            "echec": "elodie_echec",
            "reussite": "elodie_n1",
            "haute": "elodie_n2",
            "colossale": "elodie_n3"
          }
        }
      },
      {
        "texte": "Lui poser une question",
        "si": [
          "drapeau:elodie_confiance",
          "!drapeau:elodie_fini"
        ],
        "suite": "elodie_questions"
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "elodie_echec": {
    "lignes": [
      "Lucie|Lucie s'assoit à côté d'elle, pas en face. Elle regarde le four, elle aussi. « Moi aussi, je la regarde, l'heure. Quand j'attends quelque chose. » Un silence. « T'attends quelque chose, toi ? »",
      "Élodie|« Oui. »",
      "Élodie|Elle tire le dessin vers vous. Elle pose le doigt sur les enfants, un par un, jusqu'à six. Puis sur sa propre poitrine. Puis sur l'horloge dessinée sur la porte noire, les deux aiguilles en haut. « La porte, elle vient juste quand ça sonne. »",
      "Élodie|Elle reprend son crayon et noircit la porte encore."
    ],
    "image": "res://art/scenario1/pieces/dessin_elodie.png",
    "effets": {
      "indice": "dessin_original"
    },
    "suite": "elodie_promesse"
  },
  "elodie_confiance_commun": {
    "lignes": [
      "Lucie|Lucie s'assoit à côté d'elle, pas en face. Elle regarde le four, elle aussi. « Moi aussi, je la regarde, l'heure. Quand j'attends quelque chose. » Un silence. « T'attends quelque chose, toi ? »",
      "Élodie|« Oui. »",
      "Élodie|Elle tire le dessin vers vous. Elle pose le doigt sur les enfants, un par un, jusqu'à six. Puis sur sa propre poitrine. Puis sur l'horloge dessinée sur la porte noire, les deux aiguilles en haut. « La porte, elle vient juste quand ça sonne. »",
      "Élodie|Elle regarde le four. « Il va revenir ? » Un temps. « À soir. Il en a six. Il lui en manque une. »",
      "Dominique|« Les six, sur ton dessin… c'est qui ? »",
      "Élodie|« Les trois de l'école. Pis trois autres. Ils ont des vieux habits. Gris. »"
    ],
    "image": "res://art/scenario1/pieces/dessin_elodie.png",
    "effets": {
      "indice": [
        "dessin_original",
        "habits_gris"
      ],
      "drapeau": {
        "elodie_confiance": true
      }
    },
    "suite": "elodie_questions"
  },
  "elodie_n1": {
    "lignes": [
      "Elle vous laisse approcher."
    ],
    "effets": {
      "drapeau": {
        "elodie_n": 1
      }
    },
    "suite": "elodie_confiance_commun"
  },
  "elodie_n2": {
    "lignes": [
      "Elle vous laisse approcher, et ses épaules se relâchent un peu."
    ],
    "effets": {
      "drapeau": {
        "elodie_n": 2
      }
    },
    "suite": "elodie_confiance_commun"
  },
  "elodie_n3": {
    "lignes": [
      "Elle pose sa main sur celle de Lucie, comme si elle l'attendait."
    ],
    "effets": {
      "drapeau": {
        "elodie_n": 3
      }
    },
    "suite": "elodie_confiance_commun"
  },
  "elodie_questions": {
    "lignes": [
      "Élodie|Élodie regarde le four. Elle répondra à une question, peut-être deux."
    ],
    "choix": [
      {
        "texte": "« Qu'est-ce qui s'est passé, hier ? »",
        "si": [
          "!drapeau:eq_hier",
          "drapeau:elodie_n>=1",
          "!au_moins:1:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_hier"
      },
      {
        "texte": "« Qu'est-ce qui s'est passé, hier ? »",
        "si": [
          "!drapeau:eq_hier",
          "drapeau:elodie_n>=2",
          "au_moins:1:drapeau:eq_toi,drapeau:eq_porte",
          "!au_moins:2:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_hier"
      },
      {
        "texte": "« Qu'est-ce qui s'est passé, hier ? »",
        "si": [
          "!drapeau:eq_hier",
          "drapeau:elodie_n>=3",
          "au_moins:2:drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_hier"
      },
      {
        "texte": "« Pourquoi toi, tu penses ? »",
        "si": [
          "!drapeau:eq_toi",
          "drapeau:elodie_n>=1",
          "!au_moins:1:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_toi"
      },
      {
        "texte": "« Pourquoi toi, tu penses ? »",
        "si": [
          "!drapeau:eq_toi",
          "drapeau:elodie_n>=2",
          "au_moins:1:drapeau:eq_hier,drapeau:eq_porte",
          "!au_moins:2:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_toi"
      },
      {
        "texte": "« Pourquoi toi, tu penses ? »",
        "si": [
          "!drapeau:eq_toi",
          "drapeau:elodie_n>=3",
          "au_moins:2:drapeau:eq_hier,drapeau:eq_porte"
        ],
        "suite": "elodie_q_toi"
      },
      {
        "texte": "« Qu'est-ce qu'il y a derrière la porte ? »",
        "si": [
          "!drapeau:eq_porte",
          "drapeau:elodie_n>=1",
          "!au_moins:1:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_porte"
      },
      {
        "texte": "« Qu'est-ce qu'il y a derrière la porte ? »",
        "si": [
          "!drapeau:eq_porte",
          "drapeau:elodie_n>=2",
          "au_moins:1:drapeau:eq_hier,drapeau:eq_toi",
          "!au_moins:2:drapeau:eq_hier,drapeau:eq_toi,drapeau:eq_porte"
        ],
        "suite": "elodie_q_porte"
      },
      {
        "texte": "« Qu'est-ce qu'il y a derrière la porte ? »",
        "si": [
          "!drapeau:eq_porte",
          "drapeau:elodie_n>=3",
          "au_moins:2:drapeau:eq_hier,drapeau:eq_toi"
        ],
        "suite": "elodie_q_porte"
      },
      {
        "texte": "Se lever",
        "effets": {
          "drapeau": {
            "elodie_fini": true
          }
        },
        "suite": "elodie_promesse"
      }
    ]
  },
  "elodie_q_hier": {
    "lignes": [
      "Élodie|« Je l'ai lancée, ma chandelle. Il a reculé. Pis son manteau a continué de brûler. Le reste de lui était redevenu noir, mais le manteau brûlait encore. Comme une feuille dans le foyer. »",
      "Lucie|« Longtemps ? »",
      "Élodie|« Jusqu'à ce qu'il parte. »"
    ],
    "effets": {
      "drapeau": {
        "eq_hier": true
      },
      "indice": "manteau_brule"
    },
    "suite": "elodie_questions"
  },
  "elodie_q_toi": {
    "lignes": [
      "Élodie|Elle chuchote. « Quand j'ai peur, il est plus proche. Quand j'ai pas peur, il avance pas. Mais j'ai tout le temps peur. »",
      "Lucie|« T'as déjà pas eu peur ? »",
      "Élodie|« Une fois. Quand grand-maman chantait. » Elle hausse les épaules. « Grand-maman est morte. »"
    ],
    "effets": {
      "drapeau": {
        "eq_toi": true
      },
      "indice": "peur_proche"
    },
    "suite": "elodie_questions"
  },
  "elodie_q_porte": {
    "lignes": [
      "Élodie|« Les six. Pis un mot. » Elle l'écrit, lettre par lettre. « C-Ô-M-E. »",
      "Dominique|« Côme. Comme Saint-Côme ? »",
      "Élodie|« Je sais pas c'est qui. »"
    ],
    "effets": {
      "drapeau": {
        "eq_porte": true
      },
      "indice": "come"
    },
    "suite": "elodie_questions"
  },
  "elodie_promesse": {
    "lignes": [
      "Élodie|Quand vous vous levez : « Vous allez rester ? »"
    ],
    "choix": [
      {
        "texte": "« Oui. On revient avant sept heures. »",
        "etiquette": "Lucie",
        "effets": {
          "drapeau": {
            "promesse_elodie": true
          }
        },
        "suite": "elodie_promesse_oui"
      },
      {
        "texte": "« On va faire tout ce qu'on peut. »",
        "suite": "elodie_promesse_non"
      }
    ]
  },
  "elodie_promesse_oui": {
    "lignes": [
      "Élodie|« Avant sept heures. » Elle le répète pour elle. « Avant sept heures. »"
    ],
    "fin": true
  },
  "elodie_promesse_non": {
    "lignes": [
      "Élodie|Elle ne répond pas. Elle regarde le four."
    ],
    "fin": true
  },
  "martel_dessin": {
    "lignes": [
      "Sur la table de la cuisine, le dessin d'Élodie, l'original. Six enfants derrière une porte noire. Sur la porte, une horloge, les deux aiguilles en haut. Le noir a troué le papier."
    ],
    "image": "res://art/scenario1/pieces/dessin_elodie.png",
    "effets": {
      "indice": "dessin_original"
    },
    "fin": true
  },
  "martel_sortie": {
    "lignes": [
      "La porte d'entrée."
    ],
    "choix": [
      {
        "texte": "Rester jusqu'à ce soir",
        "si": [
          "heure<1130",
          "!drapeau:soiree_martel"
        ],
        "suite": "soiree_entree"
      },
      {
        "texte": "Partir, revenir avant sept heures",
        "si": [
          "!drapeau:escarmouche_faite",
          "!drapeau:soiree_martel"
        ],
        "suite": "martel_partir"
      },
      {
        "texte": "Reprendre les préparations",
        "si": [
          "drapeau:soiree_martel",
          "!drapeau:escarmouche_faite"
        ],
        "suite": "soiree_preparations"
      },
      {
        "texte": "Partir",
        "si": [
          "drapeau:escarmouche_faite"
        ],
        "effets": {
          "aller": "dehors"
        }
      },
      {
        "texte": "Rester encore"
      }
    ]
  },
  "martel_partir": {
    "lignes": [
      "Élodie vous regarde partir par la fenêtre du salon."
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:promesse_elodie"
        ],
        "suite": "martel_sept_doigts"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:promesse_elodie"
        ],
        "effets": {
          "aller": "dehors"
        }
      }
    ]
  },
  "martel_sept_doigts": {
    "lignes": [
      "Élodie|Elle lève sept doigts."
    ],
    "effets": {
      "aller": "dehors"
    },
    "fermer": true
  },
  "chambre_entree": {
    "lignes": [
      "La chambre d'Élodie. Du sable sous le lit. Et au plafond, accroché comme une neige à l'envers.",
      "Lucie|[i]La tête renversée.[/i] « Ça tient pas. Ça devrait pas tenir. »"
    ],
    "image": "res://art/scenario1/pieces/plafond_elodie.png",
    "effets": {
      "heure": 5,
      "objet": "sable_preleve",
      "resolution": {
        "rang": "mineur",
        "type": "Terreur"
      }
    },
    "fin": true
  },
  "chambre_suie": {
    "lignes": [
      "Sur le mur, la marque de suie de la chandelle. Autour, un cercle d'un pied où il n'y a pas un grain, ni au plancher ni au plafond.",
      "Dominique|[i]Elle mesure de deux doigts écartés.[/i] « Trente centimètres. Un cercle parfait. »",
      "Patrice|« Le sable a fait le tour. Comme l'eau autour d'une roche. »"
    ],
    "effets": {
      "indice": "cercle_suie"
    },
    "fin": true
  },
  "chambre_plafonnier": {
    "lignes": [
      "Au plafond, la douille du plafonnier est vide. Sur le tapis, des éclats de verre fin que personne n'a ramassés.",
      "Patrice|[i]Il fait rouler un éclat sous sa botte.[/i] « Une ampoule éteinte, ça pète pas. Elle était allumée quand c'est arrivé. »",
      "Dominique|« Hier soir. La lumière était allumée, pis il est venu pareil. »"
    ],
    "effets": {
      "indice": "plafonnier"
    },
    "fin": true
  },
  "chambre_fenetre": {
    "lignes": [
      "Patrice ouvre la fenêtre, se penche, passe la main sur le cadre extérieur : quatre griffures, profondes, en descendant vers le toit du porche.",
      "Patrice|« Ça vient du porche. Y a pas d'échelle qui laisse ça. »"
    ],
    "image": "res://art/scenario1/pieces/griffures_fenetre.png",
    "effets": {
      "indice": "griffures"
    },
    "fin": true
  },
  "soiree_entree": {
    "lignes": [
      "Sophie a allumé toutes les lumières de la maison. Élodie vous regarde, puis regarde le four.",
      "Sophie|« J'ai allumé partout. Même le sous-sol. » Elle rit, un peu trop haut. « Hydro va être contente. »",
      "Élodie|« Ça sert à rien. »"
    ],
    "effets": {
      "drapeau": {
        "soiree_martel": true,
        "plafond_heure": 1139
      }
    },
    "suite": "soiree_preparations"
  },
  "soiree_preparations": {
    "lignes": [
      "Chaque préparation prend dix minutes. Que faites-vous avant sept heures ?"
    ],
    "choix": [
      {
        "texte": "Une vraie flamme près d'Élodie",
        "si": [
          "heure<1130",
          "!drapeau:prep_flamme_essai",
          "au_moins:1:indice:flamme,drapeau:elodie_corrige",
          "!drapeau:sophie_fermee"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_flamme_essai": true
          }
        },
        "suite": "prep_flamme",
        "retour": true
      },
      {
        "texte": "Une vraie flamme près d'Élodie",
        "si": [
          "heure<1130",
          "!drapeau:prep_flamme_essai",
          "au_moins:1:indice:flamme,drapeau:elodie_corrige",
          "drapeau:sophie_fermee",
          "envoye_debout:lucie"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_flamme_essai": true
          }
        },
        "jet": {
          "competence": "interview",
          "qui": "lucie",
          "resultats": {
            "echec": "prep_flamme_larmes",
            "reussite": "prep_flamme_convaincue"
          }
        },
        "retour": true
      },
      {
        "texte": "La lampe de chevet près d'elle",
        "si": [
          "heure<1130",
          "!drapeau:prep_lampe",
          "!indice:flamme"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_lampe": true
          }
        },
        "suite": "prep_lampe",
        "retour": true
      },
      {
        "texte": "Une ligne de sable devant la fenêtre",
        "si": [
          "heure<1130",
          "!drapeau:prep_ligne",
          "objet:sable_preleve"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_ligne": true
          }
        },
        "suite": "prep_ligne",
        "retour": true
      },
      {
        "texte": "Les projecteurs dans la cour",
        "si": [
          "heure<1130",
          "!drapeau:prep_eclairage",
          "objet:lampe_puissante"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_eclairage": true
          }
        },
        "suite": "prep_eclairage",
        "retour": true
      },
      {
        "texte": "Un Envoyé dans la chambre, entre elle et la fenêtre",
        "si": [
          "heure<1130",
          "!drapeau:prep_garde"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_garde": true
          }
        },
        "suite": "prep_garde",
        "retour": true
      },
      {
        "texte": "Patrice sur le toit du porche",
        "si": [
          "heure<1130",
          "!drapeau:prep_toit",
          "indice:griffures",
          "envoye_debout:patrice"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_toit": true
          }
        },
        "suite": "prep_toit",
        "retour": true
      },
      {
        "texte": "Parler d'autre chose avec Élodie",
        "si": [
          "heure<1130",
          "!drapeau:prep_calme",
          "indice:nature"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "prep_calme": true
          }
        },
        "suite": "prep_calme",
        "retour": true
      },
      {
        "texte": "Regarder la chambre d'Élodie",
        "si": [
          "au_moins:1:!indice:cercle_suie,!indice:plafonnier"
        ],
        "suite": "soiree_chambre",
        "retour": true
      },
      {
        "texte": "Ouvrir le carnet d'abord",
        "etiquette": "C",
        "suite": "soiree_carnet",
        "retour": true
      },
      {
        "texte": "Attendre 19 h",
        "suite": "soiree_attente"
      }
    ]
  },
  "soiree_carnet": {
    "lignes": [
      "Le carnet est dans votre poche (C). Parlez à Sophie pour reprendre les préparations."
    ],
    "fin": true
  },
  "prep_flamme": {
    "lignes": [
      "Sophie sort les lampions du buffet.",
      "Sophie|« Ceux de la messe de ma mère. »",
      "Élodie|[i]Les mains en coupe autour de la flamme.[/i] « Une vraie. Pas une lumière. »",
      "Lucie|« Tu la gardes à côté de toi. Tu la lâches pas. »",
      "Élodie|« Je la lâcherai pas. »"
    ],
    "effets": {
      "drapeau": {
        "prep_flamme": true
      },
      "objet": "chandelle"
    },
    "fin": true
  },
  "prep_flamme_convaincue": {
    "lignes": [
      "Sophie|« Pas de flamme dans sa chambre ! Elle va mettre le feu à' maison ! »",
      "Lucie|« Madame Martel. Hier, elle l'a lancée, sa chandelle. Pis il est parti. »"
    ],
    "suite": "prep_flamme"
  },
  "prep_flamme_larmes": {
    "lignes": [
      "Sophie|« Pas de flamme dans sa chambre ! Elle va mettre le feu à' maison ! »",
      "Lucie|« Madame Martel. Hier, elle l'a lancée, sa chandelle. Pis il est parti. »",
      "Vingt minutes de discussion. Puis Sophie cède en pleurant."
    ],
    "effets": {
      "heure": 20
    },
    "suite": "prep_flamme"
  },
  "prep_lampe": {
    "lignes": [
      "Yvon|« On te laisse ta lampe allumée, ma belle. Toute la nuit. »"
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:elodie_confiance"
        ],
        "suite": "prep_lampe_confiance"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:elodie_confiance"
        ],
        "suite": "prep_lampe_rien"
      }
    ]
  },
  "prep_lampe_confiance": {
    "lignes": [
      "Élodie|« Ça l'arrête pas, la lumière blanche. » Elle le dit comme on corrige un adulte qui se trompe de nom. « Ça prend une vraie flamme. »"
    ],
    "effets": {
      "drapeau": {
        "elodie_corrige": true
      }
    },
    "fin": true
  },
  "prep_lampe_rien": {
    "lignes": [
      "Élodie ne dit rien."
    ],
    "fin": true
  },
  "prep_ligne": {
    "lignes": [
      "Patrice verse le sable en un trait mince sur le rebord intérieur de la fenêtre.",
      "Patrice|« S'il passe par là, ça va jaser en masse. »",
      "Élodie|« Il va le sentir. »",
      "Patrice|« C'est ça l'idée, ma belle. »"
    ],
    "fin": true
  },
  "prep_eclairage": {
    "lignes": [
      "Yvon et Dominique fixent les lampes aux poteaux de la galerie, braquées sur la façade.",
      "Yvon|« Ça va nous donner des yeux. Pour l'arrêter, ça prend autre chose. »",
      "Dominique|« Si on le voit, on cligne pas. »"
    ],
    "fin": true
  },
  "prep_garde": {
    "lignes": [
      "Lucie s'assoit par terre, le dos contre le lit, entre Élodie et la fenêtre.",
      "Lucie|« Je reste avec toi. »",
      "Élodie|« Même si vous avez peur ? »",
      "Lucie|« Surtout si j'ai peur. »"
    ],
    "fin": true
  },
  "prep_toit": {
    "lignes": [
      "Patrice enjambe la fenêtre du palier avec une aisance de couvreur et s'assoit sur la tôle du porche, les talons calés dans la gouttière.",
      "Patrice|« S'il monte par le porche, il va me trouver assis dessus. »",
      "Yvon|[i]Par la fenêtre.[/i] « Tu vas attraper un rhume des toits. » Il se trouve ben drôle. « Un rhume des toits. C'est contagieux juste au deuxième étage. »",
      "Patrice|« J'ai passé des nuits plus frettes que ça à bâcher des toitures. »"
    ],
    "fin": true
  },
  "prep_calme": {
    "lignes": [
      "Lucie s'assoit sur le lit.",
      "Lucie|« On va parler de ta fête, toi pis moi. »",
      "Élodie|« J'ai eu neuf ans. Y avait des chandelles. »",
      "Lucie|« Combien ? »",
      "Élodie|« Neuf. Pis une pour grandir. » Elle sourit, presque. « C'est celle-là que j'ai lancée. »"
    ],
    "fin": true
  },
  "soiree_chambre": {
    "lignes": [
      "Dans la chambre d'Élodie, Sophie a allumé la lampe de chevet. Au plafond, la douille du plafonnier est vide. Sur le tapis, des éclats de verre fin.",
      "Patrice|« Une ampoule éteinte, ça pète pas. Elle était allumée quand c'est arrivé. »",
      "Sur le mur, la marque de suie de la chandelle. Autour, un cercle d'un pied où il n'y a pas un grain.",
      "Dominique|« Trente centimètres. Un cercle parfait. »"
    ],
    "effets": {
      "indice": [
        "plafonnier",
        "cercle_suie"
      ]
    },
    "fin": true
  },
  "soiree_attente": {
    "lignes": [
      "Élodie|[i]À Yvon.[/i] « Vous avez des enfants ? »",
      "Yvon|« Deux. Grands, astheure. »",
      "Élodie|« Ils avaient peur, des fois ? »",
      "Yvon|« Tout le temps. » Un temps. « Moi aussi. »",
      "Élodie|« Les grands ont pas peur. »",
      "Yvon|« Les grands le disent pas. C'est pas pareil. »"
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "heure<1110"
        ],
        "suite": "soiree_1830"
      },
      {
        "texte": "Continuer",
        "si": [
          "heure>=1110"
        ],
        "suite": "soiree_1859"
      }
    ]
  },
  "soiree_1830": {
    "lignes": [
      "18 h 30.",
      "Élodie|« Ça gratte. »",
      "Sous le lit, un grain noir apparaît sur le bois verni. Puis un autre. Personne ne les a vus tomber.",
      "Dominique|[i]À genoux, la lampe sous le lit.[/i] « Ils tombent pas. Ils… arrivent. »"
    ],
    "effets": {
      "attendre_jusqua": 1110
    },
    "suite": "soiree_1859"
  },
  "soiree_1859": {
    "lignes": [
      "18 h 59. Toutes les horloges de la maison se désynchronisent. Celle du four avance de trois secondes. Le téléphone d'Élodie en perd cinq. La trotteuse du salon s'arrête.",
      "Puis les lumières s'éteignent. Quelque chose gratte lentement contre la fenêtre du deuxième étage."
    ],
    "effets": {
      "drapeau": {
        "plafond_heure": -1
      },
      "attendre_jusqua": 1140,
      "aller": "combat:escarmouche"
    },
    "fermer": true
  },
  "escarmouche_fin": {
    "lignes": [
      "Il se laisse tomber dans l'obscurité. Sous la fenêtre, pas une trace dans la neige. Sur le plancher, le sable se met à ramper. Les grains forment une ligne, orientée vers le nord.",
      "Élodie|« Il retourne à la porte. »",
      "Yvon|[i]À la fenêtre.[/i] « La neige est intacte. Personne est passé par ici. »",
      "Lucie|[i]Deux doigts sur le cou d'Élodie.[/i] « Cent trente. Elle respire. Je la tiens. »"
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:promesse_elodie"
        ],
        "suite": "escarmouche_restes"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:promesse_elodie"
        ],
        "suite": "escarmouche_nord"
      }
    ]
  },
  "escarmouche_restes": {
    "lignes": [
      "Élodie|[i]Sans lever la tête.[/i] « Vous êtes restés. »"
    ],
    "effets": {
      "volonte": {
        "n": 5
      }
    },
    "suite": "escarmouche_nord"
  },
  "escarmouche_nord": {
    "lignes": [
      "Dominique|[i]Accroupie devant la ligne de sable.[/i] « Nord. Il s'en va au nord. Vers le boisé. »"
    ],
    "fin": true
  },
  "elodie_enlevee_escarmouche": {
    "lignes": [
      "Il reste son pyjama et une silhouette de sable sur le plancher. Sophie hurle son nom dans le noir. Le sable rampe vers le nord.",
      "Dominique|[i]Tout bas.[/i] « Six enfants derrière la porte. Il en manquait une. »",
      "Yvon|« Pis là, il en manque pus. »",
      "Lucie|« Élodie nous l'a dit. Il les garde. On peut encore les ramener. »"
    ],
    "effets": {
      "resolution": {
        "rang": "mineur",
        "type": "Horreur"
      }
    },
    "fin": true
  },
  "escarmouche_tous_tombes": {
    "lignes": [
      "Vous reprenez connaissance à 19 h 30, blessés. Sophie est penchée sur Lucie. Élodie n'est plus là.",
      "Sur le plancher, le sable rampe vers le nord."
    ],
    "effets": {
      "attendre_jusqua": 1170
    },
    "fin": true
  },
  "sentier_boise": {
    "lignes": [
      "Le sentier du boisé, au nord. Dix minutes entre les arbres, dans la neige mouillée."
    ],
    "choix": [
      {
        "texte": "Suivre le sentier jusqu'au pensionnat Saint-Côme",
        "si": [
          "indice:repaire"
        ],
        "effets": {
          "porte": "pensionnat",
          "aller": "lieu:pensionnat"
        }
      },
      {
        "texte": "Suivre le sable vers le nord",
        "si": [
          "!indice:repaire"
        ],
        "effets": {
          "porte": "pensionnat",
          "aller": "lieu:pensionnat"
        }
      },
      {
        "texte": "Pas encore"
      }
    ]
  },
  "pensionnat_entree": {
    "lignes": [
      "La piste quitte la route et traverse un terrain d'herbes gelées. Au-delà des arbres, un bâtiment de brique à trois étages. Une partie du toit s'est effondrée. Toutes les fenêtres sont murées, sauf une, au dernier étage.",
      "Le hall. Odeur de suie, une fresque brûlée, de la peinture écaillée.",
      "Patrice|« Une bâtisse vide. » Un temps. « J'aime mieux ça quand une bâtisse vide a l'air vide. »"
    ],
    "effets": {
      "visite": "pensionnat"
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "heure>=1140"
        ],
        "suite": "pensionnat_porte_close"
      },
      {
        "texte": "Continuer",
        "si": [
          "heure<1140",
          "drapeau:therese_vient"
        ],
        "suite": "therese_pensionnat"
      },
      {
        "texte": "Continuer",
        "si": [
          "heure<1140",
          "!drapeau:therese_vient"
        ],
        "suite": "pensionnat_hall_fin"
      }
    ]
  },
  "pensionnat_hall_fin": {
    "lignes": [
      "Le bureau de sœur Agathe à droite, la chaufferie au fond, le grand escalier vers le dortoir. Au bout du corridor ouest, un mur de plâtre récent."
    ],
    "fin": true
  },
  "pensionnat_porte_close": {
    "lignes": [
      "La porte se referme seule derrière le dernier entré.",
      "Yvon|[i]La main sur la poignée qui tourne dans le vide.[/i] « Bon. Même la poignée donne sa démission. On sort par en bas. »"
    ],
    "fin": true
  },
  "therese_pensionnat": {
    "lignes": [
      "Thérèse|Thérèse s'arrête dans le hall. « Je reste jusqu'à l'escalier. Pas plus loin. J'ai pas descendu en 67. Je descendrai pas à soir. »"
    ],
    "fin": true
  },
  "pensionnat_porte": {
    "lignes": [
      "La porte d'entrée."
    ],
    "choix": [
      {
        "texte": "Sortir",
        "si": [
          "heure<1140"
        ],
        "effets": {
          "aller": "dehors"
        }
      },
      {
        "texte": "Essayer la poignée",
        "si": [
          "heure>=1140"
        ],
        "suite": "pensionnat_porte_fermee"
      },
      {
        "texte": "Rester"
      }
    ]
  },
  "pensionnat_porte_fermee": {
    "lignes": [
      "La porte d'entrée ne s'ouvre plus. La poignée tourne dans le vide."
    ],
    "fin": true
  },
  "bureau_agathe": {
    "lignes": [
      "Le bureau de sœur Agathe. Un tiroir coincé."
    ],
    "choix": [
      {
        "texte": "Fouiller le bureau",
        "etiquette": "Dominique",
        "si": [
          "!drapeau:bureau_fouille"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "bureau_fouille": true
          }
        },
        "jet": {
          "competence": "recherche",
          "qui": [
            "dominique",
            "yvon"
          ],
          "resultats": {
            "echec": "bureau_registre_lent",
            "reussite": "bureau_registre"
          }
        }
      },
      {
        "texte": "Relire la note",
        "si": [
          "indice:note_agathe"
        ],
        "suite": "bureau_relire"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "bureau_registre_lent": {
    "lignes": [
      "Le tiroir résiste longtemps. Patrice finit par le forcer avec son couteau."
    ],
    "effets": {
      "heure": 10
    },
    "suite": "bureau_registre"
  },
  "bureau_registre": {
    "lignes": [
      "Dominique|Elle lit. « \"Dortoir des petits — punitions. 3 octobre : R. Caron, a parlé après l'extinction. Rappel du Bonhomme. 4 octobre : tous. Rappel du Bonhomme. 5 octobre : tous. Rappel du Bonhomme.\" »",
      "Dominique|Elle tourne les pages plus vite. « Tous les soirs. Tous. \"6 novembre : G. Bérubé dit l'avoir vu à la fenêtre. Giflé. Il faut qu'ils y croient.\" »",
      "Lucie|« Elle les giflait parce qu'ils le voyaient. »",
      "Dominique|« Elle les giflait pour qu'ils le voient. »"
    ],
    "image": "res://art/scenario1/pieces/registre_agathe.png",
    "effets": {
      "indice": "registre_agathe"
    },
    "suite": "bureau_note"
  },
  "bureau_note": {
    "lignes": [
      "Une feuille volante, glissée sous le registre, d'une écriture serrée :",
      "[i]« Je l'ai promis trop souvent. Il est venu chercher ce que je promettais. Le feu de Germaine lui fait garder les blessures que les coups ne font qu'oublier. Que Dieu me pardonne : c'est moi qui l'ai appelé. »[/i]",
      "Patrice|« Y a laissé des traces dans son cahier, au moins. »"
    ],
    "image": "res://art/scenario1/pieces/note_agathe.png",
    "effets": {
      "indice": "note_agathe"
    },
    "fin": true
  },
  "bureau_relire": {
    "lignes": [
      "[i]« Le feu de Germaine lui fait garder les blessures que les coups ne font qu'oublier. »[/i]"
    ],
    "image": "res://art/scenario1/pieces/note_agathe.png",
    "fin": true
  },
  "chaufferie": {
    "lignes": [
      "La chaufferie : une bonbonne de propane, un bidon de carburant, des extincteurs, des chiffons et du fil de fer. Un vieux brûleur au mazout dont le tuyau descend sous le plancher."
    ],
    "choix": [
      {
        "texte": "Prendre le matériel",
        "si": [
          "!drapeau:chaufferie_prise"
        ],
        "effets": {
          "drapeau": {
            "chaufferie_prise": true
          },
          "objet": [
            "carburant",
            "extincteur",
            "chiffons",
            "chiffons"
          ]
        },
        "suite": "chaufferie_prise",
        "retour": true
      },
      {
        "texte": "Remettre le brûleur en marche",
        "etiquette": "Patrice",
        "si": [
          "indice:feu",
          "!drapeau:bruleur_pret",
          "!drapeau:bruleur_essaye"
        ],
        "effets": {
          "heure": 10,
          "drapeau": {
            "bruleur_essaye": true
          }
        },
        "jet": {
          "competence": "fieldcraft",
          "specialisation": "Bricolage",
          "qui": [
            "patrice",
            "yvon"
          ],
          "resultats": {
            "echec": "bruleur_echec",
            "reussite": "bruleur_reussite"
          }
        },
        "retour": true
      },
      {
        "texte": "Regarder le brûleur",
        "si": [
          "!indice:feu",
          "!drapeau:bruleur_regarde"
        ],
        "effets": {
          "drapeau": {
            "bruleur_regarde": true
          }
        },
        "suite": "bruleur_froid",
        "retour": true
      },
      {
        "texte": "Repartir"
      }
    ]
  },
  "chaufferie_prise": {
    "lignes": [
      "Lucie|[i]En soupesant la bonbonne.[/i] « À moitié pleine. Ça va faire. »"
    ],
    "fin": true
  },
  "torches_faites": {
    "lignes": [
      "Patrice serre les chiffons au fil de fer au bout des pattes de lit.",
      "Patrice|« Deux torches, au tape pis à broche. Deux. Après, y a pus de lits brisés. »"
    ],
    "effets": {
      "retirer_objet": "patte_de_lit"
    },
    "fin": true
  },
  "bruleur_reussite": {
    "lignes": [
      "Patrice|[i]Couché sous la machine.[/i] « Le tuyau descend. Il descend pas mal plus creux que la cave. » Il cogne. « Si je l'amorce, il crache par en bas. Là où il est, lui. »",
      "Patrice|« Elle tousse, pis elle prend. Écoutez-la ronronner. Ça marche comme un charme. »"
    ],
    "effets": {
      "drapeau": {
        "bruleur_pret": true
      }
    },
    "fin": true
  },
  "bruleur_echec": {
    "lignes": [
      "Patrice|[i]Couché sous la machine.[/i] « Le tuyau descend. Il descend pas mal plus creux que la cave. Si je l'amorce, il crache par en bas. »",
      "Patrice|« Le raccord fuit. Ça va tenir avec d'la broche. Ça va aussi sentir le mazout en bas, pis le mazout, ça aime prendre en feu. »"
    ],
    "effets": {
      "heure": 10,
      "drapeau": {
        "bruleur_pret": true,
        "bruleur_fuit": true
      }
    },
    "fin": true
  },
  "bruleur_froid": {
    "lignes": [
      "Patrice|« Un vieux brûleur. Le tuyau part vers le bas. » Il hausse les épaules. « Ça a pas chauffé depuis Expo 67. »"
    ],
    "fin": true
  },
  "escalier_mure": {
    "lignes": [
      "Un mur de plâtre récent. Un filet de sable passe dessous et disparaît dans la plinthe.",
      "Patrice|[i]En tapant du plat de la main.[/i] « Du gypse posé tout croche. Une vraie job de cochon, vingt ans max. Derrière, c'est creux. »"
    ],
    "choix": [
      {
        "texte": "La clé de Thérèse : la porte de service, derrière les extincteurs",
        "si": [
          "objet:cle_sous_sol"
        ],
        "suite": "escalier_cle"
      },
      {
        "texte": "Le plan de 1967 : la trappe sous le brûleur",
        "si": [
          "indice:conduite"
        ],
        "suite": "escalier_plan"
      },
      {
        "texte": "Défoncer le mur",
        "etiquette": "Patrice",
        "si": [
          "envoye_debout:patrice"
        ],
        "jet": {
          "competence": "prouesse",
          "qui": "patrice",
          "resultats": {
            "echec": "escalier_effondre",
            "reussite": "escalier_defonce"
          }
        }
      },
      {
        "texte": "Suivre le filet de sable",
        "suite": "escalier_filet"
      },
      {
        "texte": "Pas encore : se préparer d'abord"
      }
    ]
  },
  "escalier_cle": {
    "lignes": [
      "La porte de service de la chaufferie, derrière les extincteurs. La clé tourne du premier coup. Derrière, un escalier descend.",
      "Yvon|« Cinquante-neuf ans, pis elle tourne encore. Comme moi : un peu lente le matin, mais toujours à l'heure pour le souper. »"
    ],
    "effets": {
      "drapeau": {
        "escalier_ouvert": true
      }
    },
    "fin": true
  },
  "escalier_plan": {
    "lignes": [
      "Dominique|[i]Le plan sur le genou.[/i] « Ici. Sous la machine. »",
      "La trappe de service, sous le brûleur. Une échelle de fer descend dans le noir."
    ],
    "effets": {
      "drapeau": {
        "escalier_ouvert": true,
        "trappe_ouverte": true
      }
    },
    "fin": true
  },
  "escalier_defonce": {
    "lignes": [
      "Patrice|« Reculez. »",
      "Le plâtre cède d'un bloc. Derrière, un escalier descend."
    ],
    "effets": {
      "heure": 5,
      "drapeau": {
        "escalier_ouvert": true
      }
    },
    "fin": true
  },
  "escalier_effondre": {
    "lignes": [
      "Patrice|« Reculez. »",
      "Le mur cède, et un pan de plafond avec lui.",
      "Patrice|[i]Dans la poussière.[/i] « Bon. Le plafond vient de nous rejoindre. »"
    ],
    "effets": {
      "drapeau": {
        "escalier_ouvert": true
      },
      "blessure": {
        "rang": 1
      }
    },
    "fin": true
  },
  "escalier_filet": {
    "lignes": [
      "On élargit la fissure au pied-de-biche de la chaufferie. La main passe de l'autre côté dans un froid de cave, un froid qui n'a rien à voir avec novembre. Derrière, un escalier descend.",
      "Lucie|[i]En retirant la main.[/i] « C'est pas frette. C'est… vide. »"
    ],
    "effets": {
      "heure": 10,
      "drapeau": {
        "escalier_ouvert": true
      },
      "resolution": {
        "rang": "mineur",
        "type": "Terreur"
      }
    },
    "fin": true
  },
  "escalier_descente": {
    "lignes": [
      "L'escalier descend beaucoup plus profondément que ne le permet la hauteur du bâtiment."
    ],
    "choix": [
      {
        "texte": "Descendre",
        "si": [
          "heure<1140",
          "!drapeau:sept_coups"
        ],
        "suite": "descente_trop_tot"
      },
      {
        "texte": "Descendre : il est chez lui",
        "si": [
          "heure<1140",
          "drapeau:sept_coups"
        ],
        "suite": "descente_chez_lui"
      },
      {
        "texte": "Descendre",
        "si": [
          "heure>=1140"
        ],
        "suite": "descente"
      },
      {
        "texte": "Attendre ici jusqu'à 19 h",
        "si": [
          "heure<1140"
        ],
        "effets": {
          "attendre_jusqua": 1140
        }
      },
      {
        "texte": "Pas encore : se préparer d'abord"
      }
    ]
  },
  "descente_trop_tot": {
    "lignes": [
      "Un mur de fondation, des racines, du sable qui passe dessous. Il n'y a rien ici. Pas encore.",
      "Dominique|« Pas avant sept heures. »",
      "Patrice|« Ou pas avant sept coups. »"
    ],
    "fin": true
  },
  "descente_chez_lui": {
    "lignes": [
      "En bas, là où il n'y avait qu'un mur de fondation, une porte noire, entrouverte.",
      "Yvon|« Il est chez lui. Tant mieux. Il sera pas chez elle. »"
    ],
    "effets": {
      "drapeau": {
        "combat_chez_lui": true
      }
    },
    "suite": "descente"
  },
  "descente": {
    "lignes": [
      "En bas, des horloges commencent à sonner.",
      "Patrice|[i]En comptant les marches.[/i] « Quarante. Quarante et une. On est plus creux que la conduite. »",
      "Lucie|« Patrice. Garde ton souffle. »",
      "Patrice|« Si j'arrête, je vais penser à autre chose. »"
    ],
    "effets": {
      "aller": "combat:final"
    },
    "fermer": true
  },
  "dortoir_entree": {
    "lignes": [
      "Quatorze lits de fer. Six sont faits, draps propres, coins pliés serré. Au pied de chacun, un nom à la craie fraîche : MATHIS. ROSALIE. SAMI. GILLES. LOUISE. RÉJEAN.",
      "Lucie|[i]La main à plat sur un drap.[/i] « Le drap est encore bien bordé. Quelqu'un a fait le lit ce matin. »",
      "Dominique|« Gilles, Louise, Réjean. La craie est aussi fraîche que pour les autres. »",
      "Réjean|Au pied du lit de Réjean, un garçon en uniforme gris, immobile, qui vous regarde. « C'est-tu sœur Agathe qui vous envoie ? »",
      "Puis plus personne.",
      "Yvon|[i]La voix basse.[/i] « Il a dix ans. Il en a dix depuis 1967. »",
      "Un septième lit se fait tout seul, le drap tiré par rien."
    ],
    "effets": {
      "indice": "lits_craie",
      "resolution": {
        "rang": "mineur",
        "type": "Horreur"
      }
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:elodie_prise"
        ],
        "suite": "dortoir_elodie"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:elodie_prise"
        ],
        "suite": "dortoir_lucie"
      }
    ]
  },
  "dortoir_elodie": {
    "lignes": [
      "Il reste ouvert, le drap rabattu, comme un lit qui attend quelqu'un. Le sable y trace ÉLODIE.",
      "Lucie|« Non. Non, non. »"
    ],
    "suite": "dortoir_lucie"
  },
  "dortoir_lucie": {
    "lignes": [
      "Lucie|« Il les garde en vie. Les trois de 67 aussi. Sortez-les d'ici. »"
    ],
    "fin": true
  },
  "horloge_dortoir": {
    "lignes": [
      "Une horloge d'école ronde, arrêtée à 19 h. Sa clé est encore dans son dos."
    ],
    "effets": {
      "indice": "horloge_dortoir"
    },
    "choix": [
      {
        "texte": "La remonter",
        "si": [
          "indice:sept",
          "!drapeau:sept_coups"
        ],
        "suite": "horloge_sonne"
      },
      {
        "texte": "La regarder",
        "si": [
          "!indice:sept"
        ],
        "suite": "horloge_patrice"
      },
      {
        "texte": "La laisser"
      }
    ]
  },
  "horloge_patrice": {
    "lignes": [
      "Patrice|« Elle est arrêtée à sept heures. Ça me dit rien qui vaille. »"
    ],
    "fin": true
  },
  "horloge_sonne": {
    "lignes": [
      "Dominique|« La porte est là quand ça sonne. Élodie l'a dit. »",
      "Patrice|[i]Il tourne déjà la clé dans le dos de l'horloge.[/i] « Ben on va la faire sonner. »",
      "L'horloge sonne sept coups. Quand le dernier s'éteint, une voix d'enfant, tout près : « En bas. Il nous garde en bas. »"
    ],
    "effets": {
      "drapeau": {
        "sept_coups": true,
        "escalier_ouvert": true
      }
    },
    "fin": true
  },
  "lit_brise": {
    "lignes": [
      "Un lit brisé : deux pattes de fer, des bandes de drap."
    ],
    "choix": [
      {
        "texte": "Prendre les pattes de lit",
        "si": [
          "!drapeau:lit_pattes"
        ],
        "effets": {
          "drapeau": {
            "lit_pattes": true
          },
          "objet": [
            "patte_de_lit",
            "patte_de_lit"
          ]
        },
        "suite": "lit_brise_ramasse"
      },
      {
        "texte": "Laisser"
      }
    ]
  },
  "lit_brise_ramasse": {
    "lignes": [
      "Patrice|« Avec les chiffons de la chaufferie, ça fait deux torches. Deux. Après, y a pus de lits brisés. »",
      "[i](Dans les sacs : « Bricoler », puis la patte de lit et les chiffons.)[/i]"
    ],
    "fin": true
  },
  "victoire_finale": {
    "lignes": [
      "Le dernier coup de feu le traverse. Le manteau flambe d'un coup, et ce qu'il y avait dessous s'effondre en sable noir, qui ne remonte plus.",
      "Le sac tombe sur la pierre. Les six portes s'ouvrent ensemble.",
      "Mathis, Rosalie et Sami sortent les premiers, en pyjama, pieds nus, les yeux pleins de sommeil. Ils courent vers l'escalier sans se retourner."
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:elodie_prise"
        ],
        "suite": "victoire_elodie"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:elodie_prise"
        ],
        "suite": "victoire_1967"
      }
    ]
  },
  "victoire_elodie": {
    "lignes": [
      "La porte noire tremble, puis s'ouvre. Élodie en sort, sa couverture sur les épaules.",
      "Élodie|[i]À Lucie.[/i] « Vous êtes restés. »"
    ],
    "suite": "victoire_1967"
  },
  "victoire_1967": {
    "lignes": [
      "Lucie|[i]Les bras pleins d'enfants.[/i] « Pas moi. J'avais dit : pas moi. »"
    ],
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "au_moins:1:drapeau:gilles_sauve,drapeau:louise_sauve,drapeau:rejean_sauve"
        ],
        "suite": "victoire_gris"
      },
      {
        "texte": "Continuer",
        "si": [
          "!au_moins:1:drapeau:gilles_sauve,drapeau:louise_sauve,drapeau:rejean_sauve"
        ],
        "suite": "victoire_portes"
      }
    ]
  },
  "victoire_gris": {
    "lignes": [
      "Sur l'escalier, des enfants en uniforme gris attendent, la main sur la rampe. Ils ont l'âge qu'ils avaient en 1967.",
      "Réjean|« C'est fini ? Sœur Agathe va pas nous chicaner ? »"
    ],
    "suite": "victoire_portes"
  },
  "victoire_portes": {
    "lignes": [
      "Derrière les portes encore entrouvertes, il fait noir. Vous ne savez pas ce qu'il y a d'autre.",
      "Patrice|[i]Il ramasse le sac du bout de sa botte.[/i] « Armand le veut. »"
    ],
    "effets": {
      "aller": "lieu:qg_epilogue"
    },
    "fermer": true
  },
  "seconde_nuit": {
    "lignes": [
      "Le dernier Envoyé tombe. Il reprend son sac, sans hâte, et retourne à la porte noire. Avant de la franchir, il dit, avec la voix de quelqu'un que vous connaissez : « Demain. Sept heures. »",
      "Les Envoyés se réveillent sur l'escalier à 19 h 07. Les enfants déjà sortis sont avec eux.",
      "La nuit suivante, à 19 h, vous redescendez."
    ],
    "effets": {
      "drapeau": {
        "seconde_nuit": true
      },
      "repos": true,
      "attendre_jusqua": 2580,
      "aller": "combat:final"
    },
    "fermer": true
  },
  "qg_briefing": {
    "lignes": [
      "Québec disparaît tôt sous la nuit de novembre. À 15 h 30, la neige mouillée colle déjà aux fenêtres.",
      "Sur la table, trois photos d'école : un garçon de huit ans, une fille de dix, un garçon de sept.",
      "À côté, la photocopie d'un dessin d'enfant : une maison, une silhouette trop grande, un sac, des enfants, et une porte coloriée en noir jusqu'à trouer le papier.",
      "Armand Verville ferme les stores.",
      "Armand|« Trois disparitions en onze jours. Aucun lien entre les familles, aucune demande, aucun suspect. Hier soir, une quatrième enfant a vu l'homme que les trois autres décrivaient. Elle lui a échappé. La police cherche un prédateur. Nous allons vérifier si elle cherche quelque chose d'humain. »",
      "Armand|« Le dessin nous vient de la travailleuse sociale de l'école Saint-Laurent. La fillette ne veut pas qu'on donne son nom. Les Gagnon vous attendent : Mathis a été le premier. Le sergent Dufresne aussi. »",
      "Yvon|[i]Une fiche dans chaque main.[/i] « En soirée. En soirée. En soirée. Trois fiches, pas une heure. L'horloge était en congé? »",
      "Armand|« Le sergent Dufresne vous la donnera. »",
      "Lucie|[i]Devant la photo de Sami.[/i] « Sami a sept ans. S'il est dehors depuis deux jours, on doit le trouver tout de suite. »",
      "Armand|« Nous ne savons pas qu'il est dehors. »",
      "Dominique|[i]Le crayon sur le dessin.[/i] « On en cherche trois. Elle en a dessiné six. J'aimerais savoir d'où viennent les trois autres. »",
      "Patrice|« Checkez la porte. Les deux aiguilles sont en haut. »",
      "Yvon|« Midi ou minuit. C'est précis, une horloge qui te donne douze heures de jeu. »",
      "Patrice|« Ou sept heures. À neuf ans, j'aurais pas sorti le niveau pour dessiner les aiguilles. »",
      "Armand|Armand le regarde une seconde de trop. « Le dossier est sur la table. Ne perdez pas de temps. »"
    ],
    "fin": true
  },
  "qg_dossier": {
    "lignes": [
      "Le dossier : les fiches des trois enfants, l'adresse des Gagnon, un mot d'introduction pour le sergent Dufresne.",
      "[i]Mathis Gagnon, 8 ans, disparu il y a onze jours. Rosalie Côté, 10 ans, il y a six jours. Sami Benali, 7 ans, il y a deux jours.[/i]",
      "Et le dessin. Six enfants derrière une porte noire ; sur la porte, une horloge, les deux aiguilles en haut. Au dos, un tampon : [i]Transmis par la travailleuse sociale — école Saint-Laurent.[/i]"
    ],
    "image": "res://art/scenario1/pieces/dessin_elodie.png",
    "effets": {
      "drapeau": {
        "briefing_fait": true
      },
      "indice": "dessin"
    },
    "fin": true
  },
  "qg_casiers": {
    "lignes": [
      "Les casiers : lampes puissantes, piles, trousses.",
      "Patrice|« Prenez les grosses. Si de quoi nous attend dans le noir, j'aime mieux l'éclairer au complet. »",
      "Yvon|« J'prends les piles. C'est mon côté positif. »"
    ],
    "effets": {
      "objet": "lampe_puissante"
    },
    "fin": true
  },
  "qg_contenant": {
    "lignes": [
      "Sur le classeur, un cylindre d'acier gravé de cercles de confinement, couvercle à vis, vide, propre. L'étiquette, de la main d'Armand, est datée d'avant-hier.",
      "Yvon|« Avant-hier. On nous a appelés ce midi. Ça lui a pris deux jours trouver notre numéro? »",
      "Dominique|« Avant-hier. Le soir où Sami disparaît. Il a de l'avance sur son propre dossier. »"
    ],
    "effets": {
      "indice": "contenant"
    },
    "fin": true
  },
  "armand": {
    "lignes": [
      "Armand attend, la main à plat sur le dossier."
    ],
    "choix": [
      {
        "texte": "« Vous avez une idée de ce que c'est. »",
        "suite": "qg_idee",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "« Et si on trouve un objet lié à… ça ? »",
        "suite": "qg_objet",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "« Le contenant, sur le classeur. »",
        "si": [
          "indice:contenant"
        ],
        "suite": "qg_contenant_question",
        "retour": true,
        "une_fois": true
      },
      {
        "texte": "Observer Armand pendant qu'il parle",
        "si": [
          "!drapeau:armand_observe"
        ],
        "effets": {
          "drapeau": {
            "armand_observe": true
          }
        },
        "jet": {
          "competence": "investigation",
          "qui": [
            "dominique",
            "yvon"
          ],
          "resultats": {
            "echec": "qg_obs_echec",
            "reussite": "qg_obs_reussite",
            "haute": "qg_obs_haute"
          }
        }
      },
      {
        "texte": "Partir",
        "si": [
          "drapeau:briefing_fait"
        ],
        "suite": "qg_partir"
      },
      {
        "texte": "Plus tard"
      }
    ]
  },
  "qg_idee": {
    "lignes": [
      "Armand|« J'ai une idée de ce que ce n'est pas. »",
      "Yvon|« J'vais laisser la case “réponse” vide, d'abord. »",
      "Armand|« C'est la seule que j'aie qui soit honnête. »"
    ],
    "fin": true
  },
  "qg_objet": {
    "lignes": [
      "Armand|« Ramenez les enfants si vous le pouvez. Éliminez la menace si vous le devez. Et si vous trouvez un objet qui semble lié à la manifestation, ne le détruisez pas sans m'appeler. »",
      "Dominique|« Donnez-nous un exemple. Ça nous évitera de rapporter le mobilier au complet. »",
      "Armand|« Vous le saurez quand vous le verrez. »"
    ],
    "fin": true
  },
  "qg_contenant_question": {
    "lignes": [
      "Armand|« Une précaution. Quand trois enfants disparaissent, je sors ce qui pourrait servir. »",
      "Yvon|« Une boîte de même pour un ravisseur? Il est-tu pliant? »",
      "Armand|« Pour ce que la police ne cherche pas. » Il se lève. « Autre chose ? »"
    ],
    "fin": true
  },
  "qg_obs_echec": {
    "lignes": [
      "Armand|Il surprend votre regard et referme le dossier, doucement, du plat de la main. « Autre chose ? »",
      "Mais vous avez eu le temps de voir où ses yeux revenaient : au sac du dessin."
    ],
    "effets": {
      "indice": "armand_sac",
      "drapeau": {
        "armand_mefiant": true
      }
    },
    "fin": true
  },
  "qg_obs_reussite": {
    "lignes": [
      "Pendant qu'il parle des enfants, ses yeux reviennent trois fois au même endroit du dessin. Pas aux enfants. Au sac."
    ],
    "effets": {
      "indice": "armand_sac"
    },
    "fin": true
  },
  "qg_obs_haute": {
    "lignes": [
      "Pendant qu'il parle des enfants, ses yeux reviennent trois fois au même endroit du dessin. Pas aux enfants. Au sac.",
      "Sa propre copie dépasse sous son coude. Au bas, de sa main, souligné deux fois : [i]récupérer tout résidu[/i]."
    ],
    "effets": {
      "indice": "armand_sac",
      "drapeau": {
        "armand_residu": true
      }
    },
    "fin": true
  },
  "qg_partir": {
    "lignes": [
      "Armand|« La nuit tombe à quatre heures et demie. Ne perdez pas de temps. »"
    ],
    "effets": {
      "drapeau": {
        "briefing_fait": true
      },
      "porte": "qg",
      "aller": "dehors"
    },
    "fermer": true
  },
  "qg_sortie": {
    "lignes": [
      "La porte, la fourgonnette garée dans la neige."
    ],
    "choix": [
      {
        "texte": "Partir pour Charlesbourg",
        "si": [
          "drapeau:briefing_fait"
        ],
        "effets": {
          "porte": "qg",
          "aller": "dehors"
        }
      },
      {
        "texte": "Partir",
        "si": [
          "!drapeau:briefing_fait"
        ],
        "suite": "qg_pas_le_dossier"
      },
      {
        "texte": "Rester encore un peu"
      }
    ]
  },
  "qg_pas_le_dossier": {
    "lignes": [
      "Armand|[i]Sans lever les yeux.[/i] « Le dossier. Sur la table. Vous ne partez pas sans savoir où aller. »"
    ],
    "fin": true
  },
  "fourgonnette": {
    "lignes": [
      "La fourgonnette de SAVE, le moteur encore tiède."
    ],
    "choix": [
      {
        "texte": "Retourner au QG voir Armand",
        "effets": {
          "aller": "lieu:qg"
        }
      },
      {
        "texte": "Rester dans le quartier"
      }
    ]
  },
  "appel_sophie": {
    "son": "res://audio/sonnerie_telephone.ogg",
    "lignes": [
      "[i]Le cellulaire d'Yvon sonne dans sa poche.[/i] Un numéro inconnu."
    ],
    "choix": [
      {
        "texte": "Répondre",
        "suite": "appel_sophie_repondu"
      }
    ]
  },
  "appel_sophie_repondu": {
    "lignes": [
      "Yvon décroche et met le haut-parleur. Une voix de femme, essoufflée.",
      "Sophie@au téléphone|« C'est Sophie Martel. On m'a donné ce numéro-là… Y a quelqu'un su'l toit du porche. Élodie dit que c'est lui. Moi j'vois rien. J'vois rien pantoute, pis elle crie. »",
      "Yvon|« Madame Martel, c'est où, chez vous ? »",
      "Sophie@au téléphone|« Rue des Érables. La maison blanche, le porche vert. Il est sept heures moins… non. Il est cinq heures et demie. Pourquoi il est là à cinq heures et demie ? »",
      "Yvon|« Il regarde la maison. Restez au rez-de-chaussée, allumez toutes les lumières. On s'en vient. »",
      "Patrice|[i]En raccrochant pour Yvon.[/i] « Il se trouve un chemin pour monter. Sur une toiture, c'est la première affaire que tu checkes. »"
    ],
    "effets": {
      "drapeau": {
        "appel_sophie": true
      }
    },
    "fin": true
  },
  "alerte_il_revient": {
    "lignes": [
      "Yvon|[i]Un œil sur sa montre.[/i] « Sept heures approche. Si on veut être chez la petite avant lui, c'est astheure. »"
    ],
    "choix": [
      {
        "texte": "Partir tout de suite chez les Martel",
        "si": [
          "heure<1125",
          "!lieu:martel"
        ],
        "effets": {
          "porte": "martel",
          "attente": "soiree_entree",
          "aller": "lieu:martel"
        }
      },
      {
        "texte": "Finir ce que vous faites ici"
      }
    ]
  },
  "elodie_enlevee": {
    "lignes": [
      "Le téléphone sonne.",
      "Sophie|« Elle est pus là. » Un souffle. « Les lumières ont toutes fermé. J'ai monté. Y reste juste son pyjama, pis… du sable. En forme d'elle. »",
      "Yvon|« Madame Martel, touchez à rien. »",
      "Sophie|« Le sable bouge. Il s'en va vers le fond de la cour. Vers le bois. Vers le nord. »"
    ],
    "effets": {
      "drapeau": {
        "elodie_prise": true
      },
      "indice": "sable_nord"
    },
    "choix": [
      {
        "texte": "Continuer",
        "si": [
          "drapeau:promesse_elodie"
        ],
        "suite": "elodie_enlevee_promesse"
      },
      {
        "texte": "Continuer",
        "si": [
          "!drapeau:promesse_elodie"
        ],
        "suite": "elodie_enlevee_lucie"
      }
    ]
  },
  "elodie_enlevee_promesse": {
    "lignes": [
      "Sophie|« Vous aviez dit que vous reviendriez. Elle vous a attendus. Elle regardait le four. »"
    ],
    "effets": {
      "volonte": {
        "n": -5
      }
    },
    "suite": "elodie_enlevee_lucie"
  },
  "elodie_enlevee_lucie": {
    "lignes": [
      "Lucie|« On a encore une chance de la retrouver vivante. »",
      "Yvon|« T'en sais rien. »",
      "Lucie|« Les trois autres non plus. Il les garde. »"
    ],
    "fin": true
  },
  "appel_armand": {
    "lignes": [
      "Le téléphone d'Yvon sonne. Le numéro du bureau.",
      "Armand|« Avez-vous recueilli du sable ? »"
    ],
    "effets": {
      "indice": "armand_appel"
    },
    "choix": [
      {
        "texte": "« Oui. »",
        "si": [
          "objet:sable_preleve"
        ],
        "suite": "armand_appel_oui"
      },
      {
        "texte": "« Non. »",
        "suite": "armand_appel_non"
      },
      {
        "texte": "« La petite a disparu, Armand. »",
        "si": [
          "drapeau:elodie_prise"
        ],
        "suite": "appel_armand_prise"
      }
    ]
  },
  "appel_armand_prise": {
    "lignes": [
      "Armand|Un silence. « Je sais. Dufresne m'a appelé. » Un temps. « Le sable. En avez-vous ? »"
    ],
    "choix": [
      {
        "texte": "« Oui. »",
        "si": [
          "objet:sable_preleve"
        ],
        "suite": "armand_appel_oui"
      },
      {
        "texte": "« Non. »",
        "suite": "armand_appel_non"
      }
    ]
  },
  "armand_appel_oui": {
    "lignes": [
      "Armand|« Posez-en une pincée sur une surface plane. Regardez où il va. Puis rangez le reste au sec. »",
      "Dominique|« Vous le saviez avant qu'on vous le dise. Comment? »",
      "Armand|« Un vieux rapport. Bonne chance. » Il raccroche."
    ],
    "suite": "armand_appel_fin"
  },
  "armand_appel_non": {
    "lignes": [
      "Armand|« Alors le plancher de la chambre vous l'indiquera. Regardez où il va. » Il raccroche."
    ],
    "suite": "armand_appel_fin"
  },
  "armand_appel_fin": {
    "lignes": [
      "Patrice|« Il a demandé le sable en premier. »",
      "Lucie|« J'ai remarqué. »",
      "Dominique|« Pis il savait qu'il bouge. Avant nous autres. »",
      "Yvon|« On en reparlera. Pas à soir. »"
    ],
    "fin": true
  },
  "vingt_heures": {
    "lignes": [
      "Toutes les horloges du quartier reculent d'un coup : la montre d'Yvon, le clocher de l'église, l'enseigne de la caisse populaire. Elles disent toutes 19 h. Dans le sachet, le sable tire vers le nord à en tendre le plastique.",
      "Dominique|« Quelque chose commence. »",
      "Yvon|[i]Il tapote sa montre.[/i] « Pis on a une heure de fermeture, ou c'est ouvert toute la nuit? »",
      "Dominique|« Je sais pas. Mais ça finit. »"
    ],
    "fin": true
  }
};
export const campaign = {
  "_doc": "Le S1 v3 : les personnes (nom complet, portrait), les portes du quartier, les événements datés. Lu par Partie.gd, BoiteDialogue.gd et Exploration.gd.",
  "titre": "Le Sac de sept heures",
  "personnes": {
    "Armand": {
      "nom": "Armand Verville",
      "portrait": "res://art/scenario1/armand/portrait_128.png"
    },
    "Stéphane": {
      "nom": "Stéphane Gagnon",
      "portrait": "res://art/scenario1/stephane_gagnon/portrait_128.png"
    },
    "Dufresne": {
      "nom": "Sergent Marc-André Dufresne",
      "portrait": "res://art/scenario1/dufresne/portrait_128.png"
    },
    "Nicole": {
      "nom": "Nicole Ouellet",
      "portrait": "res://art/scenario1/nicole_ouellet/portrait_128.png"
    },
    "Félix": {
      "nom": "Félix",
      "portrait": "res://art/scenario1/enfants/felix/portrait_128.png"
    },
    "Fortier": {
      "nom": "Claire Fortier, la directrice",
      "portrait": "res://art/scenario1/directrice/portrait_128.png"
    },
    "Sophie": {
      "nom": "Sophie Martel",
      "portrait": "res://art/scenario1/sophie/portrait_128.png"
    },
    "Élodie": {
      "nom": "Élodie Martel",
      "portrait": "res://art/scenario1/elodie/portrait_128.png"
    },
    "Réal": {
      "nom": "Réal Pelletier",
      "portrait": "res://art/scenario1/real_pelletier/portrait_128.png"
    },
    "Thérèse": {
      "nom": "Thérèse Lavoie",
      "portrait": "res://art/scenario1/therese_lavoie/portrait_128.png"
    },
    "Louise": {
      "nom": "Louise Fortin",
      "portrait": "res://art/scenario1/enfants/louise/portrait_128.png"
    },
    "Réjean": {
      "nom": "Un garçon en gris",
      "portrait": "res://art/scenario1/enfants/rejean/portrait_128.png"
    },
    "Silhouette": {
      "nom": "La silhouette",
      "portrait": "res://art/portraits/bonhomme.png"
    }
  },
  "portes": [
    {
      "cle": "ecole",
      "image": "ecole.png",
      "nom": "École Saint-Laurent",
      "lieu": "ecole",
      "si": [
        "drapeau:briefing_fait"
      ]
    },
    {
      "cle": "gagnon",
      "image": "gagnon.png",
      "nom": "Chez les Gagnon",
      "lieu": "gagnon",
      "si": [
        "drapeau:briefing_fait"
      ]
    },
    {
      "cle": "police",
      "image": "police.png",
      "nom": "Poste de police",
      "lieu": "police",
      "si": [
        "drapeau:briefing_fait"
      ]
    },
    {
      "cle": "martel",
      "image": "martel.png",
      "nom": "Chez les Martel",
      "lieu": "martel",
      "si": [
        "au_moins:1:indice:ordre_fenetres,drapeau:appel_sophie,drapeau:elodie_prise"
      ],
      "ferme": "Une maison blanche au porche vert. Vous ne savez pas encore qui habite ici."
    },
    {
      "cle": "archives",
      "image": "archives.png",
      "nom": "Archives de la Ville",
      "lieu": "archives",
      "si": [
        "au_moins:1:indice:article_67,indice:sable_os"
      ],
      "ferme": "L'annexe des Archives, fermée après les heures. Il faudrait une raison d'y chercher."
    },
    {
      "cle": "therese",
      "image": "triplex.png",
      "nom": "Chez Thérèse Lavoie",
      "lieu": "therese",
      "si": [
        "au_moins:1:indice:germaine,drapeau:adresse_therese"
      ],
      "ferme": "Un triplex. Trois sonnettes, trois noms que vous ne connaissez pas."
    },
    {
      "cle": "eglise",
      "image": "eglise.png",
      "nom": "Église",
      "lieu": "",
      "si": [
        "drapeau:jamais"
      ],
      "ferme": "L'église est fermée. Rien ne vous y mène ce soir."
    },
    {
      "cle": "caisse",
      "image": "caisse.png",
      "nom": "Caisse populaire",
      "lieu": "",
      "si": [
        "drapeau:jamais"
      ],
      "ferme": "La caisse est fermée depuis quatre heures."
    },
    {
      "cle": "qg",
      "image": "fourgonnette_save.png",
      "nom": "La fourgonnette de SAVE",
      "lieu": "qg",
      "si": [],
      "dialogue": "fourgonnette",
      "ouvert": "La fourgonnette de SAVE"
    },
    {
      "cle": "pensionnat",
      "sentier": true,
      "nom": "Pensionnat Saint-Côme — au bout du chemin du boisé",
      "lieu": "pensionnat",
      "si": [
        "au_moins:1:indice:repaire,indice:sable_nord,drapeau:elodie_prise"
      ],
      "dialogue": "sentier_boise",
      "ferme": "Le sentier du boisé, vers le nord. Rien ne vous y mène encore."
    }
  ],
  "evenements": [
    {
      "cle": "appel_sophie",
      "heure": 1050,
      "si": [
        "!indice:ordre_fenetres",
        "!visite:martel",
        "!drapeau:elodie_prise",
        "!drapeau:bonhomme_detruit"
      ],
      "drapeau": "appel_sophie",
      "dialogue": "appel_sophie"
    },
    {
      "cle": "il_revient",
      "heure": 1095,
      "si": [
        "au_moins:1:indice:ordre_fenetres,drapeau:appel_sophie",
        "!drapeau:soiree_martel",
        "!drapeau:bonhomme_detruit",
        "!drapeau:combat_chez_lui"
      ],
      "dialogue": "alerte_il_revient"
    },
    {
      "cle": "dix_neuf_heures",
      "heure": 1140,
      "si": [
        "!drapeau:soiree_martel",
        "!drapeau:combat_chez_lui",
        "!drapeau:bonhomme_detruit"
      ],
      "drapeau": "elodie_prise",
      "dialogue": "elodie_enlevee"
    },
    {
      "cle": "appel_armand",
      "heure": 1165,
      "si": [
        "!drapeau:bonhomme_detruit",
        "!drapeau:combat_chez_lui"
      ],
      "dialogue": "appel_armand"
    },
    {
      "cle": "vingt_heures",
      "heure": 1200,
      "si": [
        "!drapeau:bonhomme_detruit",
        "!drapeau:combat_chez_lui"
      ],
      "drapeau": "apres_20h",
      "dialogue": "vingt_heures"
    },
    {
      "cle": "vingt_et_une_heures",
      "heure": 1260,
      "si": [
        "!drapeau:bonhomme_detruit",
        "!drapeau:combat_chez_lui"
      ],
      "drapeau": "apres_21h"
    }
  ]
};
export const inquiry = {
  "_doc": "Le tableau d'enquête du S1 v3 (version3/Scenario_1_Le_Sac_de_sept_heures.md, §3, §5, §6, §11). Lu par scripts/enquete/Enquete.gd.",
  "cartes": {
    "dessin": {
      "titre": "Le dessin",
      "texte": "Six enfants derrière une porte noire, une horloge dessinée dessus, aiguilles en haut. « Transmis par la travailleuse sociale de l'école Saint-Laurent. »",
      "ou": "QG",
      "mene": "L'école Saint-Laurent"
    },
    "contenant": {
      "titre": "Le contenant d'Armand",
      "texte": "Un cylindre de confinement, étiqueté d'avant-hier. Le soir de Sami.",
      "ou": "QG",
      "sorte": "armand"
    },
    "armand_sac": {
      "titre": "Armand regarde le sac",
      "texte": "Pendant qu'il parle des enfants, ses yeux reviennent au sac du dessin.",
      "ou": "QG",
      "sorte": "armand"
    },
    "armand_appel": {
      "titre": "L'appel d'Armand",
      "texte": "Au téléphone, il a demandé le sable avant de demander la petite.",
      "ou": "19 h 25",
      "sorte": "armand"
    },
    "ampoule_mathis": {
      "titre": "L'ampoule de Mathis",
      "texte": "La lampe de Mathis était allumée. L'ampoule a éclaté de l'intérieur.",
      "ou": "Chez les Gagnon"
    },
    "sable_os": {
      "titre": "Un sable d'os",
      "texte": "Un sable d'os humain brûlé, très vieux. Il sort d'un vieux feu.",
      "ou": "Chez les Gagnon",
      "mene": "Les archives (« un incendie avec des enfants »)",
      "variantes": [
        {
          "si": [
            "drapeau:sable_os_echec"
          ],
          "texte": "Un sable d'os brûlé, très vieux, qui ne vient pas d'ici. Il sort d'un vieux feu."
        }
      ]
    },
    "menace_gagnon": {
      "titre": "La menace du père",
      "texte": "« T'es pas couché à sept heures, le Bonhomme va venir te chercher. » Son père le lui disait.",
      "ou": "Chez les Gagnon"
    },
    "petite_cote": {
      "titre": "La petite Côté",
      "texte": "Mathis en parlait avec « la petite Côté », au service de garde de Saint-Laurent.",
      "ou": "Chez les Gagnon",
      "mene": "L'école Saint-Laurent"
    },
    "sept_pile": {
      "titre": "Sept heures pile",
      "texte": "Les trois à 19 h pile. Pas moins cinq, pas et quart.",
      "ou": "Poste de police"
    },
    "service_garde": {
      "titre": "Le service de garde",
      "texte": "Les trois allaient au service de garde de l'école Saint-Laurent.",
      "ou": "Poste de police",
      "mene": "L'école Saint-Laurent"
    },
    "papillon": {
      "titre": "Le papillon jaune",
      "texte": "Sur l'écran du sergent : « St-Côme 67 — fille Lavoie ? »",
      "ou": "Poste de police",
      "mene": "Thérèse Lavoie (avec l'adresse), sinon les archives"
    },
    "club": {
      "titre": "Le club des légendes",
      "texte": "Rosalie avait parti un club des légendes. Mathis, Sami et Élodie Martel en étaient.",
      "ou": "École (la directrice)"
    },
    "lampion_rosalie": {
      "titre": "Le lampion de Rosalie",
      "texte": "Rosalie gardait un lampion de l'église dans son sac. « C'est pour lui », qu'elle disait.",
      "ou": "École (Félix)"
    },
    "ordre_fenetres": {
      "titre": "Qui l'a vu à sa fenêtre",
      "texte": "Rosalie a noté qui l'a vu à sa fenêtre : Mathis, elle, Sami, Élodie. Les trois premiers ont disparu dans cet ordre.",
      "ou": "École (le cahier)",
      "mene": "Chez les Martel"
    },
    "article_67": {
      "titre": "L'article de 1967",
      "texte": "Article du 8 novembre 1967 : trois pensionnaires disparus après l'incendie de Saint-Côme. Tampon des Archives de la Ville.",
      "ou": "École (le cahier)",
      "mene": "Les archives"
    },
    "cloche_ecole": {
      "titre": "La cloche de l'école",
      "texte": "La cloche de fin des classes sonne une fois. Ce soir, elle a sonné sept coups ; il était au bout du corridor.",
      "ou": "École (en partant)"
    },
    "dessin_original": {
      "titre": "Le dessin original",
      "texte": "Sur l'original, la porte noire a une horloge. « Elle est là juste quand ça sonne. »",
      "ou": "Chez les Martel"
    },
    "chandelle": {
      "titre": "La chandelle de fête",
      "texte": "Hier, Élodie a lancé sa chandelle de fête. Il a reculé.",
      "ou": "Chez les Martel (Sophie)"
    },
    "cercle_suie": {
      "titre": "Le cercle de suie",
      "texte": "Autour de la suie de la chandelle, un cercle parfait sans un grain de sable.",
      "ou": "Chez les Martel (la chambre)"
    },
    "plafonnier": {
      "titre": "Le plafonnier",
      "texte": "Le plafonnier était allumé. Il a éclaté.",
      "ou": "Chez les Martel (la chambre)"
    },
    "peur_proche": {
      "titre": "Quand j'ai peur",
      "texte": "« Quand j'ai peur, il est plus proche. Quand j'ai pas peur, il avance pas. »",
      "ou": "Chez les Martel (Élodie)"
    },
    "manteau_brule": {
      "titre": "Le manteau qui brûle",
      "texte": "« Son manteau a continué de brûler. Le reste de lui était redevenu noir. »",
      "ou": "Chez les Martel (Élodie)"
    },
    "habits_gris": {
      "titre": "Des vieux habits gris",
      "texte": "« Les trois de l'école. Pis trois autres. Ils ont des vieux habits. Gris. »",
      "ou": "Chez les Martel (Élodie)"
    },
    "come": {
      "titre": "C-Ô-M-E",
      "texte": "Derrière la porte du dessin, un mot : C-Ô-M-E.",
      "ou": "Chez les Martel (Élodie)"
    },
    "griffures": {
      "titre": "Les griffures",
      "texte": "Quatre griffures descendent vers le toit du porche.",
      "ou": "Chez les Martel (la fenêtre)",
      "mene": "Préparation : Patrice sur le porche"
    },
    "visages": {
      "titre": "Des visages d'adultes",
      "texte": "Dans la lueur, des visages d'adultes ; l'un est Stéphane Gagnon. « T'es pas couché… »",
      "ou": "19 h chez les Martel"
    },
    "brulure_reste": {
      "titre": "La brûlure reste",
      "texte": "La balle se referme. La brûlure, non.",
      "ou": "Au combat"
    },
    "sable_nord": {
      "titre": "Le sable rampe au nord",
      "texte": "Le sable rampe vers le nord, vers le boisé.",
      "ou": "19 h",
      "mene": "Le pensionnat (suivre le sable)"
    },
    "trois_noms": {
      "titre": "Trois noms",
      "texte": "Gilles Bérubé, 9 ans. Louise Fortin, 8 ans. Réjean Caron, 10 ans.",
      "ou": "Archives"
    },
    "germaine": {
      "titre": "Germaine Lavoie",
      "texte": "La concierge, Germaine Lavoie, a donné l'alerte. Sa fille Thérèse habite encore Charlesbourg.",
      "ou": "Archives",
      "mene": "Thérèse Lavoie"
    },
    "pompiers": {
      "titre": "Le rapport des pompiers",
      "texte": "« Le manteau brûlait encore à cinquante pieds, dans la neige. Aucune empreinte. »",
      "ou": "Archives"
    },
    "cloche_67": {
      "titre": "La cloche de 1967",
      "texte": "La cloche de la chapelle, démontée depuis septembre, a sonné sept coups.",
      "ou": "Archives"
    },
    "conduite": {
      "titre": "La conduite rouverte",
      "texte": "Plan : une trappe sous le brûleur de la chaufferie. Permis : la Ville a rouvert la conduite de l'ancien pensionnat il y a trois semaines.",
      "ou": "Archives"
    },
    "agathe": {
      "titre": "Sœur Agathe",
      "texte": "Tous les soirs à sept heures moins cinq, sœur Agathe promettait le Bonhomme aux petits.",
      "ou": "Chez Thérèse"
    },
    "photo_feu": {
      "titre": "La photo du pompier",
      "texte": "Une forme noire dans une fenêtre en flammes ; seul le manteau brûle.",
      "ou": "Chez Thérèse"
    },
    "cle_chaufferie": {
      "titre": "La clé de la chaufferie",
      "texte": "La clé de la porte de service de la chaufferie. « La conduite que la Ville a rouverte, je l'ai vue. »",
      "ou": "Chez Thérèse"
    },
    "louise": {
      "titre": "Louise Fortin",
      "texte": "Louise Fortin, son amie, huit ans. Les trois noms : Gilles Bérubé, Louise Fortin, Réjean Caron.",
      "ou": "Chez Thérèse"
    },
    "registre_agathe": {
      "titre": "Le registre d'Agathe",
      "texte": "« Rappel du Bonhomme », tous les soirs. « Il faut qu'ils y croient. »",
      "ou": "Pensionnat"
    },
    "note_agathe": {
      "titre": "La note d'Agathe",
      "texte": "« Le feu de Germaine lui fait garder les blessures que les coups ne font qu'oublier. »",
      "ou": "Pensionnat"
    },
    "lits_craie": {
      "titre": "Six lits faits",
      "texte": "Six lits faits, six noms à la craie fraîche. Un septième se fait tout seul.",
      "ou": "Pensionnat"
    },
    "horloge_dortoir": {
      "titre": "L'horloge du dortoir",
      "texte": "Une horloge d'école arrêtée à 19 h. Si on la remonte, elle sonne sept coups.",
      "ou": "Pensionnat"
    },
    "lien": {
      "titre": "Réponse 1",
      "texte": "Le club des légendes de Rosalie : ils l'ont lu, ils en ont parlé, ils l'ont vu.",
      "sorte": "reponse"
    },
    "prochain": {
      "titre": "Réponse 2",
      "texte": "Élodie Martel, ce soir à 19 h.",
      "sorte": "reponse"
    },
    "flamme": {
      "titre": "Réponse 3",
      "texte": "Une vraie flamme, pas une lampe : une ampoule, il la fait éclater ; une flamme, il en fait le tour.",
      "sorte": "reponse"
    },
    "nature": {
      "titre": "Réponse 4",
      "texte": "Il est fait des menaces des adultes, et il mange la peur. Le Bonhomme Sept-Heures.",
      "sorte": "reponse"
    },
    "feu": {
      "titre": "Réponse 5",
      "texte": "Le feu : ce qui brûle sur lui ne se referme jamais.",
      "sorte": "reponse"
    },
    "repaire": {
      "titre": "Réponse 6",
      "texte": "Sous le pensionnat Saint-Côme, au bout de la conduite rouverte, sous la chaufferie.",
      "sorte": "reponse"
    },
    "sept": {
      "titre": "Réponse 7",
      "texte": "Sa porte existe seulement au septième coup : sept coups, et elle s'ouvre.",
      "sorte": "reponse"
    },
    "origine": {
      "titre": "Les noms",
      "texte": "Gilles Bérubé, Louise Fortin, Réjean Caron : les appeler par leur nom.",
      "sorte": "reponse"
    }
  },
  "reponses_seules": [
    {
      "par": [
        "club"
      ],
      "donne": "lien"
    },
    {
      "par": [
        "ordre_fenetres"
      ],
      "donne": "prochain"
    },
    {
      "par": [
        "trois_noms",
        "louise",
        "lits_craie"
      ],
      "donne": "origine"
    }
  ],
  "questions": [
    {
      "cle": "q1",
      "numero": 1,
      "question": "Qu'est-ce qui relie les trois enfants ?",
      "reponse": "lien",
      "cartes": [
        "petite_cote",
        "service_garde",
        "club"
      ],
      "debloque": "Le casier de Rosalie, sans discuter avec la directrice.",
      "manque": "Sans réponse : la directrice ne vous aurait rien donné sans discuter."
    },
    {
      "cle": "q2",
      "numero": 2,
      "question": "Qui est le prochain, et quand ?",
      "reponse": "prochain",
      "cartes": [
        "ordre_fenetres",
        "sept_pile",
        "dessin"
      ],
      "debloque": "Être chez les Martel avant 19 h.",
      "manque": "Sans réponse : personne ne savait qu'Élodie était la prochaine."
    },
    {
      "cle": "q3",
      "numero": 3,
      "question": "Qu'est-ce qui l'arrête ?",
      "reponse": "flamme",
      "rapprochement": "r_arrete",
      "debloque": "Préparation : une vraie flamme près d'Élodie.",
      "manque": "Sans réponse : à 19 h, rien ne protégeait Élodie d'une vraie flamme."
    },
    {
      "cle": "q4",
      "numero": 4,
      "question": "Qu'est-ce que c'est ?",
      "reponse": "nature",
      "rapprochement": "r_nature",
      "debloque": "Son nom à l'écran ; « Parler d'autre chose avec Élodie » à 19 h.",
      "manque": "Sans réponse : il restait « la silhouette »."
    },
    {
      "cle": "q5",
      "numero": 5,
      "question": "Quel est son point faible ?",
      "reponse": "feu",
      "rapprochement": "r_faible",
      "debloque": "Le brûleur de la chaufferie ; +10 à la première attaque de feu.",
      "manque": "Sans réponse : vous avez tapé sur lui sans savoir ce qui le blesse."
    },
    {
      "cle": "q6",
      "numero": 6,
      "question": "Où se cache-t-il ?",
      "reponse": "repaire",
      "rapprochement": "r_repaire",
      "debloque": "Le pensionnat s'ouvre sur la carte.",
      "manque": "Sans réponse : il a fallu suivre le sable, après 19 h."
    },
    {
      "cle": "q7",
      "numero": 7,
      "question": "Comment en finir ?",
      "reponse": "sept",
      "rapprochement": "r_porte",
      "debloque": "Descendre avant 19 h ; « Faire sonner sept coups » au combat.",
      "manque": "Sans réponse : les enfants de 1967 ne vous connaissaient pas."
    }
  ],
  "rapprochements": {
    "r_arrete": {
      "noms": {
        "A": "Une lumière allumée qui ne l'a pas arrêté",
        "dire": "ou, à la place : ce que Rosalie croyait",
        "B": "Une flamme qui l'a fait reculer"
      },
      "familles": {
        "A": [
          "ampoule_mathis",
          "plafonnier"
        ],
        "dire": [
          "lampion_rosalie"
        ],
        "B": [
          "chandelle",
          "cercle_suie"
        ]
      },
      "comparaisons": [
        {
          "entre": [
            "A",
            "B"
          ],
          "texte": "D'un côté, une lumière allumée : il est venu quand même, et l'ampoule a éclaté. De l'autre, une petite chandelle de gâteau : il a reculé. Qu'est-ce que la chandelle avait que la lampe avait pas ?"
        },
        {
          "entre": [
            "dire",
            "B"
          ],
          "texte": "Rosalie gardait un lampion « pour lui ». Élodie a lancé sa chandelle, et il a reculé. Qu'est-ce qu'un lampion et une chandelle ont en commun ?"
        },
        {
          "entre": [
            "dire",
            "A"
          ],
          "verifier": true,
          "texte": "Un lampion « pour lui », et une lampe allumée qui n'a pas suffi. Il manque quelque chose : ce qui l'a fait reculer, vraiment."
        },
        {
          "entre": [
            "A",
            "A"
          ],
          "verifier": true,
          "texte": "Deux lumières allumées, deux ampoules éclatées. On sait ce qui ne l'arrête pas. Il manque ce qui l'a fait reculer."
        },
        {
          "entre": [
            "B",
            "B"
          ],
          "verifier": true,
          "texte": "Une chandelle, un cercle sans sable. On sait ce qui l'a fait reculer. Il faudrait le comparer à ce qui ne l'a pas arrêté."
        }
      ],
      "propositions": [
        {
          "texte": "La lumière le gêne.",
          "qui": "Patrice",
          "objection": "Les lumières étaient allumées. Il les a fait péter, pis il est venu pareil."
        },
        {
          "texte": "Le courage d'Élodie.",
          "qui": "Lucie",
          "objection": "C'est pas devant elle qu'il a reculé. C'est devant ce qu'elle lui a lancé."
        },
        {
          "texte": "C'est la flamme : une vraie, pas une lampe.",
          "juste": true
        },
        {
          "texte": "La chaleur.",
          "qui": "Dominique",
          "objection": "La maison est chauffée comme un four, pis le sable tient au plafond."
        }
      ],
      "conclusion": [
        [
          "Dominique",
          "Pas la lumière : la flamme. Une ampoule, il la fait éclater. Une vraie flamme, il en fait le tour."
        ]
      ],
      "prepare": "Ce soir, chez les Martel : une vraie flamme près d'Élodie."
    },
    "r_nature": {
      "noms": {
        "A": "Ce que les adultes promettaient aux enfants",
        "B": "Ce que la peur lui fait faire"
      },
      "familles": {
        "A": [
          "menace_gagnon",
          "agathe",
          "registre_agathe"
        ],
        "B": [
          "peur_proche",
          "visages"
        ]
      },
      "comparaisons": [
        {
          "entre": [
            "A",
            "B"
          ],
          "texte": "Un père qui dit à son fils que le Bonhomme va venir. Une petite qui dit que plus elle a peur, plus il est proche. Qu'est-ce qui le fait venir ?"
        },
        {
          "entre": [
            "A",
            "A"
          ],
          "verifier": true,
          "texte": "Des adultes qui promettent le Bonhomme aux enfants. Il manque ce que ça fait, de l'autre côté : chez l'enfant."
        },
        {
          "entre": [
            "B",
            "B"
          ],
          "verifier": true,
          "texte": "Plus elle a peur, plus il est proche. Il manque d'où vient cette peur-là."
        }
      ],
      "propositions": [
        {
          "texte": "Un homme qui se déguise, et qui connaît la légende.",
          "qui": "Yvon",
          "objection": "Un homme, ça laisse des traces dans la neige. Lui, y en laisse pas. Pis un homme, ça fait pas péter les ampoules."
        },
        {
          "texte": "Il punit les enfants qui ne dorment pas.",
          "qui": "Lucie",
          "objection": "Élodie dormait pas, Mathis non plus. Des milliers d'enfants dorment pas à sept heures. Il les prend pas."
        },
        {
          "texte": "Il est fait de ce qu'on leur promet, et la peur le nourrit.",
          "juste": true
        },
        {
          "texte": "Il en veut aux familles.",
          "qui": "Dominique",
          "objection": "Les Gagnon, les Côté, les Benali, les Martel. Aucun lien, aucune chicane. Ce qui les relie, c'est les enfants qui en parlaient."
        }
      ],
      "conclusion": [
        [
          "Lucie",
          "Les parents le promettent, les enfants y croient, pis il vient. Il mange la peur. Moins ils ont peur, moins il peut."
        ],
        [
          "Dominique",
          "[i]Sans y croire.[/i] Sept heures, un sac, des enfants qui dorment pas. Ça a un nom. Le Bonhomme Sept-Heures."
        ]
      ],
      "prepare": "À 19 h : parler d'autre chose avec Élodie. Il a maintenant un nom."
    },
    "r_faible": {
      "noms": {
        "A": "Ce qui brûlait sur lui",
        "B": "Ce que le feu lui fait, et pas les coups"
      },
      "familles": {
        "A": [
          "manteau_brule",
          "pompiers"
        ],
        "B": [
          "brulure_reste",
          "photo_feu",
          "note_agathe"
        ]
      },
      "comparaisons": [
        {
          "entre": [
            "A",
            "B"
          ],
          "texte": "Le manteau qui brûle encore longtemps après. Et là, sous nos yeux : la balle s'est refermée, la brûlure, non. Qu'est-ce que ça dit ?"
        },
        {
          "entre": [
            "A",
            "A"
          ],
          "verifier": true,
          "texte": "Deux personnes, à cinquante-neuf ans de distance, disent que son manteau continue de brûler. Il faudrait le voir."
        },
        {
          "entre": [
            "B",
            "B"
          ],
          "verifier": true,
          "texte": "On l'a vu, ou c'est écrit par qui l'a vu. Il manque ce qu'on raconte de lui, pour le recouper."
        }
      ],
      "propositions": [
        {
          "texte": "Les balles le blessent ; il faut tirer plus.",
          "qui": "Dominique",
          "objection": "Il saigne du sable, pis le sable se referme. Tu peux tirer toute la nuit."
        },
        {
          "texte": "Il craint la lumière vive.",
          "qui": "Patrice",
          "objection": "Il fait péter les ampoules. C'est lui qui fait peur à la lumière."
        },
        {
          "texte": "Le feu : ce qui brûle sur lui ne se referme jamais.",
          "juste": true
        },
        {
          "texte": "L'eau bénite, comme dans les films.",
          "qui": "Yvon",
          "objection": "On a rien qui dit ça. On a un manteau qui brûle. On reste sur ce qu'on a."
        }
      ],
      "conclusion": [
        [
          "Lucie",
          "Les balles, ça referme. Le feu, non. Si on veut le finir, ça va être au feu."
        ],
        [
          "Patrice",
          "Ben on va brûler un pensionnat. Encore."
        ]
      ],
      "prepare": "À la chaufferie : remettre le brûleur en marche. +10 à la première attaque de feu."
    },
    "r_repaire": {
      "noms": {
        "A": "D'où il vient (1967, Saint-Côme)",
        "B": "Par où il passe aujourd'hui"
      },
      "familles": {
        "A": [
          "article_67",
          "papillon",
          "come",
          "sable_os"
        ],
        "B": [
          "conduite",
          "cle_chaufferie",
          "sable_nord"
        ]
      },
      "comparaisons": [
        {
          "entre": [
            "A",
            "B"
          ],
          "texte": "Saint-Côme, 1967 : trois enfants disparus, un incendie. Il y a trois semaines, la Ville rouvre la conduite de l'ancien pensionnat. Onze jours après, le premier enfant disparaît."
        },
        {
          "entre": [
            "A",
            "A"
          ],
          "verifier": true,
          "texte": "Tout ramène à Saint-Côme. Mais le pensionnat est muré depuis des années. Par où il entre ?"
        },
        {
          "entre": [
            "B",
            "B"
          ],
          "verifier": true,
          "texte": "On sait par où il passe. Il manque d'où il vient."
        }
      ],
      "propositions": [
        {
          "texte": "Dans le boisé, dans une cabane.",
          "qui": "Patrice",
          "objection": "Le sable sort d'un feu de pensionnat, pas d'une cabane."
        },
        {
          "texte": "Chez un ancien du pensionnat, qui se venge.",
          "qui": "Yvon",
          "objection": "Les anciens ont soixante-dix ans. Celui qu'on cherche monte les murs."
        },
        {
          "texte": "Sous le pensionnat Saint-Côme : il est ressorti par la conduite rouverte.",
          "juste": true
        },
        {
          "texte": "À l'école : c'est là qu'il les choisit.",
          "qui": "Dominique",
          "objection": "Il les choisit à l'école. Il les emmène ailleurs. Les six enfants du dessin sont pas dans un local de service de garde."
        }
      ],
      "conclusion": [
        [
          "Dominique",
          "Trois semaines. Le premier, c'est onze jours. Le temps de trouver le chemin. Il est sous Saint-Côme, au bout du chemin du boisé."
        ],
        [
          "Patrice",
          "Sous la chaufferie. C'est là que la conduite arrive."
        ]
      ],
      "prepare": "Le pensionnat Saint-Côme s'ouvre sur la carte, au bout du chemin du boisé."
    },
    "r_porte": {
      "noms": {
        "A": "La porte du dessin",
        "B": "Les sept coups"
      },
      "familles": {
        "A": [
          "dessin",
          "dessin_original"
        ],
        "B": [
          "cloche_ecole",
          "cloche_67",
          "horloge_dortoir",
          "sept_pile"
        ]
      },
      "comparaisons": [
        {
          "entre": [
            "A",
            "B"
          ],
          "texte": "Une porte noire avec une horloge dessus. Une cloche qui sonne sept coups quand elle devrait en sonner un. Une cloche démontée qui sonne quand même en 1967."
        },
        {
          "entre": [
            "A",
            "A"
          ],
          "verifier": true,
          "texte": "Une porte noire, une horloge dessus, les deux aiguilles en haut. Il manque ce que l'horloge veut dire."
        },
        {
          "entre": [
            "B",
            "B"
          ],
          "verifier": true,
          "texte": "Sept heures, sept coups. Il manque ce qui s'ouvre quand ça sonne."
        }
      ],
      "propositions": [
        {
          "texte": "Il vient à sept heures parce que c'est l'heure du coucher.",
          "qui": "Lucie",
          "objection": "Ça, c'est pourquoi il est né. Ça dit pas comment il passe."
        },
        {
          "texte": "Il faut arrêter toutes les horloges du quartier.",
          "qui": "Patrice",
          "objection": "La cloche de 67 était à terre, démontée. Elle a sonné pareil. On arrête rien."
        },
        {
          "texte": "Sa porte existe seulement au septième coup : sept coups, et elle s'ouvre.",
          "juste": true
        },
        {
          "texte": "La porte, c'est le dessin : il faut le brûler.",
          "qui": "Dominique",
          "objection": "Elle a dessiné ce qu'elle a vu. Le dessin, c'est un témoin. On brûle pas un témoin."
        }
      ],
      "conclusion": [
        [
          "Dominique",
          "Elle est là juste quand ça sonne. Sept coups, n'importe où. Pas besoin d'attendre sept heures."
        ],
        [
          "Yvon",
          "Si on la fait sonner nous autres, on choisit l'heure."
        ]
      ],
      "prepare": "Remonter l'horloge du dortoir avant 19 h fait descendre ; « Faire sonner sept coups » au combat."
    }
  },
  "sans_rapport": "Ces deux-là ne disent rien ensemble. Essayez autre chose.",
  "_retournement": "Le retournement (§1 bis) : une carte de ce qu'a vu Élodie (C-Ô-M-E, les vieux habits gris) avec une carte de 1967 (l'article, les trois noms). Pas une question : une phrase de Lucie, une fois.",
  "retournement": {
    "A": [
      "come",
      "habits_gris"
    ],
    "B": [
      "article_67",
      "trois_noms"
    ],
    "texte": "Six enfants derrière la porte, dont trois « avec des vieux habits gris ». Et en 1967, trois pensionnaires disparus : « aucun reste humain dans les décombres ».",
    "conclusion": [
      [
        "Lucie",
        "Il les mange pas. Il les garde. Ils sont vivants. Les trois de 67 aussi."
      ],
      [
        "Yvon",
        "On cherche pas des corps. On va chercher des enfants."
      ]
    ]
  }
};
