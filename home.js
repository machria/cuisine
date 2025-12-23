const CATEGORY_META = {
    all: { title: "Toutes les recettes", accent: "#d76f52" },
    entrees: { title: "Entrées", accent: "#8fb8a8" },
    plats: { title: "Plats", accent: "#d76f52" },
    desserts: { title: "Desserts", accent: "#c39bd3" }
};

const RECIPES = [
    {
        id: "entree-bruschetta",
        category: "entrees",
        title: "Bruschetta tomate & basilic",
        description: "Une entrée express, fraîche et parfaite en été.",
        image: "https://picsum.photos/seed/bruschetta/800/600",
        time: "10 min",
        servings: "4 tartines",
        difficulty: "Très facile",
        tags: ["rapide", "sans cuisson"],
        ingredients: ["Pain", "Tomates", "Basilic", "Huile d'olive", "Ail", "Sel", "Poivre"],
        steps: [
            "Toaster le pain.",
            "Couper les tomates, ajouter le basilic et l'huile d'olive.",
            "Frotter l'ail sur le pain, ajouter la garniture et assaisonner."
        ],
        tips: "Choisis des tomates bien mûres et un bon pain de campagne.",
        variant: "Ajoute de la mozzarella ou burrata en fin de montage.",
        tiktokQuery: "bruschetta tomate basilic"
    },
    {
        id: "entree-houmous-minute",
        category: "entrees",
        title: "Houmous minute",
        description: "Crémeux, prêt en 5 minutes, parfait avec des crudités.",
        image: "https://picsum.photos/seed/houmous/800/600",
        time: "5 min",
        servings: "1 bol",
        difficulty: "Facile",
        tags: ["mixeur", "rapide"],
        ingredients: ["Pois chiches", "Tahini", "Citron", "Ail", "Cumin", "Huile d'olive", "Sel"],
        steps: [
            "Mixer tous les ingrédients jusqu'à texture lisse.",
            "Goûter, ajuster le citron, le sel et le cumin.",
            "Servir avec un filet d'huile et du paprika."
        ],
        tips: "Garde un peu d'eau des pois chiches pour ajuster la texture.",
        variant: "Ajoute du piment ou des poivrons rôtis mixés.",
        tiktokQuery: "houmous rapide"
    },
    {
        id: "plat-pates-creme",
        category: "plats",
        title: "Pâtes crémeuses à l'ail",
        description: "Onctueuses, simples, et prêtes en un rien de temps.",
        image: "https://picsum.photos/seed/pates-cremeuses/800/600",
        time: "20 min",
        servings: "2 personnes",
        difficulty: "Facile",
        tags: ["comfort food"],
        ingredients: ["Pâtes", "Crème", "Ail", "Parmesan", "Sel", "Poivre"],
        steps: [
            "Cuire les pâtes al dente.",
            "Faire revenir l'ail, ajouter la crème.",
            "Mélanger avec les pâtes, ajouter le parmesan, assaisonner."
        ],
        tips: "Garde un peu d'eau de cuisson pour lier la sauce.",
        variant: "Ajoute des épinards ou des champignons poêlés.",
        tiktokQuery: "pates creme ail"
    },
    {
        id: "plat-poulet-citron",
        category: "plats",
        title: "Poulet rôti citron & herbes",
        description: "Poulet croustillant, parfumé au citron et au thym.",
        image: "https://picsum.photos/seed/poulet-citron/800/600",
        time: "35 min",
        servings: "3-4 personnes",
        difficulty: "Facile",
        tags: ["four", "meal prep"],
        ingredients: ["Poulet", "Citron", "Thym", "Ail", "Huile d'olive", "Sel", "Poivre"],
        steps: [
            "Préchauffer le four à 200°C.",
            "Masser le poulet avec huile, citron, ail, thym.",
            "Cuire 30-35 min en arrosant à mi-cuisson."
        ],
        tips: "Laisse reposer 5 minutes après cuisson pour garder le jus.",
        variant: "Ajoute du romarin ou des pommes de terre en dessous.",
        tiktokQuery: "poulet citron thym"
    },
    {
        id: "dessert-choco-mug",
        category: "desserts",
        title: "Mug cake chocolat",
        description: "Le dessert minute quand tu veux du chocolat tout de suite.",
        image: "https://picsum.photos/seed/mugcake-chocolat/800/600",
        time: "5 min",
        servings: "1 personne",
        difficulty: "Très facile",
        tags: ["rapide"],
        ingredients: ["Farine", "Sucre", "Cacao", "Lait", "Huile", "Levure"],
        steps: [
            "Mélanger les ingrédients dans une tasse.",
            "Cuire ~1 min au micro-ondes (selon puissance).",
            "Laisser tiédir 1 minute et déguster."
        ],
        tips: "Ne sur-cuisez pas : le centre peut rester très légèrement fondant.",
        variant: "Ajoute des pépites de chocolat ou une cuillère de pâte à tartiner.",
        tiktokQuery: "mug cake chocolat"
    },
    {
        id: "dessert-tiramisu-express",
        category: "desserts",
        title: "Tiramisu express sans oeuf",
        description: "Un tiramisu léger, monté en 15 minutes.",
        image: "https://picsum.photos/seed/tiramisu-express/800/600",
        time: "15 min",
        servings: "4 verrines",
        difficulty: "Facile",
        tags: ["sans cuisson"],
        ingredients: ["Mascarpone", "Crème fouettée", "Café", "Biscuits cuillère", "Cacao"],
        steps: [
            "Mélanger mascarpone et crème fouettée.",
            "Tremper rapidement les biscuits dans le café.",
            "Monter en couches, saupoudrer de cacao et réserver au frais."
        ],
        tips: "Utilise un café bien corsé pour renforcer le goût.",
        variant: "Version fruits rouges : ajoute une couche de coulis entre les biscuits.",
        tiktokQuery: "tiramisu express sans oeuf"
    },
    {
        id: "entree-bricks-kefta-sans-oignon",
        category: "entrees",
        title: "Bricks kefta sans oignon",
        description: "Bricks croustillantes à la viande épicée, sans oignon pour rester légères.",
        image: "https://picsum.photos/seed/bricks-kefta/800/600",
        time: "25 min",
        servings: "8 bricks",
        difficulty: "Facile",
        tags: ["ramadan", "sans oignon", "croustillant"],
        ingredients: ["Feuilles de brick", "Viande hachée", "Ail", "Persil", "Coriandre moulue", "Cumin", "Paprika", "Fromage râpé", "Oeuf", "Sel", "Poivre", "Huile pour cuisson"],
        steps: [
            "Faire revenir la viande avec ail et épices jusqu'à cuisson.",
            "Hors du feu, ajouter persil, fromage et oeuf battu pour lier.",
            "Garnir chaque feuille, plier en triangles puis dorer à la poêle ou à l'airfryer."
        ],
        tips: "Laisse tiédir la farce avant de garnir pour ne pas percer la feuille.",
        variant: "Ajoute un petit morceau de fromage ou des olives hachées avant de fermer.",
        tiktokQuery: "brick kefta sans oignon"
    },
    {
        id: "dessert-charlotte-fraises",
        category: "desserts",
        title: "Charlotte aux fraises",
        description: "Un classique léger avec biscuits cuillère et mousse aux fraises.",
        image: "https://picsum.photos/seed/charlotte-fraises/800/600",
        time: "30 min + repos",
        servings: "6-8 parts",
        difficulty: "Moyen",
        tags: ["sans cuisson", "fruits"],
        ingredients: ["Biscuits cuillère", "Fraises", "Mascarpone", "Crème liquide", "Sucre", "Jus de citron", "Gélatine ou agar-agar (option)"],
        steps: [
            "Tapisser un moule de biscuits trempés rapidement dans un sirop ou jus.",
            "Mixer une partie des fraises, mélanger au mascarpone et à la crème fouettée (avec gélatine si besoin).",
            "Monter en couches fraises/crème, couvrir et laisser prendre au frais au moins 3 h."
        ],
        tips: "Choisis des fraises bien mûres pour un goût intense.",
        variant: "Version fruits rouges : ajoute framboises et myrtilles dans la garniture.",
        tiktokQuery: "charlotte aux fraises facile"
    },
    {
        id: "dessert-msemens",
        category: "desserts",
        title: "Msemens",
        description: "Crêpes feuilletées marocaines, crousti-fondantes.",
        image: "https://picsum.photos/seed/msemens/800/600",
        time: "40 min",
        servings: "8-10 pièces",
        difficulty: "Intermédiaire",
        tags: ["semoule", "feuilletage"],
        ingredients: ["Semoule fine", "Farine", "Sel", "Levure boulangère", "Eau tiède", "Huile + beurre fondu pour le pliage"],
        steps: [
            "Pétrir semoule, farine, sel, levure et eau jusqu'à une pâte souple.",
            "Former des boules, laisser reposer puis huiler le plan de travail.",
            "Étaler finement, plier en carré et cuire chaque msemmen dans une poêle bien chaude."
        ],
        tips: "Huile bien tes mains pour obtenir un beau feuilletage.",
        variant: "Version sucrée : nappe de miel fondu et beurre à la sortie de cuisson.",
        tiktokQuery: "msemen recette facile"
    },
    {
        id: "dessert-beghrir",
        category: "desserts",
        title: "Beghrir mille trous",
        description: "Crêpes mille trous moelleuses, parfaites avec miel et beurre.",
        image: "https://picsum.photos/seed/beghrir/800/600",
        time: "30 min",
        servings: "12 pièces",
        difficulty: "Facile",
        tags: ["mille trous", "semoule"],
        ingredients: ["Semoule fine", "Farine", "Levure boulangère", "Levure chimique", "Sucre", "Sel", "Eau tiède"],
        steps: [
            "Mixer ou fouetter tous les ingrédients jusqu'à une pâte lisse.",
            "Laisser buller 15-20 min.",
            "Cuire chaque beghrir sur une seule face dans une poêle chaude jusqu'à apparition des trous."
        ],
        tips: "Ne graisse pas la poêle pour garder les trous bien ouverts.",
        variant: "Ajoute une pincée de fleur d'oranger dans la pâte.",
        tiktokQuery: "beghrir mille trous"
    },
    {
        id: "dessert-gateau-citron",
        category: "desserts",
        title: "Gâteau au citron",
        description: "Moelleux et acidulé, avec un glaçage citron facultatif.",
        image: "https://picsum.photos/seed/gateau-citron/800/600",
        time: "45 min",
        servings: "8 parts",
        difficulty: "Facile",
        tags: ["moelleux", "citron"],
        ingredients: ["Oeufs", "Sucre", "Beurre fondu", "Farine", "Levure chimique", "Yaourt ou lait", "Citron (zeste et jus)"],
        steps: [
            "Fouetter oeufs et sucre, ajouter beurre, yaourt, zeste et jus.",
            "Incorporer farine et levure, verser dans un moule beurré.",
            "Cuire 30-35 min à 180°C, laisser tiédir avant glaçage si souhaité."
        ],
        tips: "Ne zeste que la partie jaune du citron pour éviter l'amertume.",
        variant: "Ajoute des graines de pavot pour une touche craquante.",
        tiktokQuery: "gateau citron moelleux"
    },
    {
        id: "dessert-gateau-chocolat",
        category: "desserts",
        title: "Gâteau au chocolat",
        description: "Classique fondant, simple à faire et très chocolaté.",
        image: "https://picsum.photos/seed/gateau-chocolat/800/600",
        time: "35 min",
        servings: "8 parts",
        difficulty: "Facile",
        tags: ["chocolat"],
        ingredients: ["Chocolat noir", "Beurre", "Oeufs", "Sucre", "Farine", "Levure chimique", "Crème ou lait"],
        steps: [
            "Faire fondre chocolat et beurre.",
            "Fouetter oeufs et sucre, ajouter le mélange chocolat puis farine et levure.",
            "Cuire 20-25 min à 180°C pour un coeur moelleux."
        ],
        tips: "Ne surcuits pas pour garder le fondant au centre.",
        variant: "Ajoute des noix ou pépites pour du croquant.",
        tiktokQuery: "gateau chocolat fondant"
    },
    {
        id: "dessert-gateau-pommes",
        category: "desserts",
        title: "Gâteau aux pommes",
        description: "Gâteau moelleux garni de pommes fondantes.",
        image: "https://picsum.photos/seed/gateau-pommes/800/600",
        time: "50 min",
        servings: "8 parts",
        difficulty: "Facile",
        tags: ["pomme", "moelleux"],
        ingredients: ["Pommes", "Oeufs", "Sucre", "Beurre fondu", "Farine", "Levure chimique", "Lait", "Cannelle (option)"],
        steps: [
            "Fouetter oeufs et sucre, ajouter beurre et lait.",
            "Incorporer farine, levure et cannelle puis ajouter les pommes en lamelles.",
            "Verser dans un moule beurré et cuire 35-40 min à 180°C."
        ],
        tips: "Utilise des pommes acidulées pour l'équilibre sucré.",
        variant: "Parsemer d'amandes effilées avant cuisson pour du croquant.",
        tiktokQuery: "gateau aux pommes facile"
    },
    {
        id: "dessert-tarte-pommes",
        category: "desserts",
        title: "Tarte aux pommes",
        description: "Fine tarte brillante à la compote et pommes fondantes.",
        image: "https://picsum.photos/seed/tarte-pommes/800/600",
        time: "50 min",
        servings: "6 parts",
        difficulty: "Facile",
        tags: ["pomme", "pâte feuilletée"],
        ingredients: ["Pâte feuilletée ou brisée", "Compote de pommes", "Pommes", "Beurre", "Sucre", "Cannelle (option)"],
        steps: [
            "Foncer la pâte dans un moule et piquer.",
            "Étaler la compote, disposer les fines lamelles de pommes.",
            "Parsemer de beurre et sucre puis cuire 30-35 min à 190°C."
        ],
        tips: "Badigeonne de confiture d'abricot chaude pour une belle brillance.",
        variant: "Ajoute une pointe de vanille dans la compote.",
        tiktokQuery: "tarte aux pommes maison"
    },
    {
        id: "dessert-crumble-pommes",
        category: "desserts",
        title: "Crumble aux pommes",
        description: "Pommes fondantes et crumble croustillant doré.",
        image: "https://picsum.photos/seed/crumble-pommes/800/600",
        time: "40 min",
        servings: "6 parts",
        difficulty: "Facile",
        tags: ["pomme", "croustillant"],
        ingredients: ["Pommes", "Beurre", "Sucre", "Farine", "Poudre d'amande", "Cannelle", "Citron"],
        steps: [
            "Couper les pommes, les citronner et les mêler à un peu de sucre et cannelle.",
            "Sabler farine, sucre, beurre et poudre d'amande pour former le crumble.",
            "Mettre les pommes dans un plat, couvrir de crumble et cuire 25-30 min à 180°C."
        ],
        tips: "Place les pommes en petits morceaux pour une cuisson homogène.",
        variant: "Ajoute des fruits rouges surgelés sous le crumble.",
        tiktokQuery: "crumble pommes facile"
    },
    {
        id: "dessert-harcha",
        category: "desserts",
        title: "Harcha",
        description: "Galettes de semoule dorées, parfaites avec miel et beurre.",
        image: "https://picsum.photos/seed/harcha/800/600",
        time: "25 min",
        servings: "6 galettes",
        difficulty: "Facile",
        tags: ["semoule", "poêle"],
        ingredients: ["Semoule moyenne", "Beurre fondu", "Lait ou babeurre", "Sucre", "Levure chimique", "Sel"],
        steps: [
            "Mélanger semoule, sucre, sel et levure avec beurre fondu.",
            "Ajouter lait petit à petit pour obtenir une pâte souple qui se tient.",
            "Former des disques et cuire dans une poêle chaude sans trop colorer."
        ],
        tips: "Ne trop pétrit pas pour garder une texture sableuse.",
        variant: "Ajoute des graines de nigelle ou d'anis dans la pâte.",
        tiktokQuery: "harcha semoule"
    },
    {
        id: "dessert-tiramisu-speculoos",
        category: "desserts",
        title: "Tiramisu Speculoos",
        description: "Version gourmande au biscuit caramélisé et mascarpone.",
        image: "https://picsum.photos/seed/tiramisu-speculoos/800/600",
        time: "20 min + repos",
        servings: "6 verrines",
        difficulty: "Facile",
        tags: ["sans cuisson", "speculoos"],
        ingredients: ["Mascarpone", "Crème liquide", "Sucre", "Biscuits Speculoos", "Café ou chocolat chaud", "Cacao"],
        steps: [
            "Fouetter mascarpone, crème et sucre jusqu'à crème aérienne.",
            "Tremper rapidement les biscuits dans café ou chocolat.",
            "Alterner couches de biscuits et de crème, saupoudrer de cacao et réserver au frais."
        ],
        tips: "Ne trempe pas trop les biscuits pour garder du maintien.",
        variant: "Ajoute une couche de pommes caramélisées pour un effet tatin.",
        tiktokQuery: "tiramisu speculoos"
    },
    {
        id: "dessert-tiramisu-cafe",
        category: "desserts",
        title: "Tiramisu café classique",
        description: "Le grand classique italien au café corsé et cacao.",
        image: "https://picsum.photos/seed/tiramisu-cafe/800/600",
        time: "25 min + repos",
        servings: "6 parts",
        difficulty: "Facile",
        tags: ["sans cuisson"],
        ingredients: ["Mascarpone", "Oeufs", "Sucre", "Biscuits cuillère", "Café fort", "Cacao"],
        steps: [
            "Fouetter jaunes et sucre, ajouter mascarpone, puis incorporer les blancs montés en neige.",
            "Tremper rapidement les biscuits dans le café.",
            "Monter en couches dans un plat, couvrir de cacao et laisser au frais 3 h."
        ],
        tips: "Utilise un café bien froid pour ne pas faire fondre les biscuits.",
        variant: "Ajoute un trait d'amaretto ou de vanille dans la crème.",
        tiktokQuery: "tiramisu cafe recette"
    },
    {
        id: "dessert-tarte-crumble",
        category: "desserts",
        title: "Tarte crumble",
        description: "Base de tarte sablée recouverte d'un crumble croustillant.",
        image: "https://picsum.photos/seed/tarte-crumble/800/600",
        time: "55 min",
        servings: "8 parts",
        difficulty: "Intermédiaire",
        tags: ["croustillant"],
        ingredients: ["Pâte sablée", "Compote ou fruits", "Farine", "Beurre", "Sucre", "Poudre d'amande"],
        steps: [
            "Foncer un moule avec la pâte sablée, précuire 10 min à blanc.",
            "Garnir de compote ou de fruits (pommes, fruits rouges).",
            "Recouvrir d'un crumble sablé puis cuire 25-30 min jusqu'à dorure."
        ],
        tips: "Précuire la pâte permet d'avoir un fond qui reste croustillant.",
        variant: "Remplace la compote par une crème d'amande pour une frangipane express.",
        tiktokQuery: "tarte crumble facile"
    },
    {
        id: "dessert-fondant-chocolat",
        category: "desserts",
        title: "Fondant au chocolat",
        description: "Coeur coulant garanti si tu surveilles la cuisson.",
        image: "https://picsum.photos/seed/fondant-chocolat/800/600",
        time: "20 min",
        servings: "6 fondants",
        difficulty: "Facile",
        tags: ["chocolat", "coulant"],
        ingredients: ["Chocolat noir", "Beurre", "Oeufs", "Sucre", "Farine", "Sel"],
        steps: [
            "Faire fondre chocolat et beurre.",
            "Fouetter oeufs et sucre, ajouter chocolat fondu puis farine et sel.",
            "Cuire 8-10 min à 200°C dans des moules individuels."
        ],
        tips: "Démoule délicatement et sers chaud pour garder le coeur coulant.",
        variant: "Ajoute un carré de chocolat blanc au centre avant cuisson.",
        tiktokQuery: "fondant chocolat coulant"
    },
    {
        id: "dessert-crepes",
        category: "desserts",
        title: "Crêpes",
        description: "Pâte rapide pour crêpes fines et souples.",
        image: "https://picsum.photos/seed/crepes/800/600",
        time: "20 min + repos",
        servings: "12 crêpes",
        difficulty: "Très facile",
        tags: ["poêle"],
        ingredients: ["Farine", "Oeufs", "Lait", "Sucre", "Beurre fondu", "Sel", "Vanille (option)"],
        steps: [
            "Mélanger farine, sucre et sel, ajouter oeufs puis lait petit à petit.",
            "Ajouter beurre fondu et vanille, laisser reposer 20-30 min.",
            "Cuire dans une poêle chaude légèrement beurrée."
        ],
        tips: "Une pâte légèrement fluide donne des crêpes fines.",
        variant: "Remplace une partie du lait par de l'eau gazeuse pour plus de légèreté.",
        tiktokQuery: "pate a crepes facile"
    },
    {
        id: "dessert-gaufres",
        category: "desserts",
        title: "Gaufres",
        description: "Gaufres légères et dorées, crousti-moelleuses.",
        image: "https://picsum.photos/seed/gaufres/800/600",
        time: "25 min",
        servings: "10 gaufres",
        difficulty: "Facile",
        tags: ["gaufrier"],
        ingredients: ["Farine", "Oeufs", "Lait", "Beurre fondu", "Sucre", "Levure chimique", "Vanille"],
        steps: [
            "Mélanger les ingrédients secs, ajouter oeufs et lait progressivement.",
            "Incorporer beurre fondu, laisser reposer 10-15 min.",
            "Cuire dans un gaufrier préchauffé jusqu'à dorure."
        ],
        tips: "Ne remplis pas trop le gaufrier pour éviter les débordements.",
        variant: "Ajoute un zeste d'agrume dans la pâte.",
        tiktokQuery: "gaufres maison"
    },
    {
        id: "dessert-pancakes",
        category: "desserts",
        title: "Pancakes",
        description: "Pancakes aérés et moelleux pour un brunch rapide.",
        image: "https://picsum.photos/seed/pancakes/800/600",
        time: "20 min",
        servings: "10 pancakes",
        difficulty: "Très facile",
        tags: ["brunch"],
        ingredients: ["Farine", "Lait", "Oeuf", "Sucre", "Levure chimique", "Beurre fondu", "Sel", "Vanille"],
        steps: [
            "Mélanger farine, sucre, sel et levure, ajouter lait et oeuf puis beurre fondu.",
            "Laisser reposer 5-10 min.",
            "Cuire des petits disques dans une poêle huilée jusqu'à apparition de bulles puis retourner."
        ],
        tips: "Ne trop mélange pas pour garder des pancakes gonflés.",
        variant: "Ajoute des myrtilles ou des pépites de chocolat dans la pâte.",
        tiktokQuery: "pancakes moelleux"
    }
];

