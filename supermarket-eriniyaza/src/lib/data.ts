export interface Product {
    id: string;
    name: string;
    weight: string;
    price: number;
    oldPrice?: number;
    image: string;
    category: string;
    isByWeight?: boolean; // Весовой товар
    pricePerKg?: number; // Цена за кг
    badge?: "sale" | "new" | "popular" | null;
    description?: string;
}

export interface Category {
    id: string;
    name: string;
}

export const promoCodes = [
    { code: "SAVE10", type: "percent", value: 10 },
    { code: "ERNIYAZ", type: "percent", value: 15 },
    { code: "WELCOME", type: "fixed", value: 500 },
];

export const categories: Category[] = [
    { id: "all", name: "Все" },
    { id: "vegetables", name: "Овощи" },
    { id: "fruits", name: "Фрукты" },
    { id: "berries", name: "Ягоды" },
    { id: "meat", name: "Мясо" },
    { id: "seafood", name: "Морепродукты" },
    { id: "dairy", name: "Молочные продукты" },
    { id: "bakery", name: "Выпечка" },
    { id: "grains", name: "Крупы и бакалея" },
    { id: "sweets", name: "Сладости" },
    { id: "dried_fruits", name: "Орехи и сухофрукты" },
    { id: "drinks", name: "Напитки" },
];

