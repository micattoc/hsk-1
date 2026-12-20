// HSK 1 vocabulary card data. No sentence templates are stored here.
// Format: [id, hanzi, pinyin, pos, english, cluster, scene]
const RAW_CARDS = [
  [
    1,
    "爱",
    "ài",
    "verb",
    "to love",
    "1",
    "a young woman smiling warmly while hugging her mother in a bright living room"
  ],
  [
    2,
    "八",
    "bā",
    "number",
    "eight",
    "3",
    "a wall clock showing eight o'clock in a sunlit kitchen"
  ],
  [
    3,
    "爸爸",
    "bàba",
    "noun",
    "dad",
    "4",
    "a middle-aged father wearing a casual shirt working at a desk near a window"
  ],
  [
    4,
    "吧",
    "ba",
    "auxiliary",
    "particle indicating suggestion, confirmation, or hesitation",
    "5",
    "two friends gesturing toward a cozy tea table suggesting they sit and have tea"
  ],
  [
    5,
    "白天",
    "báitiān",
    "noun",
    "daytime",
    "3",
    "bright midday sunlight streaming across a quiet neighborhood street"
  ],
  [
    6,
    "百",
    "bǎi",
    "number",
    "hundred",
    "3",
    "a customer holding a price tag inside a neighborhood clothing shop"
  ],
  [
    7,
    "半",
    "bàn",
    "number、(adverb)",
    "half; (half, semi-)",
    "3",
    "a wristwatch showing half past two resting beside a notebook on a cafe table"
  ],
  [
    8,
    "包子",
    "bāozi",
    "noun",
    "steamed stuffed bun",
    "1",
    "fresh warm steamed stuffed buns in a bamboo steamer on a wooden breakfast table"
  ],
  [
    9,
    "杯子",
    "bēizi",
    "noun",
    "cup, glass",
    "1",
    "a clear glass cup filled with water sitting on a clean wooden dining table"
  ],
  [
    10,
    "本",
    "běn",
    "classifier",
    "measure word for books",
    "3",
    "a person holding a single paperback book at a sunlit bookstore counter"
  ],
  [
    11,
    "边",
    "biān",
    "noun、suffix",
    "side; suffix indicating direction",
    "2",
    "a pedestrian pointing toward a tree-lined street beside a local school gate"
  ],
  [
    12,
    "病",
    "bìng",
    "noun、verb",
    "illness, disease; to be ill",
    "1",
    "a person resting on a sofa with a warm cup of water and tissues nearby"
  ],
  [
    13,
    "不",
    "bù",
    "adverb",
    "not, no",
    "5",
    "a smiling person politely shaking their head and waving a hand away from a teapot"
  ],
  [
    14,
    "不客气",
    "bú kèqi",
    "phrase",
    "you're welcome",
    "6",
    "a shopkeeper smiling warmly as a customer thanks them at the counter"
  ],
  [
    15,
    "不要",
    "búyào",
    "adverb",
    "don't, not want",
    "5",
    "a teacher gently placing a finger to her lips in a quiet sunlit library"
  ],
  [
    16,
    "菜",
    "cài",
    "noun",
    "vegetable, dish",
    "1",
    "several freshly cooked home-style dishes arranged on a family dining table"
  ],
  [
    17,
    "茶",
    "chá",
    "noun",
    "tea",
    "1",
    "a ceramic cup of hot green tea steaming gently on a cafe table"
  ],
  [
    18,
    "唱",
    "chàng",
    "verb",
    "to sing",
    "1",
    "a young woman happily singing along in a sunlit living room"
  ],
  [
    19,
    "超市",
    "chāoshì",
    "noun",
    "supermarket",
    "2",
    "a shopper pushing a basket down a bright produce aisle in a neighborhood supermarket"
  ],
  [
    20,
    "车",
    "chē",
    "noun",
    "vehicle, car",
    "1",
    "everyday city traffic moving along a tree-lined street in soft daylight"
  ],
  [
    21,
    "吃",
    "chī",
    "verb",
    "to eat",
    "1",
    "a person holding chopsticks over a warm bowl of steamed rice at a home table"
  ],
  [
    22,
    "出租车",
    "chūzūchē",
    "noun",
    "taxi",
    "1",
    "a passenger stepping into a clean city taxi parked beside a sidewalk"
  ],
  [
    23,
    "穿",
    "chuān",
    "verb",
    "to wear",
    "1",
    "a young woman adjusting a neat new jacket in front of an entryway mirror"
  ],
  [
    24,
    "打电话",
    "dǎ diànhuà",
    "phrase",
    "to make a phone call",
    "1",
    "a man standing near a sunlit balcony holding a phone to his ear while smiling"
  ],
  [
    25,
    "大",
    "dà",
    "adjective",
    "big",
    "6",
    "a spacious, airy living room with large windows and natural morning light"
  ],
  [
    26,
    "大家",
    "dàjiā",
    "pronoun",
    "everyone",
    "4",
    "a smiling teacher greeting a small group of attentive students in a classroom"
  ],
  [
    27,
    "大学",
    "dàxué",
    "noun",
    "university",
    "2",
    "students walking across a brick university courtyard shaded by green trees"
  ],
  [
    28,
    "大学生",
    "dàxuéshēng",
    "noun",
    "university student",
    "4",
    "a young university student carrying a backpack and books on campus"
  ],
  [
    29,
    "到",
    "dào",
    "verb",
    "to arrive",
    "1",
    "a student stepping up to a brick school entrance in morning sunlight"
  ],
  [
    30,
    "的",
    "de",
    "auxiliary",
    "possessive or modifying particle",
    "5",
    "a desk with an open textbook and a handwritten name on the cover"
  ],
  [
    31,
    "第",
    "dì",
    "prefix",
    "prefix for ordinal numbers",
    "3",
    "a desk calendar with the first day of the month circled in ink"
  ],
  [
    32,
    "弟弟",
    "dìdi",
    "noun",
    "younger brother",
    "4",
    "a young boy smiling while playing with wooden blocks on a living room rug"
  ],
  [
    33,
    "点",
    "diǎn",
    "classifier、(noun)",
    "o'clock (point, dot)",
    "3",
    "a person glancing at a watch reading nine o'clock while holding a coffee bag"
  ],
  [
    34,
    "店",
    "diàn",
    "noun",
    "shop, store",
    "2",
    "the glass storefront of a tidy neighborhood shop on a sunny afternoon"
  ],
  [
    35,
    "电话",
    "diànhuà",
    "noun",
    "telephone, phone call",
    "1",
    "a telephone resting on a side table beside a small lamp"
  ],
  [
    36,
    "电脑",
    "diànnǎo",
    "noun",
    "computer",
    "1",
    "an open laptop computer on a clean wooden home desk near a window"
  ],
  [
    37,
    "电视",
    "diànshì",
    "noun",
    "television",
    "1",
    "a man relaxing on a living room sofa watching the evening news on television"
  ],
  [
    38,
    "电影",
    "diànyǐng",
    "noun",
    "movie, film",
    "1",
    "two friends walking out of a theater lobby chatting about a film"
  ],
  [
    39,
    "电影院",
    "diànyǐngyuàn",
    "noun",
    "cinema",
    "2",
    "people standing near the warm evening entrance of a city cinema"
  ],
  [
    40,
    "东西",
    "dōngxi",
    "noun",
    "thing, object",
    "1",
    "a woman carrying a canvas tote bag filled with fresh groceries on a sidewalk"
  ],
  [
    41,
    "都",
    "dōu",
    "adverb",
    "all, both",
    "5",
    "three classmates laughing together over Chinese flashcards at a table"
  ],
  [
    42,
    "读",
    "dú",
    "verb",
    "to read",
    "1",
    "a student reading aloud from a printed Mandarin sheet at a wooden desk"
  ],
  [
    43,
    "读书",
    "dúshū",
    "verb",
    "to read a book",
    "1",
    "a young man seated by a sunlit window quietly reading a paperback book"
  ],
  [
    44,
    "对",
    "duì",
    "adjective、preposition、(verb、classifier)",
    "correct, right; to, toward, for; (to treat; pair)",
    "6",
    "a teacher nodding approvingly at a student's notebook during a lesson"
  ],
  [
    45,
    "对不起",
    "duìbuqǐ",
    "verb",
    "sorry",
    "6",
    "a man apologizing politely with a slight bow as he arrives at a cafe table"
  ],
  [
    46,
    "多",
    "duō",
    "adjective、verb、pronoun、(number、adverb)",
    "many, much; to have more; how many, how much; (more, over)",
    "6",
    "a lively weekend farmers market with shoppers browsing fruit stalls"
  ],
  [
    47,
    "多少",
    "duōshao",
    "pronoun",
    "how many, how much",
    "5",
    "a shopper holding up an apple and asking the vendor for the price"
  ],
  [
    48,
    "儿子",
    "érzi",
    "noun",
    "son",
    "4",
    "a smiling father standing beside his young son in a sunny park"
  ],
  [
    49,
    "二",
    "èr",
    "number",
    "two",
    "3",
    "a wooden apartment door with a clean brass number two plaque"
  ],
  [
    50,
    "饭",
    "fàn",
    "noun",
    "cooked rice, meal",
    "1",
    "a mother stirring a warm home-cooked meal in a sunlit kitchen"
  ],
  [
    51,
    "饭店",
    "fàndiàn",
    "noun",
    "restaurant",
    "2",
    "friends sharing dishes around a warm wooden table in a neighborhood restaurant"
  ],
  [
    52,
    "房间",
    "fángjiān",
    "noun",
    "room",
    "2",
    "a cozy, tidy bedroom with a single bed, desk, and soft morning window light"
  ],
  [
    53,
    "非常",
    "fēicháng",
    "adverb",
    "very, extremely",
    "6",
    "a pedestrian in a wool coat and scarf walking on a crisp winter morning"
  ],
  [
    54,
    "飞机",
    "fēijī",
    "noun",
    "airplane",
    "1",
    "a traveler looking out a terminal window at a passenger plane on the tarmac"
  ],
  [
    55,
    "分",
    "fēn",
    "classifier、(verb、noun)",
    "minute; (to divide, to separate; component, part)",
    "3",
    "a digital train station clock showing 10:05 above commuters"
  ],
  [
    56,
    "分钟",
    "fēnzhōng",
    "classifier",
    "minute - how long something lasts",
    "3",
    "a person walking along a tree-lined path checking a wristwatch"
  ],
  [
    57,
    "高兴",
    "gāoxìng",
    "adjective",
    "happy, glad",
    "6",
    "two colleagues smiling warmly while shaking hands outside an office building"
  ],
  [
    58,
    "歌",
    "gē",
    "noun",
    "song",
    "1",
    "a person wearing headphones looking out a train window with a relaxed smile"
  ],
  [
    59,
    "哥哥",
    "gēge",
    "noun",
    "older brother",
    "4",
    "a young male doctor in a white coat smiling in a bright clinic hallway"
  ],
  [
    60,
    "个",
    "gè",
    "classifier",
    "measure word for general objects",
    "3",
    "a single fresh red apple resting on a light wood kitchen table"
  ],
  [
    61,
    "给",
    "gěi",
    "verb、(preposition)",
    "to give; (to, for)",
    "1",
    "a friend handing a paperback book across a wooden cafe table"
  ],
  [
    62,
    "公司",
    "gōngsī",
    "noun",
    "company",
    "2",
    "office workers entering a sunlit modern brick office building in the morning"
  ],
  [
    63,
    "工作",
    "gōngzuò",
    "verb、noun",
    "work; to work",
    "1",
    "a healthcare worker reviewing notes at a sunlit reception desk"
  ],
  [
    64,
    "狗",
    "gǒu",
    "noun",
    "dog",
    "1",
    "a friendly small brown dog sitting patiently on a sunny porch"
  ],
  [
    65,
    "贵",
    "guì",
    "adjective",
    "expensive",
    "6",
    "a shopper looking closely at a price tag inside a boutique"
  ],
  [
    66,
    "国",
    "guó",
    "noun",
    "country",
    "2",
    "scenic city skyline and green hills bathed in golden morning light"
  ],
  [
    67,
    "还",
    "hái",
    "adverb",
    "still, also; quite",
    "5",
    "a runner reaching for a second glass of water on a kitchen counter"
  ],
  [
    68,
    "孩子",
    "háizi",
    "noun",
    "child",
    "4",
    "a cheerful young child drawing with crayons on a wooden floor"
  ],
  [
    69,
    "汉语",
    "Hànyǔ",
    "noun",
    "Chinese language",
    "1",
    "an open Chinese textbook beside a warm mug of tea on a study desk"
  ],
  [
    70,
    "汉字",
    "Hànzì",
    "noun",
    "Chinese character",
    "1",
    "a hand holding a fountain pen neatly writing Chinese characters on grid paper"
  ],
  [
    71,
    "好",
    "hǎo",
    "adjective、(adverb)、(verb)",
    "good; (well); (to be fond of)",
    "6",
    "clear blue sky with soft white clouds over a peaceful neighborhood park"
  ],
  [
    72,
    "好吃",
    "hǎochī",
    "adjective",
    "delicious, tasty",
    "6",
    "steaming bowls of freshly prepared dumplings and vegetables on a table"
  ],
  [
    73,
    "好看",
    "hǎokàn",
    "adjective",
    "good-looking",
    "6",
    "a neat linen jacket hanging in soft natural light by a closet"
  ],
  [
    74,
    "好听",
    "hǎotīng",
    "adjective",
    "pleasant to listen to",
    "6",
    "a person smiling softly while listening to acoustic music at home"
  ],
  [
    75,
    "好玩儿",
    "hǎowánr",
    "adjective",
    "fun, amusing",
    "6",
    "friends laughing together while playing a board game in a bright cafe"
  ],
  [
    76,
    "号",
    "hào",
    "noun、classifier",
    "number; measure word for people, items",
    "3",
    "a paper desk calendar flipped to the eighth day of May"
  ],
  [
    77,
    "喝",
    "hē",
    "verb",
    "to drink",
    "1",
    "a woman lifting a warm ceramic cup of tea to take a sip by a window"
  ],
  [
    78,
    "和",
    "hé",
    "preposition、conjunction",
    "and, with",
    "5",
    "a husband and wife preparing vegetables together in a bright kitchen"
  ],
  [
    79,
    "很",
    "hěn",
    "adverb",
    "very",
    "6",
    "a smiling student holding a graded paper outside a classroom"
  ],
  [
    80,
    "后",
    "hòu",
    "noun",
    "behind, later",
    "2",
    "a peaceful living room armchair bathed in afternoon light"
  ],
  [
    81,
    "回",
    "huí",
    "verb、(classifier)",
    "to return; (measure word for times)",
    "1",
    "a commuter walking up the front steps of an apartment building at dusk"
  ],
  [
    82,
    "会",
    "huì",
    "verb",
    "can, to be able to",
    "5",
    "two people having a relaxed conversation in Mandarin at a cafe"
  ],
  [
    83,
    "火车",
    "huǒchē",
    "noun",
    "train",
    "1",
    "passengers waiting calmly on a sunlit railway platform beside a sleek train"
  ],
  [
    84,
    "鸡蛋",
    "jīdàn",
    "noun",
    "egg",
    "1",
    "a simple white ceramic plate with a freshly boiled egg on a breakfast table"
  ],
  [
    85,
    "几",
    "jǐ",
    "pronoun、number",
    "how many, a few",
    "5",
    "a student glancing up at a classroom clock during morning study"
  ],
  [
    86,
    "家",
    "jiā",
    "noun、classifier、(suffix)",
    "home, family; measure word for families; (suffix indicating a person specializing in something)",
    "2",
    "a warm sunlit living room with houseplants and a cozy sofa"
  ],
  [
    87,
    "家人",
    "jiārén",
    "noun",
    "family member",
    "4",
    "a multi-generational family smiling together at a weekend dinner table"
  ],
  [
    88,
    "见",
    "jiàn",
    "verb",
    "to see",
    "1",
    "two coworkers waving goodbye outside an office lobby in the late afternoon"
  ],
  [
    89,
    "件",
    "jiàn",
    "classifier",
    "measure word for items",
    "3",
    "a neatly folded cotton sweater resting on a wooden shelf"
  ],
  [
    90,
    "饺子",
    "jiǎozi",
    "noun",
    "dumpling",
    "1",
    "a plate of homemade boiled dumplings beside a small dish of dipping sauce"
  ],
  [
    91,
    "叫",
    "jiào",
    "verb、(preposition)",
    "to be called, to call; to make; (by)",
    "1",
    "a person writing their name on a paper name tag at a workshop"
  ],
  [
    92,
    "姐姐",
    "jiějie",
    "noun",
    "older sister",
    "4",
    "a friendly young woman in scrubs smiling in a bright clinic corridor"
  ],
  [
    93,
    "今年",
    "jīnnián",
    "noun",
    "this year",
    "3",
    "a person lighting candles on a small birthday cake at home"
  ],
  [
    94,
    "今天",
    "jīntiān",
    "noun",
    "today",
    "3",
    "morning sunlight hitting a daily planner open on a wooden table"
  ],
  [
    95,
    "九",
    "jiǔ",
    "number",
    "nine",
    "3",
    "students entering a bright lecture room just before nine in the morning"
  ],
  [
    96,
    "觉得",
    "juéde",
    "verb",
    "to feel, to think",
    "1",
    "a commuter rubbing their hands together on a chilly morning street"
  ],
  [
    97,
    "开",
    "kāi",
    "verb",
    "to open",
    "1",
    "a hand reaching for the brass handle of a sunlit wooden apartment door"
  ],
  [
    98,
    "开车",
    "kāichē",
    "verb",
    "to drive",
    "1",
    "a man seated calmly in the driver's seat with hands on the steering wheel"
  ],
  [
    99,
    "看",
    "kàn",
    "verb",
    "to see, to look",
    "1",
    "a person sitting in a cafe chair attentively reading an open book"
  ],
  [
    100,
    "看病",
    "kànbìng",
    "verb",
    "to see a doctor",
    "1",
    "a patient speaking calmly with a doctor at a clinic desk"
  ],
  [
    101,
    "看见",
    "kànjiàn",
    "verb",
    "to see",
    "1",
    "a student waving across a sunny courtyard after spotting their teacher"
  ],
  [
    102,
    "可以",
    "kěyǐ",
    "verb、adjective",
    "can, may; okay, fine",
    "5",
    "a traveler politely gesturing toward an empty seat on a commuter train"
  ],
  [
    103,
    "课",
    "kè",
    "noun",
    "class, lesson",
    "1",
    "a small language classroom with a whiteboard and notebooks on desks"
  ],
  [
    104,
    "口",
    "kǒu",
    "noun、classifier",
    "measure word for family members (bites, mouth)",
    "3",
    "a family of four smiling together on a living room sofa"
  ],
  [
    105,
    "块",
    "kuài",
    "classifier",
    "measure word for pieces, chunks, money",
    "3",
    "a customer handing a ten-yuan note at a neighborhood tea counter"
  ],
  [
    106,
    "来",
    "lái",
    "verb",
    "to come",
    "1",
    "two friends greeting each other warmly at an open apartment doorway"
  ],
  [
    107,
    "老师",
    "lǎoshī",
    "noun",
    "teacher",
    "4",
    "a friendly Mandarin teacher smiling beside a chalkboard"
  ],
  [
    108,
    "了",
    "le",
    "auxiliary",
    "particle indicating completed action or change of state",
    "5",
    "an empty breakfast plate beside a finished cup of tea in morning sun"
  ],
  [
    109,
    "冷",
    "lěng",
    "adjective",
    "cold",
    "6",
    "a person wrapping a warm knit scarf around their neck on a crisp morning"
  ],
  [
    110,
    "里",
    "lǐ",
    "noun",
    "inside, in, mile",
    "2",
    "a stack of textbooks resting neatly inside a quiet bedroom"
  ],
  [
    111,
    "两",
    "liǎng",
    "number",
    "two",
    "3",
    "two fresh red apples sitting side by side on a ceramic plate"
  ],
  [
    112,
    "零",
    "líng",
    "number",
    "zero",
    "3",
    "a frost-kissed park bench on a calm winter morning"
  ],
  [
    113,
    "六",
    "liù",
    "number",
    "six",
    "3",
    "office workers leaving a glass lobby into warm late-afternoon light"
  ],
  [
    114,
    "妈妈",
    "māma",
    "noun",
    "mom",
    "4",
    "a smiling mother chopping fresh vegetables on a wooden kitchen board"
  ],
  [
    115,
    "吗",
    "ma",
    "auxiliary",
    "question particle",
    "5",
    "a young person chatting inquisitively with a student carrying a backpack"
  ],
  [
    116,
    "买",
    "mǎi",
    "verb",
    "to buy",
    "1",
    "a shopper selecting fresh oranges at an outdoor fruit stand"
  ],
  [
    117,
    "卖",
    "mài",
    "verb",
    "to sell",
    "1",
    "neat tins of loose-leaf tea arranged on wooden shelves in a shop"
  ],
  [
    118,
    "忙",
    "máng",
    "adjective、verb",
    "busy; to be busy",
    "6",
    "a desk worker typing on a laptop with a notebook and tea mug beside them"
  ],
  [
    119,
    "猫",
    "māo",
    "noun",
    "cat",
    "1",
    "a calm tabby cat curled up sleeping on a wooden dining chair"
  ],
  [
    120,
    "没关系",
    "méi guānxi",
    "phrase",
    "never mind, it's okay",
    "6",
    "a smiling friend reassuring someone with a relaxed wave of the hand"
  ],
  [
    121,
    "没事",
    "méishì",
    "verb",
    "to have nothing to do, it doesn't matter",
    "6",
    "a person lounging peacefully on a sunny balcony reading a magazine"
  ],
  [
    122,
    "没有",
    "méiyǒu",
    "verb、adverb",
    "to not have; have not",
    "5",
    "a person looking inside an empty leather wallet at a cafe table"
  ],
  [
    123,
    "妹妹",
    "mèimei",
    "noun",
    "younger sister",
    "4",
    "a young girl smiling brightly while holding a red balloon in a park"
  ],
  [
    124,
    "们",
    "men",
    "suffix",
    "plural suffix for pronouns and nouns",
    "5",
    "a group of three smiling classmates walking together after school"
  ],
  [
    125,
    "米饭",
    "mǐfàn",
    "noun",
    "cooked rice",
    "1",
    "a steaming white porcelain bowl of fluffy cooked rice on a wooden table"
  ],
  [
    126,
    "面包",
    "miànbāo",
    "noun",
    "bread",
    "1",
    "two golden freshly baked loaves of bread resting on a bakery paper bag"
  ],
  [
    127,
    "面条儿",
    "miàntiáor",
    "noun",
    "noodles",
    "1",
    "a steaming ceramic bowl of hand-pulled noodles with green onions"
  ],
  [
    128,
    "明年",
    "míngnián",
    "noun",
    "next year",
    "3",
    "a traveler tracing a route on a paper map beside a passport"
  ],
  [
    129,
    "明天",
    "míngtiān",
    "noun",
    "tomorrow",
    "3",
    "an evening desk with tomorrow's schedule written neatly in a planner"
  ],
  [
    130,
    "名字",
    "míngzi",
    "noun",
    "name",
    "4",
    "two new acquaintances introducing themselves warmly in an office lobby"
  ],
  [
    131,
    "哪",
    "nǎ",
    "pronoun",
    "which",
    "5",
    "two travelers smiling and chatting over coffee at a hostel table"
  ],
  [
    132,
    "哪个",
    "nǎge",
    "pronoun",
    "which one",
    "5",
    "a customer pointing between two ceramic teacups on a shop counter"
  ],
  [
    133,
    "哪里",
    "nǎlǐ",
    "pronoun",
    "where",
    "5",
    "a pedestrian holding a phone map asking a local for directions on a street"
  ],
  [
    134,
    "哪儿",
    "nǎr",
    "pronoun",
    "where",
    "5",
    "two neighbors greeting each other on a sunny residential sidewalk"
  ],
  [
    135,
    "哪些",
    "nǎxiē",
    "pronoun",
    "which ones",
    "5",
    "a row of colorful paperback books neatly lined up on a bookstore shelf"
  ],
  [
    136,
    "那",
    "nà",
    "pronoun、（conjunction）",
    "that; (then)",
    "5",
    "a person pointing across a sunlit parking lot toward a silver sedan"
  ],
  [
    137,
    "那边",
    "nàbiān",
    "pronoun",
    "over there",
    "2",
    "a local shopkeeper pointing down a sunny street corner"
  ],
  [
    138,
    "那个",
    "nàge",
    "pronoun",
    "that one",
    "5",
    "a customer pointing at a fresh loaf of bread behind a bakery glass case"
  ],
  [
    139,
    "那里",
    "nàlǐ",
    "pronoun",
    "there",
    "2",
    "a student gesturing toward a teacher standing by a sunlit classroom door"
  ],
  [
    140,
    "那儿",
    "nàr",
    "pronoun",
    "there",
    "2",
    "a person waving toward a friend seated at an outdoor cafe table"
  ],
  [
    141,
    "那些",
    "nàxiē",
    "pronoun",
    "those",
    "5",
    "a wooden crate filled with bright red apples at a street market"
  ],
  [
    142,
    "男",
    "nán",
    "adjective",
    "male",
    "4",
    "a tall male college student carrying a book outside a campus hall"
  ],
  [
    143,
    "男朋友",
    "nánpéngyou",
    "noun",
    "boyfriend",
    "4",
    "a young couple walking and smiling together along a leafy park path"
  ],
  [
    144,
    "呢",
    "ne",
    "auxiliary",
    "question or continuation particle",
    "5",
    "two friends sitting on a park bench chatting over afternoon tea"
  ],
  [
    145,
    "能",
    "néng",
    "verb",
    "can, be able to",
    "5",
    "a smiling person checking a weekend calendar on their kitchen counter"
  ],
  [
    146,
    "你",
    "nǐ",
    "pronoun",
    "you",
    "4",
    "two classmates greeting each other warmly on the first day of class"
  ],
  [
    147,
    "你好",
    "nǐ hǎo",
    "phrase",
    "hello",
    "6",
    "a polite traveler smiling and greeting a passerby on a clean city street"
  ],
  [
    148,
    "你们",
    "nǐmen",
    "pronoun",
    "you plural",
    "4",
    "a teacher smiling while speaking with three students at a desk"
  ],
  [
    149,
    "年",
    "nián",
    "noun、classifier",
    "year; measure word for years",
    "3",
    "a stack of well-used Chinese workbooks beside a desk lamp"
  ],
  [
    150,
    "您",
    "nín",
    "pronoun",
    "you",
    "4",
    "a younger host politely offering a comfortable armchair to an older guest"
  ],
  [
    151,
    "牛奶",
    "niúnǎi",
    "noun",
    "milk",
    "1",
    "a clear glass of fresh white milk beside a slice of toast on a sunlit table"
  ],
  [
    152,
    "女",
    "nǚ",
    "adjective",
    "female",
    "4",
    "a kind female physician speaking calmly with a patient in a bright office"
  ],
  [
    153,
    "女儿",
    "nǚ'ér",
    "noun",
    "daughter",
    "4",
    "a smiling mother holding hands with her young daughter on a sunny sidewalk"
  ],
  [
    154,
    "女朋友",
    "nǚpéngyou",
    "noun",
    "girlfriend",
    "4",
    "a young woman smiling over a cup of tea across a cafe table"
  ],
  [
    155,
    "女士",
    "nǚshì",
    "noun",
    "lady, Ms.",
    "4",
    "a poised woman in smart casual attire holding a folder in an office hallway"
  ],
  [
    156,
    "朋友",
    "péngyou",
    "noun",
    "friend",
    "4",
    "two longtime friends laughing together on a sunny neighborhood walk"
  ],
  [
    157,
    "便宜",
    "piányi",
    "adjective",
    "cheap",
    "6",
    "a happy shopper holding up a simple cotton shirt at an outdoor market"
  ],
  [
    158,
    "漂亮",
    "piàoliang",
    "adjective",
    "beautiful",
    "6",
    "a young woman in a bright linen dress walking past sunlit flowerpots"
  ],
  [
    159,
    "苹果",
    "píngguǒ",
    "noun",
    "apple",
    "1",
    "a single fresh red apple sitting on a clean light-wooden kitchen table next to a notebook"
  ],
  [
    160,
    "七",
    "qī",
    "number",
    "seven",
    "3",
    "morning sunlight streaming past curtains onto an alarm clock showing seven"
  ],
  [
    161,
    "起床",
    "qǐchuáng",
    "verb",
    "to get up",
    "1",
    "a person sitting on the edge of a neat bed stretching in warm morning light"
  ],
  [
    162,
    "千",
    "qiān",
    "number",
    "thousand",
    "3",
    "a sleek smartphone resting on a wooden electronics shop display counter"
  ],
  [
    163,
    "前",
    "qián",
    "noun",
    "front, before",
    "2",
    "a student standing on the sidewalk in front of a brick school gate"
  ],
  [
    164,
    "钱",
    "qián",
    "noun",
    "money",
    "3",
    "a few crisp banknotes and coins resting next to a receipt on a cafe table"
  ],
  [
    165,
    "请",
    "qǐng",
    "verb",
    "please",
    "6",
    "a host smiling while pouring hot tea into a guest's ceramic cup"
  ],
  [
    166,
    "请问",
    "qǐngwèn",
    "verb",
    "may I ask",
    "6",
    "a traveler politely tapping a wristwatch while asking a local for the time"
  ],
  [
    167,
    "去",
    "qù",
    "verb",
    "to go",
    "1",
    "a person walking toward a charming neighborhood bookstore with glass windows"
  ],
  [
    168,
    "去年",
    "qùnián",
    "noun",
    "last year",
    "3",
    "printed travel snapshots spread out beside a notebook on a wooden desk"
  ],
  [
    169,
    "热",
    "rè",
    "adjective",
    "hot",
    "6",
    "a pedestrian shading their eyes with a hand on a bright sunny summer sidewalk"
  ],
  [
    170,
    "人",
    "rén",
    "noun",
    "person",
    "4",
    "everyday shoppers browsing fruit and vegetables inside a busy neighborhood store"
  ],
  [
    171,
    "认识",
    "rènshi",
    "verb",
    "to know, to recognize",
    "1",
    "two acquaintances smiling in recognition as they pass on a sunlit street"
  ],
  [
    172,
    "日",
    "rì",
    "classifier、(noun)",
    "measure word for days; (sun)",
    "3",
    "a clean wall calendar open to May first in morning sunlight"
  ],
  [
    173,
    "三",
    "sān",
    "number",
    "three",
    "3",
    "three hardcover books stacked neatly on a wooden study desk"
  ],
  [
    174,
    "商店",
    "shāngdiàn",
    "noun",
    "store, shop",
    "2",
    "a corner convenience store glowing softly in natural afternoon light"
  ],
  [
    175,
    "上",
    "shàng",
    "noun、verb",
    "up, above; to go up",
    "2",
    "a small white cat sitting calmly atop a sturdy wooden dining table"
  ],
  [
    176,
    "上班",
    "shàngbān",
    "verb",
    "to go to work",
    "1",
    "a commuter carrying a briefcase walking briskly past a subway entrance at morning"
  ],
  [
    177,
    "上课",
    "shàngkè",
    "verb",
    "to attend class",
    "1",
    "students seated at wooden desks opening notebooks as class begins"
  ],
  [
    178,
    "上午",
    "shàngwǔ",
    "noun",
    "morning",
    "3",
    "bright morning sunlight falling across an open notebook and tea mug"
  ],
  [
    179,
    "上学",
    "shàngxué",
    "verb",
    "to go to school",
    "1",
    "a schoolboy wearing a backpack walking along a sunny neighborhood path"
  ],
  [
    180,
    "少",
    "shǎo",
    "adjective、verb",
    "few, little; to lack",
    "6",
    "a quiet, nearly empty cafe patio in calm early morning light"
  ],
  [
    181,
    "谁",
    "shéi/shuí",
    "pronoun",
    "who",
    "5",
    "two friends looking toward a new visitor entering a sunlit courtyard"
  ],
  [
    182,
    "什么",
    "shénme",
    "pronoun",
    "what",
    "5",
    "a curious child holding up an unfamiliar fruit on a kitchen counter"
  ],
  [
    183,
    "生病",
    "shēngbìng",
    "verb",
    "to get sick",
    "1",
    "a woman wrapped in a light blanket resting on a couch with warm tea"
  ],
  [
    184,
    "十",
    "shí",
    "number",
    "ten",
    "3",
    "ten crisp red apples arranged inside a woven market basket"
  ],
  [
    185,
    "时候",
    "shíhou",
    "noun",
    "moment, time",
    "3",
    "a person glancing at a wall clock while packing a tote bag at the office"
  ],
  [
    186,
    "时间",
    "shíjiān",
    "noun",
    "time",
    "3",
    "a commuter hurrying past a station clock with a coffee cup in hand"
  ],
  [
    187,
    "事",
    "shì",
    "noun",
    "matter, thing",
    "1",
    "a person writing tasks onto a sticky note beside a laptop"
  ],
  [
    188,
    "是",
    "shì",
    "verb",
    "to be",
    "5",
    "a smiling college student holding a stack of textbooks outside a library"
  ],
  [
    189,
    "手机",
    "shǒujī",
    "noun",
    "cell phone",
    "1",
    "a modern smartphone lying next to keys on a wooden entryway table"
  ],
  [
    190,
    "书",
    "shū",
    "noun",
    "book",
    "1",
    "an open paperback book resting in warm afternoon window light"
  ],
  [
    191,
    "书店",
    "shūdiàn",
    "noun",
    "bookstore",
    "2",
    "wooden shelves lined with books inside a peaceful neighborhood bookstore"
  ],
  [
    192,
    "水",
    "shuǐ",
    "noun",
    "water",
    "1",
    "a clear glass of fresh drinking water catching morning sunlight on a desk"
  ],
  [
    193,
    "水果",
    "shuǐguǒ",
    "noun",
    "fruit",
    "1",
    "a ceramic bowl filled with fresh apples, pears, and oranges on a dining table"
  ],
  [
    194,
    "睡",
    "shuì",
    "verb",
    "to sleep",
    "1",
    "a small cat fast asleep in a patch of afternoon sunlight on a rug"
  ],
  [
    195,
    "睡觉",
    "shuìjiào",
    "verb",
    "to sleep",
    "1",
    "a quiet dimly lit bedroom with crisp linen bedding at bedtime"
  ],
  [
    196,
    "说",
    "shuō",
    "verb",
    "to speak, to say",
    "1",
    "two friends chatting animatedly over tea at an outdoor wooden table"
  ],
  [
    197,
    "说话",
    "shuōhuà",
    "verb",
    "to talk",
    "1",
    "two coworkers standing near a sunny window having a friendly conversation"
  ],
  [
    198,
    "四",
    "sì",
    "number",
    "four",
    "3",
    "four family members sitting together around a bright kitchen table"
  ],
  [
    199,
    "岁",
    "suì",
    "classifier",
    "measure word for age",
    "3",
    "a five-year-old girl smiling beside five candles on a birthday cupcake"
  ],
  [
    200,
    "他",
    "tā",
    "pronoun",
    "he, him",
    "4",
    "a friendly young man in a casual denim jacket smiling outdoors"
  ],
  [
    201,
    "它",
    "tā",
    "pronoun",
    "it",
    "4",
    "a fluffy orange cat sitting near a sunlit living room window"
  ],
  [
    202,
    "她",
    "tā",
    "pronoun",
    "she",
    "4",
    "a warm smiling female teacher carrying textbooks across a school courtyard"
  ],
  [
    203,
    "他们",
    "tāmen",
    "pronoun",
    "they",
    "4",
    "a diverse group of three friends laughing together on a city sidewalk"
  ],
  [
    204,
    "它们",
    "tāmen",
    "pronoun",
    "they",
    "4",
    "two sleeping kittens curled up together on a wooden patio chair"
  ],
  [
    205,
    "她们",
    "tāmen",
    "pronoun",
    "they",
    "4",
    "two female friends clinking ceramic teacups at a cozy neighborhood teahouse"
  ],
  [
    206,
    "太",
    "tài",
    "adverb",
    "too, extremely",
    "6",
    "a pedestrian fanning themselves under bright midday city sun"
  ],
  [
    207,
    "天",
    "tiān",
    "noun、classifier",
    "day; measure word for days",
    "3",
    "calm morning sunlight filtering through bedroom curtains on a weekend"
  ],
  [
    208,
    "天气",
    "tiānqì",
    "noun",
    "weather",
    "6",
    "bright sunshine and scattered clouds above a lively city park"
  ],
  [
    209,
    "听",
    "tīng",
    "verb",
    "to listen",
    "1",
    "a commuter smiling softly while wearing earphones on a quiet train"
  ],
  [
    210,
    "听见",
    "tīngjiàn",
    "verb",
    "to hear",
    "1",
    "a person turning their head toward the sound of a doorbell ringing"
  ],
  [
    211,
    "同学",
    "tóngxué",
    "noun",
    "classmate",
    "4",
    "two college classmates comparing handwritten notes at a library table"
  ],
  [
    212,
    "外",
    "wài",
    "noun",
    "outside, exterior",
    "2",
    "looking through an open front doorway at a parked car on a sunny street"
  ],
  [
    213,
    "外边",
    "wàibian",
    "noun",
    "outside",
    "2",
    "frosted trees visible outside a warm, cozy indoor cafe window"
  ],
  [
    214,
    "玩",
    "wán",
    "verb",
    "to play",
    "1",
    "children laughing and playing together on green grass in daylight"
  ],
  [
    215,
    "晚",
    "wǎn",
    "adjective",
    "late",
    "6",
    "warm streetlights glowing along a quiet neighborhood sidewalk at night"
  ],
  [
    216,
    "晚饭",
    "wǎnfàn",
    "noun",
    "dinner",
    "1",
    "a family gathered around a warm evening meal under pendant kitchen lights"
  ],
  [
    217,
    "晚上",
    "wǎnshang",
    "noun",
    "evening",
    "3",
    "a cozy living room lamp lit in the evening beside a sofa"
  ],
  [
    218,
    "喂",
    "wèi",
    "interjection",
    "hello (used when answering the phone)",
    "6",
    "a woman holding a phone to her ear at a kitchen counter while answering a call"
  ],
  [
    219,
    "问",
    "wèn",
    "verb",
    "to ask",
    "1",
    "a student raising a hand respectfully to ask a teacher a question"
  ],
  [
    220,
    "问题",
    "wèntí",
    "noun",
    "question",
    "1",
    "a student pointing at a sentence in a textbook while consulting a teacher"
  ],
  [
    221,
    "我",
    "wǒ",
    "pronoun",
    "I",
    "4",
    "a smiling college student standing outside a campus library holding books"
  ],
  [
    222,
    "地点",
    "dìdiǎn",
    "noun",
    "place",
    "2",
    "a scenic park square with green trees and flowers"
  ],
  [
    223,
    "五",
    "wǔ",
    "number",
    "five",
    "3",
    "a desk clock showing five o'clock next to a closed notebook"
  ],
  [
    224,
    "午饭",
    "wǔfàn",
    "noun",
    "lunch",
    "1",
    "a sunlit cafe table with a warm bowl of rice and vegetables at noon"
  ],
  [
    225,
    "喜欢",
    "xǐhuan",
    "verb",
    "to like",
    "1",
    "a smiling tea lover holding a warm porcelain teapot in a bright room"
  ],
  [
    226,
    "下",
    "xià",
    "noun、verb、classifier",
    "down, below; to go down; measure word for times",
    "2",
    "a small dog resting quietly underneath a wooden dining table"
  ],
  [
    227,
    "下雨",
    "xià yǔ",
    "phrase",
    "to rain",
    "1",
    "raindrops glistening on a cafe window while pedestrians walk past with umbrellas"
  ],
  [
    228,
    "下班",
    "xiàbān",
    "verb",
    "to get off work",
    "1",
    "office workers stepping out onto a warm evening sidewalk after work"
  ],
  [
    229,
    "下课",
    "xiàkè",
    "verb",
    "to finish class",
    "1",
    "students packing notebooks into backpacks as class wraps up"
  ],
  [
    230,
    "下午",
    "xiàwǔ",
    "noun",
    "afternoon",
    "3",
    "warm golden afternoon sunlight falling across a quiet bookstore entrance"
  ],
  [
    231,
    "先生",
    "xiānsheng",
    "noun",
    "Mr., husband",
    "4",
    "a polite gentleman in a neat jacket smiling outside a clinic"
  ],
  [
    232,
    "现在",
    "xiànzài",
    "noun",
    "now",
    "3",
    "a wristwatch clearly showing eight o'clock on a commuter's wrist"
  ],
  [
    233,
    "想",
    "xiǎng",
    "verb",
    "to think; to want",
    "5",
    "a hiker pausing in the shade eyeing a cold bottle of water"
  ],
  [
    234,
    "小",
    "xiǎo",
    "adjective、prefix",
    "small; prefix indicating small size or endearment",
    "6",
    "a tiny puppy sitting happily in the palm of a gentle hand"
  ],
  [
    235,
    "小朋友",
    "xiǎopéngyǒu",
    "noun",
    "little friend, child",
    "4",
    "young children laughing on a sunny elementary school playground"
  ],
  [
    236,
    "小时",
    "xiǎoshí",
    "noun",
    "hour",
    "3",
    "an hourglass resting beside an open Mandarin notebook on a sunlit desk"
  ],
  [
    237,
    "小学",
    "xiǎoxué",
    "noun",
    "primary school",
    "2",
    "young children walking happily through a bright primary school courtyard"
  ],
  [
    238,
    "小学生",
    "xiǎoxuéshēng",
    "noun",
    "primary school student",
    "4",
    "a young primary school pupil wearing a tidy uniform and yellow cap"
  ],
  [
    239,
    "些",
    "xiē",
    "classifier",
    "measure word for an indefinite amount",
    "3",
    "a small basket of fresh red apples on a kitchen counter"
  ],
  [
    240,
    "写",
    "xiě",
    "verb",
    "to write",
    "1",
    "a close-up of a hand writing neat Chinese strokes in a notebook"
  ],
  [
    241,
    "谢谢",
    "xièxie",
    "verb",
    "to thank",
    "6",
    "a smiling customer thanking a barista as she receives a cup of tea"
  ],
  [
    242,
    "新",
    "xīn",
    "adjective",
    "new",
    "6",
    "a crisp, freshly unwrapped paperback book resting on a sunny cafe table"
  ],
  [
    243,
    "星期",
    "xīngqī",
    "noun",
    "week",
    "3",
    "a clean weekly desk planner filled with neat handwritten notes"
  ],
  [
    244,
    "星期日",
    "xīngqīrì",
    "noun",
    "Sunday",
    "3",
    "a relaxed family lounging on a sunlit living room couch on Sunday morning"
  ],
  [
    245,
    "星期天",
    "xīngqītiān",
    "noun",
    "Sunday",
    "3",
    "a shopper leisurely picking fresh vegetables on a Sunday morning"
  ],
  [
    246,
    "休息",
    "xiūxi",
    "verb",
    "to rest",
    "1",
    "a person leaning back in a comfortable armchair beside a window houseplant"
  ],
  [
    247,
    "学",
    "xué",
    "verb",
    "to learn, to study",
    "1",
    "a learner opening a beginner Chinese textbook at a sunlit wooden table"
  ],
  [
    248,
    "学生",
    "xuéshēng",
    "noun",
    "student",
    "4",
    "a smiling student holding notebooks outside a bright lecture hall"
  ],
  [
    249,
    "学习",
    "xuéxí",
    "verb",
    "to study",
    "1",
    "two students studying Chinese flashcards together in a sunlit library"
  ],
  [
    250,
    "学校",
    "xuéxiào",
    "noun",
    "school",
    "2",
    "a tidy brick school campus framed by green trees in daylight"
  ],
  [
    251,
    "雪",
    "xuě",
    "noun",
    "snow",
    "6",
    "soft white snow resting peacefully on pine branches and neighborhood roofs"
  ],
  [
    252,
    "要",
    "yào",
    "verb",
    "to want, to need",
    "5",
    "a thirsty customer ordering a glass of water at a sunny cafe counter"
  ],
  [
    253,
    "也",
    "yě",
    "adverb",
    "also, too",
    "5",
    "two friends sharing fresh sliced apples in a bright kitchen"
  ],
  [
    254,
    "一",
    "yī",
    "number",
    "one",
    "3",
    "a single ceramic mug sitting cleanly on a sunlit wooden counter"
  ],
  [
    255,
    "衣服",
    "yīfu",
    "noun",
    "clothes",
    "1",
    "a shopper holding a folded linen shirt inside a sunlit clothing shop"
  ],
  [
    256,
    "医生",
    "yīshēng",
    "noun",
    "doctor",
    "4",
    "a kind doctor with a stethoscope smiling inside a clean examination room"
  ],
  [
    257,
    "医院",
    "yīyuàn",
    "noun",
    "hospital",
    "2",
    "the clean glass entrance of a modern city hospital in daylight"
  ],
  [
    258,
    "一半",
    "yíbàn",
    "number",
    "half",
    "3",
    "half of a freshly sliced red apple resting on a wooden cutting board"
  ],
  [
    259,
    "一下",
    "yíxià",
    "numberclassifier、(adverb)",
    "once, a little; (in a short while)",
    "3",
    "a colleague pointing gently at a document on a wooden desk"
  ],
  [
    260,
    "椅子",
    "yǐzi",
    "noun",
    "chair",
    "1",
    "a simple handcrafted wooden chair beside a sunlit kitchen table"
  ],
  [
    261,
    "一点儿",
    "yìdiǎnr",
    "number-classifier",
    "a little, a bit",
    "3",
    "a traveler smiling while reading a pocket Chinese phrasebook"
  ],
  [
    262,
    "一些",
    "yìxiē",
    "number-classifier",
    "some, a few",
    "3",
    "a paper grocery bag holding apples, bananas, and oranges on a counter"
  ],
  [
    263,
    "有",
    "yǒu",
    "verb",
    "to have, to exist",
    "5",
    "two friendly house cats sitting side by side on a sunlit windowsill"
  ],
  [
    264,
    "有的",
    "yǒude",
    "pronoun",
    "some of them",
    "5",
    "guests seated in a bright cafe enjoying different warm drinks"
  ],
  [
    265,
    "有点儿",
    "yǒudiǎnr",
    "adverb",
    "a little, slightly",
    "6",
    "a person wearing a light cardigan walking along a breezy autumn street"
  ],
  [
    266,
    "有些",
    "yǒuxiē",
    "pronoun、(adverb)",
    "some, some of; (somewhat, rather)",
    "5",
    "a small curated pile of hardcover books resting on a reading table"
  ],
  [
    267,
    "雨",
    "yǔ",
    "noun",
    "rain",
    "6",
    "steady raindrops splashing onto wet city pavement beside an umbrella"
  ],
  [
    268,
    "元",
    "yuán",
    "classifier",
    "yuan",
    "3",
    "a paperback book beside a twenty-yuan bill on a wooden shop counter"
  ],
  [
    269,
    "月",
    "yuè",
    "noun",
    "month; moon",
    "3",
    "a spring calendar open to May next to fresh flowers in a jar"
  ],
  [
    270,
    "再",
    "zài",
    "adverb",
    "again, then",
    "5",
    "a host cheerfully pouring a second cup of warm tea for a friend"
  ],
  [
    271,
    "在",
    "zài",
    "verb、preposition、adverb",
    "to be at; at; in the middle of",
    "2",
    "a student standing on a sunlit campus walkway holding a notebook"
  ],
  [
    272,
    "再见",
    "zàijiàn",
    "verb",
    "goodbye",
    "6",
    "students smiling and waving goodbye to their teacher outside a classroom"
  ],
  [
    273,
    "早",
    "zǎo",
    "adjective",
    "early",
    "6",
    "two neighbors greeting each other on a quiet street in soft dawn sunlight"
  ],
  [
    274,
    "早饭",
    "zǎofàn",
    "noun",
    "breakfast",
    "1",
    "a sunny kitchen table set with warm steamed buns, an egg, and tea"
  ],
  [
    275,
    "早上",
    "zǎoshang",
    "noun",
    "morning",
    "3",
    "golden sunrise light pouring across a quiet neighborhood balcony"
  ],
  [
    276,
    "怎么",
    "zěnme",
    "pronoun",
    "how",
    "5",
    "two classmates chatting outside a subway stop about their commute"
  ],
  [
    277,
    "怎么样",
    "zěnmeyàng",
    "pronoun",
    "how about, what do you think",
    "5",
    "a person opening the curtains in the morning to check the sky outside"
  ],
  [
    278,
    "找",
    "zhǎo",
    "verb",
    "to look for",
    "1",
    "a person patting sofa cushions while searching the living room for their phone"
  ],
  [
    279,
    "这",
    "zhè",
    "pronoun",
    "this",
    "5",
    "a hand resting on a blue hardcover notebook on a wooden desk"
  ],
  [
    280,
    "这边",
    "zhèbiān",
    "pronoun",
    "here",
    "2",
    "a friendly host gesturing toward a sunny seat beside a cafe window"
  ],
  [
    281,
    "这个",
    "zhège",
    "pronoun",
    "this one",
    "5",
    "a customer smiling and picking up a handcrafted ceramic mug in a shop"
  ],
  [
    282,
    "这里",
    "zhèlǐ",
    "pronoun",
    "here",
    "2",
    "a peaceful sunlit garden bench shaded by green maple leaves"
  ],
  [
    283,
    "这儿",
    "zhèr",
    "pronoun",
    "here",
    "2",
    "a friend smiling and waving from a nearby wooden picnic table"
  ],
  [
    284,
    "这些",
    "zhèxiē",
    "pronoun",
    "these",
    "5",
    "a wooden tray holding fresh oranges, pears, and apples on a counter"
  ],
  [
    285,
    "真",
    "zhēn",
    "adverb、(adjective)",
    "really; (true)",
    "6",
    "a smiling hiker admiring a sunlit view from a wooden lookout"
  ],
  [
    286,
    "正在",
    "zhèngzài",
    "adverb",
    "in the process of",
    "5",
    "a young man absorbed in reading a novel on a cozy window seat"
  ],
  [
    287,
    "只",
    "zhī",
    "classifier",
    "measure word for animals, one of a pair",
    "3",
    "a small striped kitten sitting upright on a woven living room rug"
  ],
  [
    288,
    "知道",
    "zhīdào",
    "verb",
    "to know",
    "1",
    "a smiling student nodding confidently during a class discussion"
  ],
  [
    289,
    "中国",
    "Zhōngguó",
    "noun",
    "China",
    "2",
    "traditional tiled roofs beside modern city greenery in clear morning sunlight"
  ],
  [
    290,
    "中文",
    "Zhōngwén",
    "noun",
    "Chinese language",
    "1",
    "a tablet and paper notebook showing Chinese study notes on a wooden table"
  ],
  [
    291,
    "中午",
    "zhōngwǔ",
    "noun",
    "midday",
    "3",
    "coworkers sharing lunch together at a bright cafe table at midday"
  ],
  [
    292,
    "中学",
    "zhōngxué",
    "noun",
    "middle school",
    "2",
    "teenagers in tidy school uniforms walking across a sunny schoolyard"
  ],
  [
    293,
    "中学生",
    "zhōngxuéshēng",
    "noun",
    "middle school student",
    "4",
    "a middle school student carrying a backpack and smiling near a bicycle rack"
  ],
  [
    294,
    "住",
    "zhù",
    "verb",
    "to live, to reside",
    "2",
    "a sunny residential courtyard apartment with potted plants along the balcony"
  ],
  [
    295,
    "桌子",
    "zhuōzi",
    "noun",
    "table, desk",
    "1",
    "a clean solid-oak dining table with a single textbook resting on top"
  ],
  [
    296,
    "字",
    "zì",
    "noun",
    "character, script",
    "1",
    "a neatly written Chinese character in black ink on textured white paper"
  ],
  [
    297,
    "昨天",
    "zuótiān",
    "noun",
    "yesterday",
    "3",
    "puddles reflecting a brightening sky on a quiet sidewalk after yesterday's rain"
  ],
  [
    298,
    "坐",
    "zuò",
    "verb",
    "to sit",
    "1",
    "a friendly host gesturing toward a cushioned wooden chair at a tea table"
  ],
  [
    299,
    "做",
    "zuò",
    "verb",
    "to do, to make",
    "1",
    "two friends chatting in a bright kitchen while preparing afternoon snacks"
  ],
  [
    300,
    "做饭",
    "zuò fàn",
    "phrase",
    "to cook",
    "1",
    "a smiling father cooking stir-fry in a sunlit home kitchen"
  ]
];