function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
        if (value === null || value === undefined) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
        else node.setAttribute(key, String(value));
    }

    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
        if (child === null || child === undefined) continue;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
}

function buildTikTokSearchUrl(query) {
    const q = String(query || "").trim();
    const safe = q.length ? q : "recette";
    return `https://www.tiktok.com/search?q=${encodeURIComponent(safe)}`;
}

function buildPlaceholder(title, color) {
    const label = title || "Recette";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}" offset="0"/><stop stop-color="#ffffff" stop-opacity="0.4" offset="1"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><text x="50%" y="50%" font-family="Nunito, sans-serif" font-size="64" fill="#2f2a28" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function renderRecipeCard(recipe) {
    const infoLine = el("div", { class: "info-line" }, [
        recipe.time ? el("span", { class: "pill" }, [`⏱ ${recipe.time}`]) : null,
        recipe.servings ? el("span", { class: "pill" }, [`🍽️ ${recipe.servings}`]) : null,
        recipe.difficulty ? el("span", { class: "pill" }, [`💪 ${recipe.difficulty}`]) : null
    ]);

    const tags = Array.isArray(recipe.tags) && recipe.tags.length
        ? el("div", { class: "tags" }, recipe.tags.map(tag => el("span", { class: "badge", text: tag })))
        : null;

    const ingredients = Array.isArray(recipe.ingredients)
        ? el("ul", {}, recipe.ingredients.map(i => el("li", { text: i })))
        : null;

    const steps = Array.isArray(recipe.steps)
        ? el("ol", {}, recipe.steps.map(s => el("li", { text: s })))
        : null;

    const accent = CATEGORY_META[recipe.category]?.accent || "#d76f52";
    const imgSrc = recipe.image || buildPlaceholder(recipe.title, accent);
    const tiktokUrl = buildTikTokSearchUrl(recipe.tiktokQuery || recipe.title);
    const thumb = el("div", { class: "recipe-thumb" }, [el("img", { src: imgSrc, alt: recipe.title })]);

    const card = el("article", { class: "recipe-card" }, [
        thumb,
        el("div", { class: "recipe-body" }, [
            el("h3", { text: recipe.title }),
            recipe.description ? el("p", { class: "muted", text: recipe.description }) : null,
            infoLine,
            tags,
            el("div", { class: "link-row" }, [
                el("a", { class: "btn btn-primary", href: buildDetailUrl(recipe.id), text: "Voir la recette" }),
                el("a", {
                    class: "btn",
                    href: tiktokUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    text: "Lien TikTok"
                })
            ])
        ])
    ]);

    return el("a", { class: "card-link", href: buildDetailUrl(recipe.id) }, [card]);
}