export const products: Product[] = [
    // --- ФРУКТЫ (10 шт) ---
    {
        id: "1",
        name: "Яблоки красные органические",
        weight: "1кг",
        price: 499,
        oldPrice: 650,
        image: "/images/products/fruits/apple.avif",
        category: "fruits",
        isByWeight: true,
        pricePerKg: 499,
        badge: "sale",
        description: "Наливные яблоки, выращенные в экологически чистых садах. Отличаются хрустящей мякотью и идеально сбалансированным кисло-сладким вкусом."
    },
    {
        id: "8",
        name: "Бананы Эквадор",
        weight: "1кг",
        price: 229,
        image: "/images/products/fruits/banana.avif",
        category: "fruits",
        isByWeight: true,
        pricePerKg: 229,
        badge: "popular",
        description: "Отборные желтые бананы из жаркого Эквадора. Богаты калием и витаминами, подходят для перекуса или приготовления десертов."
    },
    { id: "9", name: "Сочные апельсины", weight: "1.5кг", price: 599, oldPrice: 749, image: "/images/products/fruits/orange.avif", category: "fruits", isByWeight: true, pricePerKg: 400, badge: "sale", description: "Сладкие и сочные апельсины с тонкой кожурой. Идеальны для свежевыжатого сока или употребления в свежем виде." },
    { id: "10", name: "Зеленые груши Конференция", weight: "1кг", price: 349, image: "/images/products/fruits/green-pears-conference.avif", category: "fruits", isByWeight: true, pricePerKg: 349, description: "Нежные и ароматные груши сорта Конференция. Отличаются вытянутой формой и сладкой, тающей во рту мякотью." },
    { id: "37", name: "Манго Голд", weight: "1кг", price: 1500, image: "/images/products/fruits/mango-gold.avif", category: "fruits", isByWeight: true, pricePerKg: 1500, badge: "new", description: "Спелое и невероятно ароматное манго сорта Голд. Обладает нежной текстурой без волокон и ярким тропическим вкусом." },
    { id: "38", name: "Виноград киш-миш", weight: "1кг", price: 850, image: "/images/products/fruits/grapes-kish-mish.avif", category: "fruits", isByWeight: true, pricePerKg: 850, description: "Сладкий виноград без косточек сорта киш-миш. Плотные ягоды с освежающим вкусом станут отличным дополнением к столу." },
    { id: "58", name: "Ананас крупный", weight: "1 шт", price: 1200, image: "/images/products/fruits/pineapple-large.avif", category: "fruits", description: "Крупный и спелый ананас с ярким ароматом. Идеальный источник витамина С и ферментов для хорошего пищеварения." },
    { id: "59", name: "Киви спелый", weight: "500г", price: 450, image: "/images/products/fruits/kiwi-ripe.avif", category: "fruits", isByWeight: true, pricePerKg: 900, description: "Спелое киви с легкой кислинкой. Содержит большое количество витаминов и минералов, необходимых для иммунитета." },
    { id: "60", name: "Гранат крупный", weight: "1кг", price: 1100, image: "/images/products/fruits/pomegranate-large.avif", category: "fruits", isByWeight: true, pricePerKg: 1100, description: "Крупный гранат с рубиновыми зернами. Известен своими антиоксидантными свойствами и способностью повышать гемоглобин." },
    { id: "61", name: "Сливы синие", weight: "1кг", price: 650, image: "/images/products/fruits/plums-blue.avif", category: "fruits", isByWeight: true, pricePerKg: 650, description: "Ароматные синие сливы с плотной кожицей и сочной мякотью. Отлично подходят для употребления в свежем виде и для выпечки." },

    // --- ОВОЩИ ---
    { id: "2", name: "Свежая брокколи", weight: "500г", price: 249, image: "/images/products/vegetables/fresh-broccoli.avif", category: "vegetables", isByWeight: true, pricePerKg: 498, badge: "popular", description: "Хрустящие соцветия брокколи, богатые клетчаткой и микроэлементами. Прекрасно подходят для приготовления на пару или в салатах." },
    { id: "7", name: "Авокадо Хасс", weight: "2 шт", price: 399, image: "/images/products/vegetables/avocado-hass.avif", category: "vegetables", badge: "new", description: "Маслянистое авокадо сорта Хасс с темно-зеленой кожицей. Идеальная основа для гуакамоле или питательных завтраков." },
    { id: "11", name: "Морковь мытая", weight: "1кг", price: 199, image: "/images/products/vegetables/carrot.avif", category: "vegetables", isByWeight: true, pricePerKg: 199, description: "Яркая и хрустящая морковь, предварительно вымытая для вашего удобства. Полна бета-каротина и подходит для любых блюд." },
    { id: "12", name: "Красный перец", weight: "3 шт", price: 449, image: "/images/products/vegetables/red-pepper.avif", category: "vegetables", badge: "popular", description: "Сладкий и сочный болгарский перец красного цвета. Содержит рекордное количество витамина С и украшает любое блюдо." },
    { id: "39", name: "Томаты розовые", weight: "1кг", price: 750, image: "/images/products/vegetables/tomatoes-pink.avif", category: "vegetables", isByWeight: true, pricePerKg: 750, badge: "sale", description: "Мясистые и ароматные розовые томаты с тонкой кожицей. Обладают сладким вкусом и идеально подходят для нежных салатов." },
    { id: "40", name: "Огурцы тепличные", weight: "1кг", price: 550, image: "/images/products/vegetables/cucumbers-greenhouse.avif", category: "vegetables", isByWeight: true, pricePerKg: 550, description: "Свежие тепличные огурцы с тонким ароматом. Хрустящие и легкие, они станут отличной основой для летнего салата." },
    { id: "62", name: "Картофель молодой", weight: "2кг", price: 450, image: "/images/products/vegetables/potatoes-young.avif", category: "vegetables", isByWeight: true, pricePerKg: 225, description: "Молодой картофель с тонкой кожицей. Идеален для запекания или варки с укропом и сливочным маслом." },
    { id: "63", name: "Лук репчатый", weight: "1кг", price: 150, image: "/images/products/vegetables/onion-yellow.avif", category: "vegetables", isByWeight: true, pricePerKg: 150, description: "Классический репчатый лук, незаменимый ингредиент для большинства горячих блюд и пассеровок." },
    { id: "64", name: "Баклажаны", weight: "1кг", price: 650, image: "/images/products/vegetables/eggplants.avif", category: "vegetables", isByWeight: true, pricePerKg: 650, description: "Спелые баклажаны с глянцевой поверхностью. Подходят для приготовления икры, запекания и жарки." },
    { id: "65", name: "Чеснок свежий", weight: "200г", price: 250, image: "/images/products/vegetables/garlic-fresh.avif", category: "vegetables", description: "Свежий ароматный чеснок. Добавит пикантности вашим блюдам и укрепит иммунитет." },

    // --- ЯГОДЫ ---
    { id: "13", name: "Клубника садовая", weight: "400г", price: 599, oldPrice: 799, image: "/images/products/berries/strawberry-garden.avif", category: "berries", badge: "sale", description: "Сладкая садовая клубника, собранная на пике созревания. Настоящий вкус лета в каждой ягоде." },
    { id: "14", name: "Голубика лесная", weight: "250г", price: 649, image: "/images/products/berries/blueberry-wild.avif", category: "berries", badge: "popular", description: "Крупная лесная голубика, богатая антиоксидантами. Идеальна для полезных завтраков и перекусов." },
    { id: "15", name: "Малина свежая", weight: "150г", price: 499, image: "/images/products/berries/raspberry-fresh.avif", category: "berries", badge: "new", description: "Ароматная лесная малина, бережно упакованная для сохранения вкуса. Настоящий кладезь витаминов." },
    { id: "41", name: "Ежевика сладкая", weight: "125г", price: 1200, image: "/images/products/berries/blackberry-sweet.avif", category: "berries", description: "Крупная сладкая ежевика с благородной кислинкой. Отличный десерт сам по себе или украшение для торта." },
    { id: "66", name: "Крыжовник", weight: "300г", price: 550, image: "/images/products/berries/gooseberry.avif", category: "berries", description: "Традиционный садовый крыжовник с прозрачной мякотью. Полезный и освежающий продукт." },
    { id: "67", name: "Черная смородина", weight: "250г", price: 480, image: "/images/products/berries/black-currant.avif", category: "berries", description: "Витаминная черная смородина с интенсивным вкусом. Идеальна для морсов и домашних заготовок." },
    { id: "68", name: "Вишня садовая", weight: "500г", price: 750, image: "/images/products/berries/cherry-garden.avif", category: "berries", description: "Сочная садовая вишня с насыщенным цветом. Подходит как для употребления в свежем виде, так и для компотов." },
    { id: "69", name: "Черешня черная", weight: "500г", price: 1400, image: "/images/products/berries/sweet-cherry-black.avif", category: "berries", badge: "popular", description: "Крупная сладкая черешня темных сортов. Мясистая и сочная ягода для истинных гурманов." },
    { id: "70", name: "Клюква свежая", weight: "200г", price: 350, image: "/images/products/berries/cranberry-fresh.avif", category: "berries", description: "Полезная северная клюква. Идеальна для приготовления витаминных напитков и соусов к мясу." },
    { id: "71", name: "Земляника лесная", weight: "150г", price: 1800, image: "/images/products/berries/wild-strawberry-wild.avif", category: "berries", badge: "new", description: "Редкая и невероятно ароматная лесная земляника. Уникальный вкус дикой природы в каждой маленькой ягодке." },

    // --- МЯСО ---
    { id: "3", name: "Говядина Premium", weight: "500г", price: 3200, image: "/images/products/meat/beef-premium.avif", category: "meat", isByWeight: true, pricePerKg: 6400, badge: "popular", description: "Отборная говядина высшего сорта. Мягкое и сочное мясо для идеальных стейков или праздничного жаркого." },
    { id: "16", name: "Куриное филе", weight: "1кг", price: 2100, image: "/images/products/meat/chicken-fillet.avif", category: "meat", isByWeight: true, pricePerKg: 2100, description: "Диетическое куриное филе без кожи и костей. Свежий продукт для легких и полезных блюд всей семьи." },
    { id: "17", name: "Индейка стейк", weight: "600г", price: 2800, image: "/images/products/meat/turkey-steak.avif", category: "meat", isByWeight: true, pricePerKg: 4660, badge: "new", description: "Нежнейшие стейки из грудки индейки. Богато белком и обладает деликатным вкусом." },
    { id: "42", name: "Баранина мякоть", weight: "1кг", price: 4500, image: "/images/products/meat/lamb-boneless.avif", category: "meat", isByWeight: true, pricePerKg: 4500, description: "Сочная мякоть молодой баранины. Традиционный выбор для нежного плова или ароматного шашлыка." },
    { id: "72", name: "Фарш говяжий", weight: "500г", price: 1800, image: "/images/products/meat/minced-beef.avif", category: "meat", badge: "popular", description: "Фарш из свежей говядины, приготовленный по классическому рецепту. Идеален для котлет и соуса Болоньезе." },
    { id: "73", name: "Свинина шейка", weight: "1кг", price: 3500, image: "/images/products/placeholder.jpg", category: "meat", isByWeight: true, pricePerKg: 3500, description: "Свиная шейка с умеренными жировыми прослойками. Самое мягкое мясо для запекания или жарки на гриле." },
    { id: "74", name: "Кролик тушка", weight: "1.5кг", price: 4200, image: "/images/products/meat/rabbit-carcass.avif", category: "meat", description: "Гипоаллергенное и легкоусвояемое мясо кролика. Прекрасно подходит для детского и диетического питания." },
    { id: "75", name: "Перепела", weight: "4 шт", price: 3000, image: "/images/products/meat/quails.avif", category: "meat", description: "Деликатесные тушки перепелов. Мелкое, но очень питательное и вкусное мясо для изысканных блюд." },
    { id: "76", name: "Утиная грудка", weight: "500г", price: 3800, oldPrice: 4500, image: "/images/products/meat/duck-breast.avif", category: "meat", badge: "sale", description: "Благородная утиная грудка на коже. При правильном приготовлении получается невероятно сочной и ароматной." },
    { id: "77", name: "Ребрышки свиные", weight: "1кг", price: 2900, image: "/images/products/placeholder.jpg", category: "meat", badge: "popular", description: "Свиные ребрышки с большим количеством мяса. Лучший выбор для копчения или запекания в маринаде." },

    // --- МОРЕПРОДУКТЫ ---
    { id: "4", name: "Лосось филе", weight: "300г", price: 4500, image: "/images/products/seafood/salmon-fillet.avif", category: "seafood", isByWeight: true, pricePerKg: 15000, badge: "sale", description: "Охлажденное филе атлантического лосося на коже. Богато Омега-3 жирными кислотами и витаминами." },
    { id: "18", name: "Креветки Королевские", weight: "500г", price: 3800, image: "/images/products/seafood/shrimps-king.avif", category: "seafood", badge: "popular", description: "Крупные королевские креветки, очищенные. Прекрасный морепродукт для пасты, салатов или гриля." },
    { id: "19", name: "Мидии в створках", weight: "1кг", price: 2900, image: "/images/products/seafood/mussels-in-shells.avif", category: "seafood", description: "Свежемороженые мидии в раковинах. Классика средиземноморской кухни для приготовления в винном соусе." },
    { id: "43", name: "Дорадо", weight: "1кг", price: 3500, image: "/images/products/seafood/dorado.avif", category: "seafood", isByWeight: true, pricePerKg: 3500, badge: "new", description: "Свежая рыба дорадо с нежным белым мясом. Рекомендуется для запекания целиком с лимоном и травами." },
    { id: "78", name: "Осьминог", weight: "500г", price: 8500, image: "/images/products/seafood/octopus.avif", category: "seafood", description: "Деликатесный осьминог для истинных ценителей. При правильном приготовлении обладает уникальной текстурой." },
    { id: "79", name: "Кальмар кольца", weight: "500г", price: 2200, image: "/images/products/seafood/squid-rings.avif", category: "seafood", description: "Очищенные кольца кальмара. Быстро готовятся и идеально подходят для фритюра или легких салатов." },
    { id: "80", name: "Стейк тунца", weight: "400г", price: 5600, image: "/images/products/seafood/steak-tuntsa.avif", category: "seafood", badge: "popular", description: "Плотный и сочный стейк из тунца. 'Морская говядина', которая прекрасна в прожарке Medium Rare." },
    { id: "81", name: "Гребешки", weight: "250г", price: 6800, image: "/images/products/seafood/scallops.avif", category: "seafood", description: "Нежнейшее мясо морского гребешка. Изысканный заморский деликатес с мягким сливочным вкусом." },
    { id: "82", name: "Краб камчатский", weight: "1шт", price: 12000, image: "/images/products/seafood/crab-king.avif", category: "seafood", badge: "new", description: "Мясо камчатского краба в конечностях. Король морепродуктов с неповторимым сладковатым вкусом." },
    { id: "83", name: "Устрицы Жилардо", weight: "6 шт", price: 9000, image: "/images/products/seafood/oysters-gillardeau.avif", category: "seafood", description: "Знаменитые французские устрицы Жилардо. Эталонный вкус для любителей морских деликатесов." },

    // --- МОЛОЧНЫЕ ПРОДУКТЫ ---
    { id: "5", name: "Молоко Органическое 3.2%", weight: "1л", price: 650, image: "/images/products/dairy/milk-organic-3-2.avif", category: "dairy", badge: "popular", description: "Свежее фермерское молоко высокого качества. Насыщенный вкус и полный спектр витаминов натурального продукта." },
    { id: "20", name: "Йогурт Греческий", weight: "150г", price: 299, image: "/images/products/dairy/yogurt-greek.avif", category: "dairy", badge: "new", description: "Густой натуральный йогурт по греческому рецепту. Идеален для завтрака или в качестве заправки для салатов." },
    { id: "21", name: "Сыр Пармезан", weight: "200г", price: 1800, image: "/images/products/dairy/cheese-parmesan.avif", category: "dairy", description: "Выдержанный твердый сыр с ярким вкусом. Незаменимое дополнение к пасте, ризотто и винной тарелке." },
    { id: "44", name: "Сметана 20%", weight: "350г", price: 550, image: "/images/products/dairy/sour-cream-20.avif", category: "dairy", description: "Густая и нежная сметана из натуральных сливок. Классическая добавка к блинам, борщу и домашней выпечке." },
    { id: "84", name: "Творог фермерский", weight: "400г", price: 1200, image: "/images/products/dairy/cottage-cheese-farm.avif", category: "dairy", badge: "popular", description: "Рассыпчатый домашний творог с высоким содержанием белка. Незаменимый продукт для здорового питания." },
    { id: "85", name: "Масло сливочное 82%", weight: "180г", price: 1400, image: "/images/products/dairy/butter-dairy-82.avif", category: "dairy", description: "Настоящее сливочное масло, изготовленное по ГОСТу. Придает выпечке и блюдам неповторимый сливочный аромат." },
    { id: "86", name: "Кефир 2.5%", weight: "1л", price: 480, image: "/images/products/dairy/kefir-2-5.avif", category: "dairy", description: "Полезный кисломолочный напиток для улучшения пищеварения. Легкий вкус и нежная консистенция." },
    { id: "87", name: "Сыр Моцарелла", weight: "125г", price: 950, image: "/images/products/dairy/cheese-mozzarella.avif", category: "dairy", badge: "sale", description: "Мягкий сыр в рассоле для легендарного салата Капрезе и пиццы. Обладает деликатным молочным вкусом." },
    { id: "88", name: "Ряженка", weight: "500г", price: 380, image: "/images/products/dairy/ryazhenka.avif", category: "dairy", description: "Традиционный напиток из топленого молока. Характерный кремовый цвет и мягкий карамельный вкус." },
    { id: "89", name: "Сыр Камамбер", weight: "125г", price: 2100, image: "/images/products/dairy/cheese-camembert.avif", category: "dairy", badge: "new", description: "Мягкий сыр с благородной белой плесенью. Тающая текстура и изысканный грибной аромат." },

    // --- ВЫПЕЧКА ---
    { id: "6", name: "Багет Французский", weight: "250г", price: 249, image: "/images/products/bakery/baguette-french.avif", category: "bakery", badge: "popular", description: "Хрустящий багет с пористым мякишем, испеченный по традиционному рецепту. Идеально для утренних тостов." },
    { id: "22", name: "Круассан классический", weight: "80г", price: 350, image: "/images/products/bakery/croissant-classic.avif", category: "bakery", badge: "new", description: "Слоеный воздушный круассан на натуральном масле. Классика парижского завтрака на вашем столе." },
    { id: "23", name: "Хлеб цельнозерновой", weight: "400г", price: 450, image: "/images/products/bakery/bread-whole-grain.avif", category: "bakery", description: "Полезный хлеб из муки грубого помола с добавлением семян льна и подсолнечника. Заряд энергии на весь день." },
    { id: "45", name: "Чиабатта", weight: "300г", price: 390, image: "/images/products/bakery/ciabatta.avif", category: "bakery", badge: "sale", description: "Итальянский пшеничный хлеб с хрустящей корочкой и крупными дырками. Подается к оливковому маслу и вину." },
    { id: "90", name: "Булочка с корицей", weight: "100г", price: 280, image: "/images/products/bakery/bun-with-cinnamon.avif", category: "bakery", description: "Сладкая выпечка с обилием пряной корицы и сахарной глазурью. Теплый аромат домашнего уюта." },
    { id: "91", name: "Пирог с вишней", weight: "500г", price: 1500, image: "/images/products/bakery/pie-with-cherry.avif", category: "bakery", badge: "popular", description: "Пышный домашний пирог с сочной ягодной начинкой. Прекрасное дополнение к семейному чаепитию." },
    { id: "92", name: "Хлеб Ржаной", weight: "400г", price: 320, image: "/images/products/bakery/bread-rye.avif", category: "bakery", description: "Классический ржаной хлеб с плотным мякишем и характерной кислинкой. Основа для сытных бутербродов." },
    { id: "93", name: "Даниш с ягодами", weight: "120г", price: 550, image: "/images/products/bakery/danish-with-berries.avif", category: "bakery", badge: "new", description: "Нежная выпечка из слоеного теста со свежими лесными ягодами и легким кремом. Маленький праздник каждый день." },
    { id: "94", name: "Пончик ванильный", weight: "60г", price: 210, image: "/images/products/bakery/donut-vanilla.avif", category: "bakery", description: "Мягкий жареный пончик с нежной ванильной начинкой и яркой глазурью. Радость для детей и взрослых." },
    { id: "95", name: "Блины домашние", weight: "6 шт", price: 1200, image: "/images/products/bakery/pancakes-homemade.avif", category: "bakery", badge: "popular", description: "Тонкие домашние блины, бережно испеченные вручную. Подаются со сметаной, медом или любимым вареньем." },

    // --- КРУПЫ И БАКАЛЕЯ ---
    { id: "24", name: "Рис Басмати", weight: "900г", price: 850, image: "/images/products/grains/rice-basmati.avif", category: "grains", badge: "popular", description: "Длиннозерный ароматный рис сорта Басмати. При варке остается рассыпчатым и приобретает нежный ореховый аромат." },
    { id: "25", name: "Гречневая крупа", weight: "800г", price: 650, image: "/images/products/grains/buckwheat-groats.avif", category: "grains", description: "Ядрица гречневая высшего сорта. Богата железом и белком, является основой здорового и сбалансированного рациона." },
    { id: "46", name: "Оливковое масло Extra Virgin", weight: "500мл", price: 3500, image: "/images/products/grains/olive-oil-butter-extra-virgin.avif", category: "grains", badge: "sale", description: "Масло первого холодного отжима с благородной горчинкой. Идеально для заправки салатов и приготовления изысканных блюд." },
    { id: "47", name: "Паста Фузилли", weight: "500г", price: 490, image: "/images/products/grains/pasta-fusilli.avif", category: "grains", description: "Макаронные изделия из твердых сортов пшеницы в форме спиралек. Отлично удерживают соус на поверхности." },
    { id: "96", name: "Спагетти №5", weight: "500г", price: 550, image: "/images/products/grains/spaghetti-no5.avif", category: "grains", badge: "popular", description: "Классические итальянские спагетти. Основа для пасты Карбонара, Болоньезе или просто с оливковым маслом и чесноком." },
    { id: "97", name: "Мука пшеничная в/с", weight: "2кг", price: 950, image: "/images/products/grains/flour-wheat-in-with.avif", category: "grains", description: "Мука тонкого помола для идеальной домашней выпечки, блинов и соусов. Гарантия высокого качества ваших блюд." },
    { id: "98", name: "Сахар тростниковый", weight: "500г", price: 1200, image: "/images/products/grains/sugar-cane.avif", category: "grains", badge: "new", description: "Натуральный нерафинированный сахар из тростника. Придает напиткам и десертам легкий карамельный привкус." },
    { id: "99", name: "Соль морская", weight: "500г", price: 350, image: "/images/products/grains/salt-sea.avif", category: "grains", description: "Натуральная морская соль крупного помола. Содержит полезные микроэлементы и подчеркивает вкус продуктов." },
    { id: "100", name: "Нут органический", weight: "500г", price: 850, image: "/images/products/grains/chickpeas-organic.avif", category: "grains", badge: "popular", description: "Крупный турецкий горох (нут) высокого качества. Идеальная основа для хумуса, фалафеля и полезных гарниров." },
    { id: "101", name: "Чечевица красная", weight: "450г", price: 680, image: "/images/products/grains/lentils-red.avif", category: "grains", description: "Быстроразваривающаяся красная чечевица. Находка для густых супов-пюре и ярких вегетарианских блюд." },

    // --- СЛАДОСТИ ---
    { id: "26", name: "Шоколад Темный 70%", weight: "100г", price: 950, image: "/images/products/sweets/chocolate-dark-70.avif", category: "sweets", badge: "popular", description: "Благородный горький шоколад с высоким содержанием какао. Глубокий вкус и умеренная сладость для ценителей." },
    { id: "27", name: "Мед Липовый", weight: "500г", price: 1800, image: "/images/products/sweets/honey-linden.avif", category: "sweets", badge: "new", description: "Светлый липовый мед с тонким цветочным ароматом. Эффективное природное средство для здоровья и сладкое лакомство." },
    { id: "48", name: "Печенье Овсяное", weight: "300г", price: 550, image: "/images/products/sweets/cookies-oatmeal.avif", category: "sweets", description: "Хрустящее овсяное печенье с добавлением изюма по классическому рецепту. Замечательное дополнение к чаю или стакану молока." },
    { id: "49", name: "Зефир Ванильный", weight: "250г", price: 690, image: "/images/products/sweets/marshmallow-vanilla.avif", category: "sweets", badge: "sale", description: "Легкий и воздушный зефир на основе яблочного пюре. Нежное лакомство с тонким ванильным ароматом." },
    { id: "102", name: "Макаруны ассорти", weight: "6 шт", price: 2500, image: "/images/products/sweets/macarons-assorted.avif", category: "sweets", badge: "popular", description: "Набор нежных французских макарунов с разными вкусами. Утонченный десерт в красивой упаковке." },
    { id: "103", name: "Пастила яблочная", weight: "200г", price: 850, image: "/images/products/sweets/fruit-leather-apple.avif", category: "sweets", description: "Натуральная пастила из спелых яблок без добавления сахара. Полезная альтернатива традиционным сладостям." },
    { id: "104", name: "Конфеты Трюфель", weight: "200г", price: 1400, image: "/images/products/sweets/candy-truffle.avif", category: "sweets", badge: "new", description: "Изысканные шоколадные трюфели, обсыпанные какао-порошком. Маленький шедевр кондитерского искусства." },
    { id: "105", name: "Варенье малиновое", weight: "350г", price: 1200, image: "/images/products/sweets/jam-raspberry.avif", category: "sweets", description: "Домашнее варенье из лесной малины. Сохраняет вкус и пользу свежих ягод для уютных зимних чаепитий." },
    { id: "106", name: "Мармелад ягодный", weight: "200г", price: 450, image: "/images/products/sweets/marmalade-berry.avif", category: "sweets", badge: "popular", description: "Яркий жевательный мармелад на основе натуральных соков. Любимое лакомство для всей семьи." },
    { id: "107", name: "Халва кунжутно-арахисовая", weight: "300г", price: 680, image: "/images/products/sweets/halva-kunzhutno-arakhisovaya.avif", category: "sweets", description: "Традиционная восточная сладость с богатым ореховым вкусом. Отличный источник энергии и полезных веществ." },

    // --- ОРЕХИ И СУХОФРУКТЫ ---
    { id: "28", name: "Миндаль обжаренный", weight: "200г", price: 1400, image: "/images/products/dried-fruits/almonds-roasted.avif", category: "dried_fruits", badge: "popular", description: "Хрустящий обжаренный миндаль высокого качества. Питательный перекус, богатый витамином Е и полезными жирами." },
    { id: "29", name: "Финики Королевские", weight: "400г", price: 2100, image: "/images/products/dried-fruits/dates-king.avif", category: "dried_fruits", badge: "new", description: "Крупные сочные финики премиального качества. Натуральный источник энергии и природная альтернатива конфетам." },
    { id: "50", name: "Грецкий орех очищенный", weight: "200г", price: 1200, image: "/images/products/dried-fruits/walnut-nut-peeled.avif", category: "dried_fruits", description: "Половинки отборного грецкого ореха. Поддерживают работу мозга и прекрасно дополняют салаты и десерты." },
    { id: "51", name: "Курага отборная", weight: "300г", price: 1600, image: "/images/products/dried-fruits/dried-apricots-selected.avif", category: "dried_fruits", badge: "sale", description: "Яркая и сочная курага без косточек. Натуральный продукт для поддержания здоровья сердца и сосудов." },
    { id: "108", name: "Кешью сырой", weight: "200г", price: 1550, image: "/images/products/dried-fruits/cashew-raw.avif", category: "dried_fruits", badge: "popular", description: "Нежные сырые орехи кешью с мягким сливочным вкусом. Богаты магнием и фосфором, полезны для нервной системы." },
    { id: "109", name: "Фундук в шоколаде", weight: "150г", price: 1100, image: "/images/products/dried-fruits/hazelnuts-in-chocolate.avif", category: "dried_fruits", description: "Цельный обжаренный фундук в оболочке из нежного молочного шоколада. Совершенное ореховое лакомство." },
    { id: "110", name: "Изюм золотистый", weight: "300г", price: 420, image: "/images/products/dried-fruits/raisins-golden.avif", category: "dried_fruits", badge: "popular", description: "Крупный золотистый изюм без косточек. Сладкий и сочный, он отлично подходит для каш, творога и выпечки." },

    // --- НАПИТКИ ---
    { id: "30", name: "Кофе в зернах Arabica", weight: "250г", price: 2800, image: "/images/products/drinks/coffee-in-beans-arabica.avif", category: "drinks", badge: "popular", description: "Ароматная арабика средней обжарки. Сбалансированный вкус с легкой кислинкой и насыщенным послевкусием для бодрого утра." },
    { id: "31", name: "Чай Зеленый с Жасмином", weight: "100г", price: 1200, image: "/images/products/drinks/tea-green-with-jasmine.avif", category: "drinks", badge: "new", description: "Элитный листовой зеленый чай с добавлением лепестков жасмина. Обладает нежным ароматом и тонизирующим эффектом." },
    { id: "52", name: "Сок Апельсиновый 100%", weight: "1л", price: 1100, image: "/images/products/drinks/juice-orange-100.avif", category: "drinks", description: "Натуральный апельсиновый сок прямого отжима. Содержит суточную норму витамина С и не содержит добавленного сахара." },
    { id: "53", name: "Минеральная вода Borjomi", weight: "0.5л", price: 450, image: "/images/products/drinks/mineral-water-borjomi.avif", category: "drinks", badge: "sale", description: "Легендарная минеральная вода из грузинских источников. Уникальный вулканический состав для вашего здоровья." },
    { id: "111", name: "Черный Чай Цейлон", weight: "100г", price: 1100, image: "/images/products/drinks/black-tea-ceylon.avif", category: "drinks", badge: "popular", description: "Крепкий и насыщенный высокогорный черный чай. Глубокий янтарный настой и классический вкус цейлонского листа." },
    { id: "112", name: "Гранатовый сок NFC", weight: "1л", price: 2500, image: "/images/products/drinks/pomegranate-juice-nfc.avif", category: "drinks", description: "Натуральный гранатовый сок не из концентрата. Мощный антиоксидант и источник железа в каждой порции." },
    { id: "113", name: "Лимонад домашний", weight: "0.5л", price: 850, image: "/images/products/drinks/lemonade-homemade.avif", category: "drinks", badge: "new", description: "Освежающий напиток собственного приготовления из свежих лимонов и мяты. Натуральное спасение в жаркий день." },

];
