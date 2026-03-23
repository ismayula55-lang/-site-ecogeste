// ============================================================
// FICHIER DE CONTENU — MODIFIABLE SANS TOUCHER AU CODE
// ============================================================
// Pour modifier le site, changez uniquement les valeurs ci-dessous.
// Ne modifiez pas les noms des variables (à gauche du "=").
// ============================================================

const SITE_CONTENT = {

  // ──────────────────────────────────────────────
  // SECTION — PAGE D'ACCUEIL
  // ──────────────────────────────────────────────
  accueil: {
    titre: "Un geste, un impact pour la planète",
    sousTitre: "Des écogestes simples, illustrés et ludiques que tout le monde peut adopter.",
    // Remplacez le chemin ci-dessous par votre propre image ou vidéo
    // Pour une vidéo, utilisez un fichier .mp4 et changez heroType en "video"
    heroImage: "images/hero_ecogestes.webp",
    heroType: "image",  // "image" ou "video"
    boutonEcogestes: "Voir les écogestes",
    boutonJeux: "Jouer aux jeux",
    explication: [
      "Un écogeste, c'est un petit geste simple du quotidien qui protège notre planète.",
      "Ce site te propose de les découvrir, de t'amuser avec des jeux, et de relever des défis chaque jour.",
      "Ensemble, chaque petit geste compte !"
    ]
  },

  // ──────────────────────────────────────────────
  // SECTION — ÉCOGESTES
  // ──────────────────────────────────────────────
  ecogestes: {
    titre: "Les écogestes au quotidien",
    sousTitre: "Des petits gestes, un grand impact.",
    boutonDefi: "Découvrir les défis quotidiens",
    categories: [
      {
        nom: "🏠 À la maison",
        gestes: [
          {
            titre: "Éteindre les lumières",
            description: "Pense à éteindre la lumière quand tu quittes une pièce. C'est simple et ça économise beaucoup d'énergie.",
            icone: "<i class='fa-solid fa-lightbulb'></i>",
            explication: "L'éclairage représente environ 10 à 15 % de la facture d'électricité d'un foyer. En éteignant systématiquement les lumières dans les pièces vides, tu peux économiser jusqu'à 100 € par an. Privilégie aussi les ampoules LED, qui consomment 80 % de moins que les ampoules classiques."
          },
          {
            titre: "Baisser le chauffage",
            description: "Réduire le chauffage de 1°C permet d'économiser jusqu'à 7% d'énergie. Mets un pull !",
            icone: "<i class='fa-solid fa-temperature-low'></i>",
            explication: "Le chauffage est le premier poste de consommation d'énergie à la maison (environ 60 %). Baisser de seulement 1°C, c'est 7 % d'économie. La température idéale recommandée est de 19°C dans les pièces de vie et 17°C dans les chambres. Un bon pull et une couverture font le reste !"
          },
          {
            titre: "Débrancher les appareils",
            description: "Les appareils en veille consomment de l'énergie. Débranche-les quand tu ne les utilises pas.",
            icone: "<i class='fa-solid fa-plug-circle-xmark'></i>",
            explication: "Les appareils en veille représentent jusqu'à 10 % de ta consommation électrique, soit environ 80 € par an. Utilise des multiprises à interrupteur pour tout couper d'un geste. Les chargeurs branchés sans appareil consomment aussi de l'énergie inutilement."
          },
          {
            titre: "Fermer le robinet",
            description: "Ne laisse pas couler l'eau en te brossant les dents. Tu économises jusqu'à 12 litres par minute !",
            icone: "<i class='fa-solid fa-shower'></i>",
            explication: "Un robinet ouvert débite en moyenne 12 litres par minute. En te brossant les dents 2 fois par jour pendant 3 minutes, tu peux gaspiller 70 litres d'eau chaque jour si tu laisses couler ! Ferme le robinet pendant le brossage, le savonnage des mains ou le rasage."
          }
        ]
      },
      {
        nom: "🚲 En déplacement",
        gestes: [
          {
            titre: "Prendre le vélo",
            description: "Pour les trajets courts, enfourche ton vélo ! C'est bon pour toi et pour la planète.",
            icone: "<i class='fa-solid fa-bicycle'></i>",
            explication: "50 % des trajets en voiture font moins de 3 km. À cette distance, le vélo est souvent plus rapide ! En plus, tu fais de l'exercice et tu ne produis aucune émission de CO₂. Un vélo émet 6 g de CO₂/km contre 200 g pour une voiture."
          },
          {
            titre: "Marcher plus",
            description: "La marche, c'est zéro émission, zéro bruit. Le meilleur moyen de transport écologique.",
            icone: "<i class='fa-solid fa-person-walking'></i>",
            explication: "La marche est le mode de transport le plus écologique qui existe : 0 émission, 0 bruit, 0 déchet. L'OMS recommande 30 minutes de marche par jour pour rester en bonne santé. En marchant pour les petits trajets, tu réduis aussi la congestion urbaine."
          },
          {
            titre: "Utiliser les transports en commun",
            description: "Le bus ou le métro, c'est 10 fois moins polluant que la voiture individuelle.",
            icone: "<i class='fa-solid fa-bus'></i>",
            explication: "Un passager de bus émet environ 68 g de CO₂/km, contre 200 g/km en voiture solo. Le métro est encore mieux avec seulement 3 g de CO₂/km. Si chaque automobiliste prenait les transports en commun un jour par semaine, les émissions de CO₂ baisseraient de 20 %."
          },
          {
            titre: "Covoiturer",
            description: "Partage ta voiture avec d'autres : moins de voitures, moins de pollution, plus de convivialité.",
            icone: "<i class='fa-solid fa-car-side'></i>",
            explication: "En France, le taux moyen d'occupation d'une voiture est de 1,1 personne. Avec 3 passagers, tu divises par 3 les émissions par personne, les frais d'essence et les embouteillages. En plus, c'est l'occasion de rencontrer des gens et de rendre le trajet plus agréable !"
          }
        ]
      },
      {
        nom: "🌍 Au quotidien",
        gestes: [
          {
            titre: "Trier ses déchets",
            description: "Le tri permet de recycler. Sépare le verre, le papier, le plastique et les déchets organiques.",
            icone: "<i class='fa-solid fa-recycle'></i>",
            explication: "Le recyclage permet d'économiser des matières premières et de l'énergie. Par exemple, recycler 1 tonne de papier sauve 17 arbres et économise 26 000 litres d'eau. En France, chaque personne produit environ 580 kg de déchets par an. Le tri est la première étape pour réduire ce chiffre."
          },
          {
            titre: "Utiliser un sac réutilisable",
            description: "Refuse les sacs plastiques au magasin et apporte ton propre sac. Un geste simple et efficace.",
            icone: "<i class='fa-solid fa-bag-shopping'></i>",
            explication: "Un sac plastique met 400 ans à se décomposer et finit souvent dans les océans. Chaque année, 8 millions de tonnes de plastique sont déversées dans les mers. Un sac réutilisable en tissu peut remplacer plus de 700 sacs plastiques au cours de sa vie."
          },
          {
            titre: "Manger local et de saison",
            description: "Les fruits et légumes locaux voyagent moins et ont meilleur goût. Découvre le marché près de chez toi.",
            icone: "<i class='fa-solid fa-carrot'></i>",
            explication: "Un fruit importé par avion génère 10 à 20 fois plus de CO₂ qu'un fruit local de saison. Manger local, c'est aussi soutenir les agriculteurs de ta région, découvrir des variétés oubliées et profiter de produits plus frais et plus savoureux. Consulte un calendrier de saison !"
          },
          {
            titre: "Réduire le gaspillage alimentaire",
            description: "Planifie tes repas et congèle les restes. Chaque aliment jeté gaspille de l'eau et de l'énergie.",
            icone: "<i class='fa-solid fa-utensils'></i>",
            explication: "En France, chaque personne jette environ 30 kg de nourriture par an, dont 7 kg encore emballés. Le gaspillage alimentaire représente 10 % des émissions mondiales de gaz à effet de serre. Astuce : fais une liste de courses, vérifie les dates de péremption et congèle les restes."
          },
          {
            titre: "Composter ses déchets",
            description: "Les épluchures, le marc de café, les coquilles d'œufs… Tout ça peut devenir de l'engrais naturel grâce au compost.",
            icone: "<i class='fa-solid fa-seedling'></i>",
            explication: "30 % de nos poubelles sont des déchets organiques compostables. Le compost enrichit naturellement la terre sans produits chimiques. Tu peux composter en jardin, en bac sur un balcon, ou même avec un lombricomposteur en appartement. C'est gratuit et ça sent bon la terre !"
          },
          {
            titre: "Emporter sa gourde",
            description: "Une gourde réutilisable, c'est des centaines de bouteilles plastiques évitées chaque année. Remplis-la au robinet !",
            icone: "<i class='fa-solid fa-bottle-water'></i>",
            explication: "En France, 25 millions de bouteilles plastiques sont jetées chaque jour, et seulement 49 % sont recyclées. L'eau du robinet est 300 fois moins chère que l'eau en bouteille et coûte en moyenne 0,003 € le litre. Une gourde en inox dure des années et se nettoie facilement."
          },
          {
            titre: "Acheter d'occasion",
            description: "Vêtements, meubles, livres… La seconde main donne une deuxième vie aux objets et réduit la production de déchets.",
            icone: "<i class='fa-solid fa-tags'></i>",
            explication: "L'industrie textile est la 2e industrie la plus polluante au monde. Acheter un vêtement d'occasion, c'est éviter la production d'un vêtement neuf qui nécessite 2 700 litres d'eau (un t-shirt en coton). Visite les friperies, les vide-greniers ou les sites de revente en ligne !"
          },
          {
            titre: "Limiter le numérique",
            description: "Supprime tes vieux mails, réduis le streaming en HD et éteins ta box la nuit. Le numérique aussi pollue !",
            icone: "<i class='fa-solid fa-mobile-screen'></i>",
            explication: "Le numérique représente 4 % des émissions mondiales de CO₂, autant que le transport aérien. Un email avec pièce jointe émet 19 g de CO₂. Le streaming vidéo représente 60 % du trafic internet mondial. Éteins ta box la nuit (jusqu'à 30 € d'économie/an) et nettoie ta boîte mail."
          },
          {
            titre: "Réduire le papier",
            description: "Imprime recto-verso, passe aux factures numériques et réutilise les feuilles de brouillon. Chaque feuille compte.",
            icone: "<i class='fa-solid fa-file-lines'></i>",
            explication: "La production de papier est très gourmande en eau (500 litres pour 1 kg de papier) et en énergie. Chaque Français consomme en moyenne 136 kg de papier par an. Imprime en recto-verso, opte pour les factures dématérialisées et utilise des applications de prise de notes."
          },
          {
            titre: "Fabriquer ses produits ménagers",
            description: "Vinaigre blanc, bicarbonate, savon de Marseille : trois ingrédients suffisent pour nettoyer toute la maison sans polluer.",
            icone: "<i class='fa-solid fa-broom'></i>",
            explication: "Les produits ménagers industriels contiennent des substances chimiques nocives pour l'environnement et la santé. Avec du vinaigre blanc (1 €/L), du bicarbonate de soude et du savon de Marseille, tu peux tout nettoyer. C'est écologique, économique et très efficace !"
          }
        ]
      }
    ]
  },

  // ──────────────────────────────────────────────
  // SECTION — DÉFI DU JOUR
  // ──────────────────────────────────────────────
  defi: {
    titre: "Ton défi du jour",
    sousTitre: "Un petit geste, un grand pas pour la planète.",
    boutonRelever: "Je relève le défi",
    boutonSuivant: "Défi suivant →",
    messageReussite: "Bonne journée éco-responsable !",
    // Liste des défis — modifiable : ajoutez, supprimez ou changez l'ordre
    defis: [
      {
        texte: "Aujourd'hui, éteins une lumière inutile dans ta maison ou ton bureau.",
        image: "images/defi_lumiere.webp",
        mediaType: "image",
        compteur: "127 personnes ont déjà relevé ce défi aujourd'hui."
      },
      {
        texte: "Prends une douche de 5 minutes maximum au lieu de 10. Tu économiseras 60 litres d'eau !",
        image: "images/galerie_jardin.webp",
        mediaType: "image",
        compteur: "93 personnes ont déjà relevé ce défi aujourd'hui."
      },
      {
        texte: "Débranche un appareil en veille que tu n'utilises pas (chargeur, box, TV…).",
        image: "images/defi_lumiere.webp",
        mediaType: "image",
        compteur: "154 personnes ont déjà relevé ce défi aujourd'hui."
      },
      {
        texte: "Fais un trajet à pied ou à vélo au lieu de prendre la voiture.",
        image: "images/galerie_velo.webp",
        mediaType: "image",
        compteur: "81 personnes ont déjà relevé ce défi aujourd'hui."
      },
      {
        texte: "Trie correctement tes déchets aujourd'hui : verre, plastique, papier séparés.",
        image: "images/galerie_recyclage.webp",
        mediaType: "image",
        compteur: "112 personnes ont déjà relevé ce défi aujourd'hui."
      },
      {
        texte: "Supprime 20 vieux mails ou désabonne-toi d'une newsletter inutile.",
        image: "images/hero_ecogestes.webp",
        mediaType: "image",
        compteur: "67 personnes ont déjà relevé ce défi aujourd'hui."
      }
    ]
  },

  // ──────────────────────────────────────────────
  // SECTION — PETITS JEUX
  // ──────────────────────────────────────────────
  jeux: {
    titre: "Petits jeux",

    // ── Bloc Quiz écogestes ──
    quiz: {
      titre: "Teste tes connaissances",
      sousTitre: "Réponds à ces questions sur les écogestes.",
      questions: [
        {
          question: "Combien de litres d'eau gaspille-t-on en laissant couler le robinet pendant le brossage des dents ?",
          reponses: ["1 litre", "12 litres", "50 litres"],
          correcte: 1  // index de la bonne réponse (commence à 0)
        },
        {
          question: "Quel appareil consomme le plus d'énergie en veille à la maison ?",
          reponses: ["Le réfrigérateur", "La box internet", "Le grille-pain"],
          correcte: 1
        },
        {
          question: "Quel moyen de transport émet le moins de CO₂ pour un trajet de 5 km ?",
          reponses: ["La voiture", "Le vélo", "Le scooter"],
          correcte: 1
        },
        {
          question: "Que signifie le logo « Triman » sur un emballage ?",
          reponses: ["Produit bio", "Produit recyclable à trier", "Produit fabriqué en France"],
          correcte: 1
        },
        {
          question: "De combien baisser le chauffage pour économiser 7% d'énergie ?",
          reponses: ["3°C", "1°C", "5°C"],
          correcte: 1
        }
      ],
      messageBravo: "Bravo !",
      messageEssaie: "Essaie encore !",
      messageResultat: (score, total) => `Tu as bien répondu à ${score} questions sur ${total}.`,
      boutonRecommencer: "Recommencer"
    },

    // ── Bloc Jeu du Tri Sélectif ──
    tri: {
      titre: "Le bon bac !",
      sousTitre: "Mets chaque déchet dans la poubelle correspondante.",
      // Les poubelles disponibles
      poubelles: [
        { id: "recyclage", nom: "Recyclage (Jaune)", couleur: "#f1c40f", icone: "♻️" },
        { id: "verre", nom: "Verre (Vert)", couleur: "#2ecc71", icone: "🍾" },
        { id: "compost", nom: "Compost (Marron)", couleur: "#8e44ad", icone: "🍂" },
        { id: "ordures", nom: "Ordures (Gris)", couleur: "#7f8c8d", icone: "🗑️" }
      ],
      // Les objets à trier avec leur poubelle cible
      objets: [
        { nom: "Bouteille en plastique", icone: "🧴", cible: "recyclage" },
        { nom: "Bocal en verre", icone: "🫙", cible: "verre" },
        { nom: "Trognon de pomme", icone: "🍎", cible: "compost" },
        { nom: "Boîte de conserve", icone: "🥫", cible: "recyclage" },
        { nom: "Carton de pizza sali", icone: "🍕", cible: "ordures" },
        { nom: "Épluchures de carottes", icone: "🥕", cible: "compost" },
        { nom: "Bouteille de vin", icone: "🍷", cible: "verre" },
        { nom: "Mouchoir usagé", icone: "🤧", cible: "ordures" },
        { nom: "Brique de lait", icone: "🥛", cible: "recyclage" },
        { nom: "Sachet de thé", icone: "🍵", cible: "compost" }
      ],
      messageBravo: "Superbe tri !",
      messageEssaie: "Oups, ce n'est pas la bonne poubelle.",
      messageResultat: (score, total) => `T'as trié correctement ${score} déchets sur ${total}.`,
      boutonRecommencer: "Jouer à nouveau"
    },

    // ── Bloc Memory des écogestes ──
    memory: {
      titre: "Memory des écogestes",
      sousTitre: "Retrouve les paires d'écogestes.",
      // Chaque paire : une icône/image et un texte correspondant
      paires: [
        { icone: "💡", texte: "Éteindre la lumière" },
        { icone: "🚿", texte: "Fermer le robinet" },
        { icone: "♻️", texte: "Trier ses déchets" },
        { icone: "🚴", texte: "Prendre le vélo" }
      ],
      messageVictoire: "Bravo, tu as terminé le Memory !",
      boutonRecommencer: "Recommencer"
    }
  },

  // ──────────────────────────────────────────────
  // SECTION — RESSOURCES & MES GESTES
  // ──────────────────────────────────────────────
  ressources: {
    titre: "Mes écogestes & ressources",
    sousTitre: "Note ici les gestes que tu veux adopter ou que tu fais déjà.",
    labelTextarea: "Mes écogestes",
    placeholderTextarea: "Écris ici les écogestes que tu pratiques ou que tu veux essayer...",
    boutonEnregistrer: "Enregistrer mes gestes",
    boutonPartager: "Partager mes gestes",
    boutonVoirRessources: "Voir mes ressources",
    messagePartage: "Voici mes écogestes pour la planète ! 🌍",
    liensUtiles: [
      { 
        nom: "ADEME", 
        url: "https://www.ademe.fr/", 
        description: "L'Agence de transition écologique. Guides pratiques et infos." 
      },
      { 
        nom: "Zero Waste France", 
        url: "https://www.zerowastefrance.org/", 
        description: "Association citoyenne pour la réduction des déchets." 
      },
      { 
        nom: "Nos Gestes Climat", 
        url: "https://nosgestesclimat.fr/", 
        description: "Découvrez votre empreinte carbone et comment la réduire." 
      }
    ],
    // FEATURE : Bilan d'impact express
    bilan: {
      titre: "Ton bilan écolo express",
      sousTitre: "Coche les gestes que tu fais déjà pour découvrir ton niveau :",
      gestes: [
        "Je trie toujours mes déchets à la maison ♻️",
        "Je me déplace à vélo ou à pied (petits trajets) 🚲",
        "Je limite le gaspillage alimentaire 🍽️",
        "J'éteins systématiquement les appareils en veille 🔌",
        "J'utilise une gourde plutôt que du plastique 🧴",
        "Je prends des douches courtes de moins de 5 min 🚿"
      ],
      // Niveaux selon le nombre de cases cochées
      niveaux: [
        { max: 2, texte: "Graine d'écolo 🌱 — C'est un bon début, continue !", couleur: "#f39c12" },
        { max: 5, texte: "Jeune pousse 🌿 — Tu es sur la bonne voie, bravo !", couleur: "#27ae60" },
        { max: 6, texte: "Arbre centenaire 🌳 — Un vrai modèle pour la planète !", couleur: "#1e8449" }
      ]
    },
    galerieTitre: "Inspirations de traditions écologiques Africaines",
    // Galerie de 6 images africaines avec explications écolos (Images réelles via LoremFlickr)
    galerie: [
      { 
        src: "https://loremflickr.com/600/400/africa,market?lock=1", 
        alt: "Marché traditionnel avec paniers",
        titre: "Le Vrac Ancestral",
        explication: "Dans les marchés traditionnels africains, l'achat en vrac est naturel. Les paniers tressés à la main et les calebasses remplacent efficacement les plastiques à usage unique."
      },
      { 
        src: "https://loremflickr.com/600/400/africa,village?lock=2", 
        alt: "Villages en terre crue",
        titre: "Éco-construction",
        explication: "L'architecture en terre crue (banco) est écologique et parfaitement adaptée au climat chaud. Elle offre une isolation thermique remarquable sans requérir aucune climatisation."
      },
      { 
        src: "https://loremflickr.com/600/400/africa,fabric?lock=3", 
        alt: "Tissus artisanaux colorés",
        titre: "Mode Durable",
        explication: "La teinture naturelle et le tissage artisanal (Bogolan, Kenté, Faso Dan Fani) constituent des alternatives éthiques et durables face à la fast-fashion industrielle très polluante."
      },
      { 
        src: "https://loremflickr.com/600/400/africa,agriculture?lock=4", 
        alt: "Agriculture traditionnelle",
        titre: "Agroécologie",
        explication: "Les méthodes agricoles traditionnelles africaines, comme les techniques de demi-lunes ou le zaï, préservent les ressources en eau et restaurent naturellement les terres arides."
      },
      { 
        src: "https://loremflickr.com/600/400/africa,artisan?lock=5", 
        alt: "Objets recyclés et artisanat",
        titre: "L'Art de la Récupération",
        explication: "Rien ne se perd, tout se transforme ! L'artisanat local excelle dans le surcyclage (upcycling), métamorphosant ferrailles et vieux pneus en mobiliers et objets du quotidien."
      },
      { 
        src: "https://loremflickr.com/600/400/africa,cooking?lock=6", 
        alt: "Préparation d'un repas",
        titre: "Cuisine Économe",
        explication: "L'utilisation de foyers améliorés en terre et la conservation des aliments sans électricité (séchage au soleil, salaison) limitent massivement la consommation énergétique."
      }
    ]
  },

  // ──────────────────────────────────────────────
  // SECTION — À PROPOS / CRÉDITS
  // ──────────────────────────────────────────────
  apropos: {
    titre: "À propos",
    sousTitre: "Comment utiliser ce site et d'où viennent les conseils.",
    paragraphes: [
      "Ce site a été créé pour sensibiliser le plus grand nombre aux écogestes : de petits gestes simples du quotidien qui, mis bout à bout, ont un vrai impact positif sur notre planète.",
      "Les conseils présentés ici sont inspirés de recommandations publiques de sensibilisation environnementale, provenant d'organismes reconnus et de bonnes pratiques validées par des experts.",
      "N'hésite pas à partager ce site autour de toi et à relever les défis chaque jour. Ensemble, on peut faire la différence !"
    ],
    boutonAccueil: "Retourner à l'accueil"
  },

  // ──────────────────────────────────────────────
  // NAVIGATION
  // ──────────────────────────────────────────────
  navigation: [
    { id: "accueil", label: "Accueil" },
    { id: "ecogestes", label: "Écogestes" },
    { id: "defi", label: "Défi du jour" },
    { id: "jeux", label: "Petits jeux" },
    { id: "ressources", label: "Ressources" },
    { id: "apropos", label: "À propos" }
  ],

  // ──────────────────────────────────────────────
  // BASE DE DONNÉES (SUPABASE)
  // ──────────────────────────────────────────────
  supabase: {
    // Si vous souhaitez héberger vos notes cloud, créez un projet Supabase (gratuit)
    // Remplissez 'url' avec votre Project URL, et 'key' avec votre anon public key.
    // Sinon, laissez vide pour utiliser la mémoire locale du navigateur (Offline).
    url: "https://izseehcabvrarxbjfhve.supabase.co", 
    key: "sb_publishable_5WzhtIBc6S_wtUhSu184Jg_u35wMPXH"
  }
};