function renderAllRecipes() {
    const container = document.querySelector("[data-recipes]");
    if (!container) return;

    const pageCategory = document.body.dataset.category || "all";
    const limitAttr = container.dataset.limit ? parseInt(container.dataset.limit, 10) : null;

    const list = pageCategory === "all"
        ? RECIPES.slice()
        : RECIPES.filter(r => r.category === pageCategory);

    const items = typeof limitAttr === "number" && !Number.isNaN(limitAttr)
        ? list.slice(0, limitAttr)
        : list;

    container.innerHTML = "";
    items.forEach(recipe => container.appendChild(renderRecipeCard(recipe)));
}

function buildDetailUrl(id) {
    return `recette.html?id=${encodeURIComponent(id)}`;
}

function getRecipeById(id) {
    return RECIPES.find(r => r.id === id);
}

function renderRecipeDetail() {
    const container = document.querySelector("[data-recipe-detail]");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const recipe = id ? getRecipeById(id) : null;

    if (!recipe) {
        container.innerHTML = "<p class=\"muted\">Recette introuvable.</p>";
        return;
    }

    const accent = CATEGORY_META[recipe.category]?.accent || "#d76f52";
    const imgSrc = recipe.image || buildPlaceholder(recipe.title, accent);
    const tiktokUrl = buildTikTokSearchUrl(recipe.tiktokQuery || recipe.title);

    const infoLine = el("div", { class: "info-line" }, [
        recipe.time ? el("span", { class: "pill" }, [`⏱ ${recipe.time}`]) : null,
        recipe.servings ? el("span", { class: "pill" }, [`🍽️ ${recipe.servings}`]) : null,
        recipe.difficulty ? el("span", { class: "pill" }, [`💪 ${recipe.difficulty}`]) : null
    ]);

    const tags = Array.isArray(recipe.tags) && recipe.tags.length
        ? el("div", { class: "tags" }, recipe.tags.map(tag => el("span", { class: "badge", text: tag })))
        : null;

    const ingredients = Array.isArray(recipe.ingredients)
        ? el("ul", {}, recipe.ingredients.map(i => el("li", { text: i })))
        : null;

    const steps = Array.isArray(recipe.steps)
        ? el("ol", {}, recipe.steps.map(s => el("li", { text: s })))
        : null;

    container.innerHTML = "";
    container.appendChild(
        el("div", { class: "detail-layout" }, [
            el("div", { class: "detail-hero" }, [
                el("div", { class: "detail-thumb" }, [el("img", { src: imgSrc, alt: recipe.title })]),
                el("div", { class: "detail-header" }, [
                    el("p", { class: "eyebrow", text: CATEGORY_META[recipe.category]?.title || "Recette" }),
                    el("h1", { text: recipe.title }),
                    recipe.description ? el("p", { class: "muted", text: recipe.description }) : null,
                    infoLine,
                    tags,
                    el("div", { class: "link-row" }, [
                        el("a", { class: "btn btn-primary", href: "#ingredients", text: "Commencer" }),
                        el("a", {
                            class: "btn",
                            href: tiktokUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            text: "Lien TikTok"
                        })
                    ])
                ])
            ]),
            el("div", { class: "detail-body" }, [
                ingredients ? el("div", { class: "section-block", id: "ingredients" }, [el("h3", { text: "Ingrédients" }), ingredients]) : null,
                steps ? el("div", { class: "section-block" }, [el("h3", { text: "Étapes" }), steps]) : null,
                recipe.tips ? el("div", { class: "section-block" }, [el("h3", { text: "Astuces" }), el("p", { class: "muted", text: recipe.tips })]) : null,
                recipe.variant ? el("div", { class: "section-block" }, [el("h3", { text: "Variante" }), el("p", { class: "muted", text: recipe.variant })]) : null
            ])
        ])
    );
}

function setupYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
    setupYear();
    renderAllRecipes();
    renderRecipeDetail();
});
