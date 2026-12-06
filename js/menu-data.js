// ============================================================================
// GRILIERA DAILY — Verified Menu, Delivery Zones & Authentic Guest Reviews
// ============================================================================

window.GRILIERA_DATA = {
  business: {
    brand: "Грильера Дейли",
    brandLatin: "GRILIERA DAILY",
    address: "д. Скотное, Верхний пер., 13",
    addressFull: "Ленинградская обл., Всеволожский р-н, д. Скотное, Верхний переулок, 13 (въезд в КП «Александрийский парк», у ПВЗ OZON)",
    hoursLabel: "Ежедневно 11:00–22:00",
    openHour: 11,
    closeHour: 22,
    phoneDisplay: "+7 (952) 205-40-80",
    phoneHref: "tel:+79522054080",
    telegramHandle: "feromonchef",
    telegramUrl: "https://t.me/feromonchef",
    whatsappUrl: "https://wa.me/79522054080",
    yandexMapsUrl: "https://yandex.ru/maps/?ll=30.372973%2C60.175348&mode=poi&poi%5Bpoint%5D=30.375692%2C60.173966&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D177446662732&z=15",
    yandexNavUrl: "yandexnavi://build_route_on_map?lat_to=60.173966&lon_to=30.375692",
    legal: "ИП Чмутова Анастасия Александровна · ИНН 550520225670 · ОГРНИП 326554300016460"
  },

  zones: [
    {
      id: "aleksandr",
      name: "КП «Александрийский парк»",
      short: "Александрийский парк",
      eta: "35–45 мин · 5–10 мин в пути (без учёта готовки)",
      fee: 150,
      freeFrom: 900,
      minOrder: 600,
      note: "Возим сами без минималки 1 899 ₽ и без сборов агрегатора."
    },
    {
      id: "yolkki",
      name: "ЖК «Yolkki Village»",
      short: "Yolkki Village",
      eta: "40–50 мин · 10–15 мин в пути (без учёта готовки)",
      fee: 150,
      freeFrom: 1400,
      minOrder: 800,
      note: "Прямая доставка по всем корпусам без комиссии Яндекс Еды."
    },
    {
      id: "rozhdestvo",
      name: "ЖК «Рождественский квартал»",
      short: "Рождественский квартал",
      eta: "40–50 мин · 10–15 мин в пути (без учёта готовки)",
      fee: 150,
      freeFrom: 1400,
      minOrder: 800,
      note: "Горячая пицца, бургеры с мангала и завтраки с 11:00 прямо к дому."
    },
    {
      id: "shotlandia",
      name: "ЖК «Шотландия»",
      short: "ЖК Шотландия",
      eta: "45–55 мин · 15–20 мин в пути (без учёта готовки)",
      fee: 200,
      freeFrom: 1600,
      minOrder: 900,
      note: "Привозим горячим с мангала и из печи напрямую из Скотного."
    },
    {
      id: "skotnoe",
      name: "д. Скотное и Касимово",
      short: "Скотное / Касимово",
      eta: "45–60 мин · 15–25 мин в пути (без учёта готовки)",
      fee: 200,
      freeFrom: 1700,
      minOrder: 900,
      note: "Закрываем слепые зоны агрегаторов — доставляем по всей деревне и в Касимово."
    }
  ],

  categories: [
    { id: "all", label: "Всё меню" },
    { id: "mangal", label: "Мангал и шашлык" },
    { id: "pizza", label: "Пицца и хачапури" },
    { id: "burgers", label: "Бургеры и хот-доги" },
    { id: "breakfast", label: "Завтраки и супы" },
    { id: "pasta_salads", label: "Паста и салаты" },
    { id: "drinks", label: "Кофе и напитки" }
  ],

  dishes: [
    // --- ПИЦЦА И ХАЧАПУРИ ---
    {
      id: "pizza-ribs",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца с рёберным мясом",
      price: 860,
      weight: "510 г",
      badge: "Хит 100% на Я.Еде",
      tags: ["evening", "grill", "hit"],
      img: "assets/img/menu/pizza-ribs.jpg",
      desc: "Томлёное рёберное мясо, вяленые томаты, выдержанный пармезан, тягучий чеддер и красный лук на хрустящем тесте с авторским соусом шефа.",
      modifiers: [
        { group: "Дополнения к пицце", options: [
          { label: "Сырный бортик / доп. соус", price: 90 },
          { label: "Двойная моцарелла", price: 130 },
          { label: "Острый перец халапеньо", price: 70 }
        ]}
      ]
    },
    {
      id: "pizza-salmon",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца с лососем и лаймом",
      price: 860,
      weight: "480 г",
      badge: "Выбор шефа",
      tags: ["evening", "hit"],
      img: "assets/img/menu/pizza-salmon.jpg",
      desc: "Нежное филе лосося, брокколи аль денте, моцарелла и чеддер на сливочной основе — с тонким ароматом цедры лайма и устричного соуса.",
      modifiers: [
        { group: "Акценты вкуса", options: [
          { label: "Свежая цедра лайма отдельно", price: 0 },
          { label: "Дополнительный лосось", price: 190 }
        ]}
      ]
    },
    {
      id: "khachapuri",
      category: "pizza",
      categoryLabel: "Выпечка из печи",
      name: "Хачапури по-аджарски",
      price: 690,
      weight: "450 г",
      badge: "Хит зала",
      tags: ["morning", "evening", "hit"],
      img: "assets/img/menu/khachapuri.jpg",
      desc: "Воздушная золотистая лодочка из живого теста, щедрая начинка из тягучей моцареллы и солоноватой феты, сливочное масло и свежий фермерский желток.",
      modifiers: [
        { group: "Подача", options: [
          { label: "С дополнительным желтком", price: 50 },
          { label: "Двойной сыр фета и моцарелла", price: 120 }
        ]}
      ]
    },
    {
      id: "pizza-4cheese",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца 4 сыра",
      price: 790,
      weight: "480 г",
      badge: "",
      tags: ["evening"],
      img: "assets/img/menu/pizza-4cheese.jpg",
      desc: "Сливочная основа и благородный квартет сыров: тягучая моцарелла, выдержанный пармезан, насыщенный чеддер и пикантный дорблю.",
      modifiers: [
        { group: "Подача", options: [
          { label: "Трюфельное масло", price: 90 },
          { label: "Медовый соус отдельно", price: 60 }
        ]}
      ]
    },
    {
      id: "pizza-margarita",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца Маргарита",
      price: 690,
      weight: "460 г",
      badge: "Акция 1+1 = 2",
      promo: true,
      tags: ["evening", "budget", "hit"],
      img: "assets/img/menu/pizza-margarita.jpg",
      desc: "Классическое тесто с хрустящей корочкой, насыщенный томатный соус, тягучая моцарелла и чеддер. При заказе с собой или доставке — акция 2 пиццы по цене 1.",
      modifiers: [
        { group: "Активировать акцию", options: [
          { label: "Да, положите вторую Маргариту (2=1)", price: 0 },
          { label: "Только 1 пицца", price: 0 }
        ]}
      ]
    },
    {
      id: "pizza-pepperoni",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца Пепперони",
      price: 690,
      weight: "460 г",
      badge: "",
      tags: ["evening", "budget"],
      img: "assets/img/menu/pizza-pepperoni.jpg",
      desc: "Тонкий слой спелых томатов, пикантные колбаски пепперони, тягучая моцарелла и финальный штрих ароматного оливкового масла.",
      modifiers: [
        { group: "Острота и соус", options: [
          { label: "Острый соус шрирача / чили", price: 60 },
          { label: "Чесночный соус к бортикам", price: 70 }
        ]}
      ]
    },
    {
      id: "pizza-meat",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца мясная",
      price: 790,
      weight: "510 г",
      badge: "Сытная 510 г",
      tags: ["evening", "grill"],
      img: "assets/img/menu/pizza-meat.jpg",
      desc: "Пять мясных текстур: бекон, пепперони, ветчина, баварские колбаски и рёберное мясо в сочетании с маринованным огурцом, красным луком и соусом барбекю.",
      modifiers: []
    },
    {
      id: "pizza-teriyaki",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца курица-терияки",
      price: 790,
      weight: "480 г",
      badge: "",
      tags: ["evening"],
      img: "assets/img/menu/pizza-teriyaki.jpg",
      desc: "Запечённое куриное филе в карамелизованном соусе терияки, сладкий болгарский перец, микс из трёх сыров и томатный соус на тонкой основе.",
      modifiers: []
    },
    {
      id: "pizza-ham-mushrooms",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца Ветчина и грибы",
      price: 740,
      weight: "480 г",
      badge: "",
      tags: ["evening"],
      img: "assets/img/menu/pizza-ham-mushrooms.jpg",
      desc: "Нежная ветчина и свежие обжаренные шампиньоны на томатной основе с трио сыров — моцареллой, чеддером и пармезаном.",
      modifiers: []
    },
    {
      id: "pizza-carbonara",
      category: "pizza",
      categoryLabel: "Пицца и печь",
      name: "Пицца Карбонара",
      price: 740,
      weight: "470 г",
      badge: "",
      tags: ["evening"],
      img: "assets/img/menu/pizza-carbonara.jpg",
      desc: "Сливочный соус, хрустящий бекон, сырой желток в центре, веточка свежего тимьяна и тёртый пармезан.",
      modifiers: []
    },

    // --- БУРГЕРЫ С МАНГАЛА ---
    {
      id: "burger-julienne",
      category: "burgers",
      categoryLabel: "Бургеры с мангала",
      name: "Бургер с грибным жюльеном",
      price: 710,
      weight: "330 г",
      badge: "Рейтинг 100%",
      tags: ["evening", "grill", "hit"],
      img: "assets/img/menu/burger-julienne.jpg",
      desc: "Ароматная котлета из мраморной говядины с открытого мангала, щедрая шапка нежного сливочно-грибного жюльена, спелые томаты и хрустящий айсберг в тёплой бриоши.",
      modifiers: [
        { group: "Прожарка мраморной котлеты", options: [
          { label: "Medium (сочная)", price: 0 },
          { label: "Medium Well / Well Done", price: 0 }
        ]},
        { group: "Допы с мангала", options: [
          { label: "Хрустящий бекон", price: 110 },
          { label: "Картофель фри к бургеру", price: 190 }
        ]}
      ]
    },
    {
      id: "burger-jack-daniels",
      category: "burgers",
      categoryLabel: "Бургеры с мангала",
      name: "Бургер Джек Дэниэлс",
      price: 770,
      weight: "340 г",
      badge: "Рейтинг 100%",
      tags: ["evening", "grill", "hit"],
      img: "assets/img/menu/burger-jack-daniels.jpg",
      desc: "Мраморная говядина с живых углей, расплавленный сыр чеддер, сладковато-пряный карамелизированный лук, фирменный соус Джек Дэниэлс и соус Америка.",
      modifiers: [
        { group: "Прожарка мраморной котлеты", options: [
          { label: "Medium (сочная)", price: 0 },
          { label: "Medium Well / Well Done", price: 0 }
        ]}
      ]
    },
    {
      id: "burger-beef-bacon",
      category: "burgers",
      categoryLabel: "Бургеры с мангала",
      name: "Бургер с говядиной и беконом",
      price: 710,
      weight: "320 г",
      badge: "",
      tags: ["evening", "grill"],
      img: "assets/img/menu/burger-beef-bacon.jpg",
      desc: "Сочная мраморная котлета, обжаренная на углях до дымка, подкопчённый хрустящий бекон, тягучий чеддер, свежие овощи и соус Америка.",
      modifiers: []
    },
    {
      id: "burger-beef",
      category: "burgers",
      categoryLabel: "Бургеры с мангала",
      name: "Биф-бургер с мраморной говядиной",
      price: 690,
      weight: "320 г",
      badge: "",
      tags: ["evening", "grill", "budget"],
      img: "assets/img/menu/burger-beef.jpg",
      desc: "Классика гриля: рубленая мраморная говядина на углях, обожжённый чеддер, свежие томаты, салат и фирменный соус на воздушной булочке.",
      modifiers: []
    },

    // --- МАНГАЛ И ШАШЛЫК ---
    {
      id: "shashlyk-pork",
      category: "mangal",
      categoryLabel: "На углях",
      name: "Шашлык из свиной шеи",
      price: 650,
      weight: "270 г",
      badge: "На живых углях",
      tags: ["evening", "grill", "hit"],
      img: "assets/img/menu/shashlyk-pork.jpg",
      desc: "Отборная свиная шея в авторском маринаде со специями, зажаренная на березовых углях до золотистой корочки. Подаётся на лаваше с красным маринованным луком, зеленью и фирменным соусом.",
      modifiers: [
        { group: "К шашлыку", options: [
          { label: "Доп. соус красный / белый", price: 70 },
          { label: "Тёплый лаваш", price: 60 }
        ]}
      ]
    },
    {
      id: "lula-beef",
      category: "mangal",
      categoryLabel: "На углях",
      name: "Люля-кебаб из говядины",
      price: 630,
      weight: "240 г",
      badge: "Хвалят в отзывах",
      tags: ["evening", "grill", "hit"],
      img: "assets/img/menu/lula-beef.jpg",
      desc: "Рубленая говядина со специями и зеленью, вымешанная вручную и обжаренная на открытом огне. Подаётся на тонком лаваше с маринованным луком и красным томатным соусом.",
      modifiers: []
    },
    {
      id: "lula-chicken",
      category: "mangal",
      categoryLabel: "На углях",
      name: "Люля-кебаб из курицы",
      price: 590,
      weight: "240 г",
      badge: "",
      tags: ["evening", "grill", "budget"],
      img: "assets/img/menu/lula-chicken.jpg",
      desc: "Сочный люля-кебаб из куриного бедра и филе с ароматными специями с мангала. Подаётся с хрустящим лавашом, маринованным красным луком и пикантным соусом.",
      modifiers: []
    },
    {
      id: "shashlyk-chicken",
      category: "mangal",
      categoryLabel: "На углях",
      name: "Шашлык куриный",
      price: 590,
      weight: "270 г",
      badge: "",
      tags: ["evening", "grill", "budget"],
      img: "assets/img/menu/shashlyk-chicken.jpg",
      desc: "Нежное куриное филе в пряном маринаде, приготовленное на углях, с лавашом, свежей зеленью, маринованным луком и томатным соусом.",
      modifiers: []
    },

    // --- ЗАВТРАКИ (эксклюзивно возвращены в онлайн) ---
    {
      id: "breakfast-syrniki",
      category: "breakfast",
      categoryLabel: "Завтраки с 11:00",
      name: "Сырники со сгущёнкой и лаймом",
      price: 560,
      weight: "250 г",
      badge: "Только напрямую",
      tags: ["morning", "budget", "hit"],
      img: "assets/img/uploaded/syrniki.jpg",
      desc: "Румяные домашние сырники из фермерского творога с нежным сливочным кремом, ягодным вареньем, сгущёнкой и свежей цедрой лайма.",
      modifiers: [
        { group: "К завтраку", options: [
          { label: "Добавить кофе на песке в дорогу", price: 0 }
        ]}
      ]
    },
    {
      id: "breakfast-omelet-salmon",
      category: "breakfast",
      categoryLabel: "Завтраки с 11:00",
      name: "Омлет с лососем и творожным сыром",
      price: 660,
      weight: "290 г",
      badge: "Лёгкий старт",
      tags: ["morning", "budget"],
      img: "assets/img/uploaded/omelet-salmon.jpg",
      desc: "Нежный завёрнутый омлет с ломтиками слабосолёного лосося, кремовым творожным сыром и свежим миксом из огурца и томатов.",
      modifiers: []
    },

    // --- ПАСТА ---
    {
      id: "pasta-carbonara",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Паста Карбонара",
      price: 690,
      weight: "310 г",
      badge: "",
      tags: ["evening", "budget"],
      img: "assets/img/menu/pasta-carbonara.jpg",
      desc: "Классические спагетти аль денте в бархатном соусе из сливок и яичного желтка, обжаренный бекон, аромат свежего тимьяна и стружка выдержанного пармезана.",
      modifiers: []
    },
    {
      id: "pasta-chicken-mush",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Паста с курицей и грибами",
      price: 690,
      weight: "310 г",
      badge: "",
      tags: ["evening", "budget"],
      img: "assets/img/menu/pasta-chicken-mush.jpg",
      desc: "Нежное куриное филе и обжаренные лесные грибы с шампиньонами в густом сливочном соусе, дополненные тёртым пармезаном и пряными травами.",
      modifiers: []
    },

    // --- САЛАТЫ ---
    {
      id: "salad-eggplant",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Хрустящие баклажаны с томатами",
      price: 590,
      weight: "230 г",
      badge: "Хит бистро",
      tags: ["evening", "budget", "hit"],
      img: "assets/img/menu/salad-eggplant.jpg",
      desc: "Золотистые кусочки баклажанов в хрустящей корочке, спелые узбекские томаты, свежая кинза, кунжут и пикантный азиатский сладко-острый соус.",
      modifiers: []
    },
    {
      id: "salad-caesar-shrimp",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Цезарь с тигровыми креветками",
      price: 710,
      weight: "230 г",
      badge: "",
      tags: ["evening"],
      img: "assets/img/menu/salad-caesar-shrimp.jpg",
      desc: "Креветки, обжаренные на масле с веточкой тимьяна, хрустящий микс романо и айсберга, томаты черри, пармезан и авторский соус Цезарь.",
      modifiers: []
    },
    {
      id: "salad-caesar-chicken",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Салат Цезарь с куриным филе",
      price: 640,
      weight: "230 г",
      badge: "",
      tags: ["evening", "budget"],
      img: "assets/img/menu/salad-caesar-chicken.jpg",
      desc: "Фирменная подача классического Цезаря: обжаренное куриное филе, свежие листья салата, сладкие черри, пшеничные гренки и пармезан.",
      modifiers: []
    },
    {
      id: "salad-greek",
      category: "pasta_salads",
      categoryLabel: "Паста и салаты",
      name: "Греческий салат",
      price: 540,
      weight: "230 г",
      badge: "",
      tags: ["morning", "evening", "budget"],
      img: "assets/img/menu/salad-greek.jpg",
      desc: "Свежие томаты, огурцы, сладкий перец, красный лук, маслины и сливочная фета с заправкой из оливкового масла и бальзамического уксуса.",
      modifiers: []
    }
  ],

  // Полный список позиций для заказа по категориям
  hallLedger: [
    {
      groupTitle: "Завтраки с 11:00 и супы",
      category: "breakfast",
      items: [
        { id: "hl-english", name: "Большой английский завтрак", note: "Два яйца, колбаска гриль, бекон с грибами, хашбрауны и овощи", price: 590, category: "breakfast" },
        { id: "hl-porridge", name: "Овсяная каша с бананом или яблоком", note: "Тёплый завтрак с фруктами на выбор", price: 490, category: "breakfast" },
        { id: "hl-toast-ham", name: "Тост с ветчиной и яйцом пашот", note: "Хрустящий хлеб, ветчина и нежный пашот", price: 490, category: "breakfast" },
        { id: "hl-fried-eggs", name: "Глазунья со свежими овощами", note: "Яйца, огурец, томаты и зелень", price: 490, category: "breakfast" },
        { id: "hl-omelet-bacon", name: "Омлет с хрустящим беконом и грибами", note: "Сытный горячий омлет", price: 560, category: "breakfast" },
        { id: "hl-omelet-shrimp", name: "Омлет с креветками и авокадо", note: "Нежный омлет со свежим авокадо", price: 660, category: "breakfast" },
        { id: "hl-toast-salmon", name: "Тост с лососем, пашот и сальсой Верде", note: "Авторская подача шефа", price: 660, category: "breakfast" },
        { id: "hl-soup-ch", name: "Домашний куриный суп", note: "Горячий бульон с лапшой и курицей", price: 490, category: "breakfast" },
        { id: "hl-soup-ty", name: "Том-ям с морепродуктами", note: "Остро-пряный хит на кокосовом молоке", price: 690, category: "breakfast" },
        { id: "hl-borsch", name: "Борщ и Солянка дня", note: "Домашние супы по меню дня", price: null, category: "breakfast" }
      ]
    },
    {
      groupTitle: "Френч-доги, бургеры, закуски и пицца",
      category: "burgers",
      items: [
        { id: "hl-hd-ch", name: "Френч-дог с курицей", note: "Удобно взять за руль или из OZON", price: 380, category: "burgers" },
        { id: "hl-hd-bf", name: "Френч-дог с говядиной", note: "Сочная колбаска и горячая булка", price: 420, category: "burgers" },
        { id: "hl-burger-ribs", name: "Бургер с рёберным мясом (хит зала)", note: "Особо отмечен гостями на Яндекс Картах", price: 770, category: "burgers" },
        { id: "hl-burger-blue", name: "Бургер блючиз", note: "Мраморная котлета и сыр с голубой плесенью", price: 770, category: "burgers" },
        { id: "hl-burger-xxl", name: "Бургер XXL", note: "Двойная порция мраморной говядины", price: 870, category: "burgers" },
        { id: "hl-fries-box", name: "Сырные палочки / фри / наггетсы / фри-бокс", note: "Горячие закуски к бургерам, пицце и в дорогу", price: null, category: "burgers" },
        { id: "hl-pizza-shrimp", name: "Пицца с креветкой", note: "480 г · сочные креветки на сливочном тесте", price: 860, category: "pizza" },
        { id: "hl-pizza-caesar", name: "Пицца Цезарь", note: "480 г · с хрустящим айсбергом и курицей", price: 790, category: "pizza" },
        { id: "hl-pizza-veg", name: "Пицца овощная", note: "480 г · сезонные овощи и моцарелла", price: 690, category: "pizza" }
      ]
    },
    {
      groupTitle: "Дополнительные пасты и салаты",
      category: "pasta_salads",
      items: [
        { id: "hl-pasta-shrimp", name: "Паста с креветками", note: "В сливочно-чесночном соусе", price: 760, category: "pasta_salads" },
        { id: "hl-pasta-sea", name: "Паста с морепродуктами", note: "Морской коктейль и пармезан", price: 760, category: "pasta_salads" },
        { id: "hl-pasta-bacon", name: "Паста с беконом и томатами", note: "Насыщенный томатно-сливочный вкус", price: 760, category: "pasta_salads" },
        { id: "hl-pasta-salmon", name: "Паста с лососем и брокколи", note: "Сливочный соус и филе лосося", price: 760, category: "pasta_salads" },
        { id: "hl-pasta-ribs", name: "Паста с рёберным мясом", note: "Томлёная говядина с пастой", price: 760, category: "pasta_salads" },
        { id: "hl-sal-veg", name: "Овощной салат с йогуртовой заправкой", note: "Лёгкий свежий микс", price: 490, category: "pasta_salads" },
        { id: "hl-sal-green", name: "Большой зелёный салат", note: "Авокадо, брокколи и свежая зелень", price: 710, category: "pasta_salads" },
        { id: "hl-sal-bulgur", name: "Салат с булгуром и курицей", note: "Питательный салат на обед", price: 710, category: "pasta_salads" },
        { id: "hl-sal-salmon", name: "Салат с лососем и авокадо", note: "В яркой цитрусовой заправке", price: 710, category: "pasta_salads" }
      ]
    },
    {
      groupTitle: "Кофе на песке, чай и гриль на огне",
      category: "drinks",
      items: [
        { id: "hl-coffee-sand", name: "Кофе на горячем песке", note: "Тот самый кофе в турке, ради которого сворачивают с А-121", price: null, category: "drinks" },
        { id: "hl-tea-pot", name: "Листовой чай в чайнике / с собой", note: "Подаётся в зале и навынос в стакане", price: null, category: "drinks" },
        { id: "hl-salmon-fire", name: "Стейк лосося на открытом огне", note: "Из раздела «Мангал», готовим под заказ", price: null, category: "mangal" },
        { id: "hl-veg-fire", name: "Овощи гриль и картофель бейби на огне", note: "Гарнир с дымком к шашлыку и люля", price: null, category: "mangal" }
      ]
    }
  ],

  combos: [
    {
      id: "combo-margarita-2x1",
      tag: "Официальная акция 2=1",
      title: "Две пиццы Маргарита",
      desc: "Акция 1+1 = 2 на классическую Маргариту (2 × 460 г). Выгодно для семейного ужина в КП.",
      price: 690,
      oldPrice: 1380,
      img: "assets/img/menu/pizza-margarita.jpg"
    },
    {
      id: "combo-morning-skotnoe",
      tag: "Завтрак с 11:00",
      title: "Сырники в Скотном + Хачапури к чаю",
      desc: "Сырники со сгущёнкой и лаймовой цедрой + ароматный хачапури по-аджарски к чаю или кофе на песке.",
      price: 1250,
      oldPrice: null,
      img: "assets/img/uploaded/syrniki.jpg"
    },
    {
      id: "combo-mangal-company",
      tag: "Для компании в ЖК/КП",
      title: "Большой загородный сет с угля",
      desc: "Пицца с рёберным мясом + шашлык из свиной шеи + люля-кебаб из говядины. Хватит на 3–4 человек.",
      price: 2140,
      oldPrice: null,
      img: "assets/img/menu/shashlyk-pork.jpg"
    }
  ],

  reviews: [
    {
      author: "Юлия",
      badge: "Знаток города 5 ур. · Яндекс Карты",
      date: "27 сентября",
      stars: 5,
      quote: "Благодарю всевышнего, что проложил к вам дорогу 🙏🏼 Прекрасный повар. Самая вкусная пицца в моей жизни."
    },
    {
      author: "Anastasiiia.0",
      badge: "Дегустатор 3 ур. · Яндекс Карты",
      date: "18 июня",
      stars: 5,
      quote: "Вкусно, мило, недорого — есть уборные, что большой плюс в дороге. Кофе на песке — ради него я готова каждый раз заезжать."
    },
    {
      author: "Семен Ш.",
      badge: "Знаток города 5 ур. · Яндекс Карты",
      date: "9 сентября",
      stars: 5,
      quote: "Один из самых вкусных бургеров за последнее время! Очень рекомендую попробовать бургер с реберным мясом."
    },
    {
      author: "Андрей Радионов",
      badge: "Дегустатор 3 ур. · Яндекс Карты",
      date: "18 июня",
      stars: 5,
      quote: "Хорошее местечко для придорожного кафе. Хочу выделить бургеры и люля — огонь просто. Спасибо персоналу за скорость отдачи."
    },
    {
      author: "Сергей",
      badge: "Яндекс Еда",
      date: "3 мая",
      stars: 5,
      quote: "Самые вкусные бургеры в округе, особенно грибной."
    },
    {
      author: "Кристина Дмитриевна",
      badge: "Знаток города 6 ур. · Яндекс Карты",
      date: "9 октября",
      stars: 5,
      quote: "Отличное заведение, все очень вкусно, персонал замечательный, обязательно придём ещё."
    }
  ]
};
