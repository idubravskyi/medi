/* Original CA–UA study notes based on 7 supplied Science Bits screenshots, 2026-12-06. */
const ENERGY_FORMS = [
  {
    "id": "exhauriment",
    "ca": "Exhauriment de les fonts",
    "uk": "Виснаження джерел"
  },
  {
    "id": "residus",
    "ca": "Residus radioactius",
    "uk": "Радіоактивні відходи"
  },
  {
    "id": "vessaments",
    "ca": "Vessaments",
    "uk": "Розливи"
  },
  {
    "id": "acida",
    "ca": "Pluja àcida",
    "uk": "Кислотний дощ"
  },
  {
    "id": "global",
    "ca": "Escalfament global",
    "uk": "Глобальне потепління"
  }
];
const ENERGY_THEORY = [
  {
    "id": "us",
    "ca": "L’energia en la vida quotidiana",
    "uk": "Енергія в повсякденному житті",
    "pairs": [
      [
        "Els éssers vius obtenen energia dels aliments.",
        "Живі організми отримують енергію з їжі."
      ],
      [
        "Utilitzem màquines per cuinar, viatjar i comunicar-nos.",
        "Ми використовуємо машини, щоб готувати, подорожувати й спілкуватися."
      ],
      [
        "Les màquines ens ajuden, però també consumeixen energia.",
        "Машини допомагають нам, але також споживають енергію."
      ]
    ]
  },
  {
    "id": "fonts",
    "ca": "Fonts renovables i no renovables",
    "uk": "Відновлювані та невідновлювані джерела",
    "pairs": [
      [
        "Les fonts renovables es renoven de manera natural, com el Sol i el vent.",
        "Відновлювані джерела відновлюються природним шляхом, наприклад Сонце й вітер."
      ],
      [
        "El petroli, el carbó, el gas natural i l’urani són fonts no renovables.",
        "Нафта, вугілля, природний газ і уран — невідновлювані джерела."
      ],
      [
        "Les reserves són limitades i es poden esgotar.",
        "Запаси обмежені й можуть вичерпатися."
      ]
    ]
  },
  {
    "id": "residus",
    "ca": "Residus radioactius",
    "uk": "Радіоактивні відходи",
    "pairs": [
      [
        "Les centrals nuclears generen residus radioactius.",
        "Атомні електростанції утворюють радіоактивні відходи."
      ],
      [
        "Aquests residus emeten radiació i necessiten una gestió segura.",
        "Ці відходи випромінюють радіацію й потребують безпечного поводження."
      ],
      [
        "Es guarden en instal·lacions especials per protegir els éssers vius.",
        "Їх зберігають у спеціальних спорудах, щоб захистити живі організми."
      ]
    ]
  },
  {
    "id": "vessaments",
    "ca": "Vessaments de petroli",
    "uk": "Розливи нафти",
    "pairs": [
      [
        "Durant el transport del petroli es poden produir fuites accidentals.",
        "Під час перевезення нафти можуть статися випадкові витоки."
      ],
      [
        "El petroli contamina l’aigua i el sòl.",
        "Нафта забруднює воду й ґрунт."
      ],
      [
        "Aquesta contaminació perjudica moltes espècies.",
        "Це забруднення шкодить багатьом видам."
      ]
    ]
  },
  {
    "id": "acida",
    "ca": "Com es forma la pluja àcida?",
    "uk": "Як утворюється кислотний дощ?",
    "pairs": [
      [
        "Cremar combustibles pot alliberar gasos com els òxids de sofre i de nitrogen.",
        "Спалювання палива може вивільняти гази, наприклад оксиди сірки й азоту."
      ],
      [
        "Aquests gasos reaccionen a l’atmosfera i formen àcids.",
        "Ці гази реагують в атмосфері й утворюють кислоти."
      ],
      [
        "La pluja àcida perjudica la vegetació, els sòls i els llacs.",
        "Кислотний дощ шкодить рослинності, ґрунтам і озерам."
      ]
    ]
  },
  {
    "id": "global",
    "ca": "Efecte d’hivernacle i escalfament global",
    "uk": "Парниковий ефект і глобальне потепління",
    "pairs": [
      [
        "L’efecte d’hivernacle natural ajuda a mantenir la Terra prou calenta per viure-hi.",
        "Природний парниковий ефект допомагає зберігати на Землі достатньо тепла для життя."
      ],
      [
        "Cremar combustibles fòssils augmenta gasos com el diòxid de carboni.",
        "Спалювання викопного палива збільшує кількість таких газів, як вуглекислий газ."
      ],
      [
        "L’excés d’aquests gasos reté més calor i augmenta la temperatura mitjana de la Terra.",
        "Надлишок цих газів затримує більше тепла й підвищує середню температуру Землі."
      ],
      [
        "Aquest escalfament provoca canvis del clima a llarg termini.",
        "Це потепління спричиняє довготривалі зміни клімату."
      ]
    ]
  },
  {
    "id": "responsable",
    "ca": "Tres maneres d’utilitzar l’energia amb responsabilitat",
    "uk": "Три способи відповідально використовувати енергію",
    "pairs": [
      [
        "Reduir el consum: utilitzar només l’energia que necessitem.",
        "Зменшувати споживання: використовувати лише потрібну нам енергію."
      ],
      [
        "Utilitzar fonts renovables per reduir l’impacte ambiental.",
        "Використовувати відновлювані джерела, щоб зменшувати вплив на довкілля."
      ],
      [
        "Fer servir màquines eficients que fan la mateixa feina amb menys energia.",
        "Використовувати ефективні машини, які виконують ту саму роботу з меншою кількістю енергії."
      ],
      [
        "Les renovables també tenen impactes, però poden reduir l’ús de combustibles fòssils.",
        "Відновлювані джерела теж впливають на довкілля, але можуть зменшувати використання викопного палива."
      ]
    ]
  },
  {
    "id": "futur",
    "ca": "Per què cal estalviar si l’energia es conserva?",
    "uk": "Чому треба економити, якщо енергія зберігається?",
    "pairs": [
      [
        "L’energia no desapareix, però es pot tornar menys útil.",
        "Енергія не зникає, але може стати менш придатною для використання."
      ],
      [
        "Les fonts no renovables es poden esgotar i el seu ús pot contaminar.",
        "Невідновлювані джерела можуть вичерпатися, а їх використання може забруднювати довкілля."
      ],
      [
        "L’ús responsable ajuda les persones d’avui i les generacions futures.",
        "Відповідальне використання допомагає людям сьогодні й майбутнім поколінням."
      ]
    ]
  }
];
const ENERGY_WORDS = [
  {
    "id": "eu-word-1",
    "ca": "el consum",
    "uk": "споживання",
    "group": "conceptes"
  },
  {
    "id": "eu-word-2",
    "ca": "la font d’energia",
    "uk": "джерело енергії",
    "group": "conceptes"
  },
  {
    "id": "eu-word-3",
    "ca": "renovable",
    "uk": "відновлюваний",
    "group": "conceptes"
  },
  {
    "id": "eu-word-4",
    "ca": "el combustible fòssil",
    "uk": "викопне паливо",
    "group": "conceptes"
  },
  {
    "id": "eu-word-5",
    "ca": "el petroli",
    "uk": "нафта",
    "group": "conceptes"
  },
  {
    "id": "eu-word-6",
    "ca": "el carbó",
    "uk": "вугілля",
    "group": "conceptes"
  },
  {
    "id": "eu-word-7",
    "ca": "el gas natural",
    "uk": "природний газ",
    "group": "conceptes"
  },
  {
    "id": "eu-word-8",
    "ca": "l’urani",
    "uk": "уран",
    "group": "conceptes"
  },
  {
    "id": "eu-word-9",
    "ca": "l’exhauriment",
    "uk": "виснаження запасів",
    "group": "conceptes"
  },
  {
    "id": "eu-word-10",
    "ca": "el residu radioactiu",
    "uk": "радіоактивний відхід",
    "group": "conceptes"
  },
  {
    "id": "eu-word-11",
    "ca": "el vessament",
    "uk": "розлив",
    "group": "conceptes"
  },
  {
    "id": "eu-word-12",
    "ca": "la pluja àcida",
    "uk": "кислотний дощ",
    "group": "conceptes"
  },
  {
    "id": "eu-word-13",
    "ca": "l’escalfament global",
    "uk": "глобальне потепління",
    "group": "conceptes"
  },
  {
    "id": "eu-word-14",
    "ca": "l’efecte d’hivernacle",
    "uk": "парниковий ефект",
    "group": "conceptes"
  },
  {
    "id": "eu-word-15",
    "ca": "el canvi climàtic",
    "uk": "зміна клімату",
    "group": "conceptes"
  },
  {
    "id": "eu-word-16",
    "ca": "el medi ambient",
    "uk": "довкілля",
    "group": "conceptes"
  },
  {
    "id": "eu-word-17",
    "ca": "la contaminació",
    "uk": "забруднення",
    "group": "conceptes"
  },
  {
    "id": "eu-word-18",
    "ca": "l’atmosfera",
    "uk": "атмосфера",
    "group": "conceptes"
  },
  {
    "id": "eu-word-19",
    "ca": "l’emissió",
    "uk": "викид",
    "group": "conceptes"
  },
  {
    "id": "eu-word-20",
    "ca": "el diòxid de carboni",
    "uk": "вуглекислий газ",
    "group": "conceptes"
  },
  {
    "id": "eu-word-21",
    "ca": "el sòl",
    "uk": "ґрунт",
    "group": "conceptes"
  },
  {
    "id": "eu-word-22",
    "ca": "l’espècie",
    "uk": "вид",
    "group": "conceptes"
  },
  {
    "id": "eu-word-23",
    "ca": "la vegetació",
    "uk": "рослинність",
    "group": "conceptes"
  },
  {
    "id": "eu-word-24",
    "ca": "l’estalvi d’energia",
    "uk": "енергозбереження",
    "group": "conceptes"
  },
  {
    "id": "eu-word-25",
    "ca": "l’eficiència energètica",
    "uk": "енергоефективність",
    "group": "conceptes"
  },
  {
    "id": "eu-word-26",
    "ca": "reduir",
    "uk": "зменшувати",
    "group": "accions"
  },
  {
    "id": "eu-word-27",
    "ca": "estalviar",
    "uk": "заощаджувати",
    "group": "accions"
  },
  {
    "id": "eu-word-28",
    "ca": "contaminar",
    "uk": "забруднювати",
    "group": "accions"
  },
  {
    "id": "eu-word-29",
    "ca": "les generacions futures",
    "uk": "майбутні покоління",
    "group": "accions"
  },
  {
    "id": "eu-word-30",
    "ca": "la màquina eficient",
    "uk": "ефективна машина",
    "group": "accions"
  }
];
const ENERGY_GROUPS = [
  [
    "all",
    "Totes",
    "Усі"
  ],
  [
    "conceptes",
    "Conceptes",
    "Поняття"
  ],
  [
    "accions",
    "Accions i futur",
    "Дії та майбутнє"
  ]
];
const ENERGY_ASSEMBLE = [
  {
    "id": "eu-build-1",
    "q": "Defineix: La font d’energia",
    "qu": "Дай визначення: Джерело енергії",
    "parts": [
      "És un recurs",
      "del qual",
      "obtenim energia."
    ],
    "uk": "Це ресурс, з якого ми отримуємо енергію."
  },
  {
    "id": "eu-build-2",
    "q": "Defineix: La font renovable",
    "qu": "Дай визначення: Відновлюване джерело",
    "parts": [
      "És una font",
      "que es renova",
      "de manera natural."
    ],
    "uk": "Це джерело, яке відновлюється природним шляхом."
  },
  {
    "id": "eu-build-3",
    "q": "Defineix: La font no renovable",
    "qu": "Дай визначення: Невідновлюване джерело",
    "parts": [
      "És una font limitada",
      "que es pot",
      "esgotar."
    ],
    "uk": "Це обмежене джерело, яке може вичерпатися."
  },
  {
    "id": "eu-build-4",
    "q": "Defineix: L’exhauriment",
    "qu": "Дай визначення: Виснаження запасів",
    "parts": [
      "És quan",
      "s’acaben",
      "els recursos."
    ],
    "uk": "Це коли ресурси закінчуються."
  },
  {
    "id": "eu-build-5",
    "q": "Defineix: El residu radioactiu",
    "qu": "Дай визначення: Радіоактивний відхід",
    "parts": [
      "És un residu",
      "que emet",
      "radiació."
    ],
    "uk": "Це відхід, який випромінює радіацію."
  },
  {
    "id": "eu-build-6",
    "q": "Defineix: El vessament",
    "qu": "Дай визначення: Розлив",
    "parts": [
      "És una fuita de líquid",
      "al medi",
      "ambient."
    ],
    "uk": "Це витік рідини в довкілля."
  },
  {
    "id": "eu-build-7",
    "q": "Defineix: La pluja àcida",
    "qu": "Дай визначення: Кислотний дощ",
    "parts": [
      "És pluja més àcida",
      "per la",
      "contaminació."
    ],
    "uk": "Це дощ, який став кислотнішим через забруднення."
  },
  {
    "id": "eu-build-8",
    "q": "Defineix: L’efecte d’hivernacle",
    "qu": "Дай визначення: Парниковий ефект",
    "parts": [
      "És quan alguns gasos",
      "retenen calor",
      "a l’atmosfera."
    ],
    "uk": "Це коли деякі гази затримують тепло в атмосфері."
  },
  {
    "id": "eu-build-9",
    "q": "Defineix: L’escalfament global",
    "qu": "Дай визначення: Глобальне потепління",
    "parts": [
      "És l’augment",
      "de la temperatura mitjana",
      "de la Terra."
    ],
    "uk": "Це підвищення середньої температури Землі."
  },
  {
    "id": "eu-build-10",
    "q": "Defineix: El canvi climàtic",
    "qu": "Дай визначення: Зміна клімату",
    "parts": [
      "És un canvi del clima",
      "a llarg",
      "termini."
    ],
    "uk": "Це довготривала зміна клімату."
  },
  {
    "id": "eu-build-11",
    "q": "Defineix: L’estalvi d’energia",
    "qu": "Дай визначення: Енергозбереження",
    "parts": [
      "És utilitzar",
      "menys",
      "energia."
    ],
    "uk": "Це використання меншої кількості енергії."
  },
  {
    "id": "eu-build-12",
    "q": "Defineix: L’eficiència energètica",
    "qu": "Дай визначення: Енергоефективність",
    "parts": [
      "És fer el mateix",
      "amb menys",
      "energia."
    ],
    "uk": "Це виконання тієї самої роботи з меншою кількістю енергії."
  }
];
const ENERGY_EXAMPLES = [
  {
    "id": "eu-risk-1",
    "q": "Les reserves de petroli disminueixen.",
    "qu": "Запаси нафти зменшуються.",
    "answer": "exhauriment"
  },
  {
    "id": "eu-risk-2",
    "q": "S’acaben les reserves de carbó.",
    "qu": "Закінчуються запаси вугілля.",
    "answer": "exhauriment"
  },
  {
    "id": "eu-risk-3",
    "q": "Una central nuclear produeix materials que emeten radiació.",
    "qu": "Атомна електростанція утворює матеріали, що випромінюють радіацію.",
    "answer": "residus"
  },
  {
    "id": "eu-risk-4",
    "q": "Cal guardar residus d’urani en instal·lacions especials.",
    "qu": "Відходи урану потрібно зберігати в спеціальних спорудах.",
    "answer": "residus"
  },
  {
    "id": "eu-risk-5",
    "q": "Un petrolier té una fuita al mar.",
    "qu": "З нафтового танкера витікає нафта в море.",
    "answer": "vessaments"
  },
  {
    "id": "eu-risk-6",
    "q": "El petroli surt d’una canonada i contamina el sòl.",
    "qu": "Нафта витікає з трубопроводу й забруднює ґрунт.",
    "answer": "vessaments"
  },
  {
    "id": "eu-risk-7",
    "q": "Gasos contaminants formen àcids als núvols.",
    "qu": "Забруднювальні гази утворюють кислоти в хмарах.",
    "answer": "acida"
  },
  {
    "id": "eu-risk-8",
    "q": "La pluja es torna més àcida i perjudica els llacs.",
    "qu": "Дощ стає кислотнішим і шкодить озерам.",
    "answer": "acida"
  },
  {
    "id": "eu-risk-9",
    "q": "L’excés de CO₂ reté més calor.",
    "qu": "Надлишок CO₂ затримує більше тепла.",
    "answer": "global"
  },
  {
    "id": "eu-risk-10",
    "q": "Augmenta la temperatura mitjana del planeta.",
    "qu": "Підвищується середня температура планети.",
    "answer": "global"
  }
];
const ENERGY_CHECKS = [
  {
    "id": "eu-check-1",
    "q": "D’on obté energia el nostre cos?",
    "qu": "Звідки наше тіло отримує енергію?",
    "options": [
      "Dels aliments",
      "Del color dels ulls",
      "Del soroll"
    ],
    "answer": "Dels aliments",
    "explain": "Els aliments aporten energia a l’organisme.",
    "explainUk": "Їжа постачає організму енергію."
  },
  {
    "id": "eu-check-2",
    "q": "Quina font és renovable?",
    "qu": "Яке джерело відновлюване?",
    "options": [
      "El vent",
      "El petroli",
      "L’urani"
    ],
    "answer": "El vent",
    "explain": "El vent es renova de manera natural.",
    "explainUk": "Вітер відновлюється природним шляхом."
  },
  {
    "id": "eu-check-3",
    "q": "Quina font és no renovable?",
    "qu": "Яке джерело невідновлюване?",
    "options": [
      "El carbó",
      "El Sol",
      "El vent"
    ],
    "answer": "El carbó",
    "explain": "El carbó té reserves limitades.",
    "explainUk": "Запаси вугілля обмежені."
  },
  {
    "id": "eu-check-4",
    "q": "L’urani és renovable?",
    "qu": "Уран відновлюваний?",
    "options": [
      "No, és limitat",
      "Sí, es renova cada dia",
      "Sí, perquè no és petroli"
    ],
    "answer": "No, és limitat",
    "explain": "Una font nuclear pot ser no renovable.",
    "explainUk": "Ядерне джерело може бути невідновлюваним."
  },
  {
    "id": "eu-check-5",
    "q": "Què pot causar la pluja àcida?",
    "qu": "Що може спричиняти кислотний дощ?",
    "options": [
      "Gasos de sofre i de nitrogen",
      "Només llum solar",
      "Només vent"
    ],
    "answer": "Gasos de sofre i de nitrogen",
    "explain": "Aquests gasos poden formar àcids a l’atmosfera.",
    "explainUk": "Ці гази можуть утворювати кислоти в атмосфері."
  },
  {
    "id": "eu-check-6",
    "q": "Quin gas reforça l’efecte d’hivernacle?",
    "qu": "Який газ посилює парниковий ефект?",
    "options": [
      "El diòxid de carboni",
      "La pluja",
      "El petroli líquid"
    ],
    "answer": "El diòxid de carboni",
    "explain": "L’excés de CO₂ contribueix a retenir més calor.",
    "explainUk": "Надлишок CO₂ сприяє затриманню більшої кількості тепла."
  },
  {
    "id": "eu-check-7",
    "q": "L’efecte d’hivernacle natural és sempre dolent?",
    "qu": "Природний парниковий ефект завжди шкідливий?",
    "options": [
      "No, ajuda a mantenir la Terra calenta",
      "Sí, cal eliminar-lo tot",
      "No existeix"
    ],
    "answer": "No, ajuda a mantenir la Terra calenta",
    "explain": "El problema és l’augment de l’efecte per l’excés de gasos.",
    "explainUk": "Проблема — посилення ефекту через надлишок газів."
  },
  {
    "id": "eu-check-8",
    "q": "Què és més eficient?",
    "qu": "Що ефективніше?",
    "options": [
      "Fer la mateixa feina amb menys energia",
      "Gastar més energia per fer el mateix",
      "Deixar de fer la feina"
    ],
    "answer": "Fer la mateixa feina amb menys energia",
    "explain": "L’eficiència manté el servei i redueix el consum.",
    "explainUk": "Ефективність зберігає результат і зменшує споживання."
  },
  {
    "id": "eu-check-9",
    "q": "Quina acció estalvia energia?",
    "qu": "Яка дія заощаджує енергію?",
    "options": [
      "Apagar un llum innecessari",
      "Deixar tots els llums encesos",
      "Obrir la nevera molta estona"
    ],
    "answer": "Apagar un llum innecessari",
    "explain": "Utilitzem només l’energia necessària.",
    "explainUk": "Ми використовуємо лише потрібну енергію."
  },
  {
    "id": "eu-check-10",
    "q": "Per què cal estalviar energia?",
    "qu": "Чому треба заощаджувати енергію?",
    "options": [
      "Per reduir el consum de recursos i la contaminació",
      "Perquè l’energia desapareix",
      "Perquè les renovables mai tenen impactes"
    ],
    "answer": "Per reduir el consum de recursos i la contaminació",
    "explain": "L’energia es conserva, però les fonts poden ser limitades.",
    "explainUk": "Енергія зберігається, але джерела можуть бути обмеженими."
  },
  {
    "id": "eu-check-11",
    "q": "Un aparell consumeix menys i fa el mateix servei: què millora?",
    "qu": "Прилад споживає менше й дає той самий результат: що покращується?",
    "options": [
      "L’eficiència energètica",
      "La contaminació",
      "L’exhauriment"
    ],
    "answer": "L’eficiència energètica",
    "explain": "Fer el mateix amb menys energia és ser eficient.",
    "explainUk": "Виконувати те саме з меншою кількістю енергії означає бути ефективним."
  },
  {
    "id": "eu-check-12",
    "q": "Quina frase és correcta?",
    "qu": "Яке речення правильне?",
    "options": [
      "La pluja àcida i l’escalfament global són problemes diferents",
      "La pluja àcida és el mateix que l’escalfament global",
      "El petroli és renovable"
    ],
    "answer": "La pluja àcida i l’escalfament global són problemes diferents",
    "explain": "Uns gasos formen àcids i d’altres reforcen l’efecte d’hivernacle.",
    "explainUk": "Одні гази утворюють кислоти, інші посилюють парниковий ефект."
  }
];
const ENERGY_WRITE = [
  {
    "id": "eu-write-1",
    "q": "La font d’energia",
    "qu": "Джерело енергії",
    "answer": "És un recurs del qual obtenim energia.",
    "answerUk": "Це ресурс, з якого ми отримуємо енергію.",
    "accept": [
      "És un recurs del qual obtenim energia.",
      "Un recurs del qual obtenim energia."
    ]
  },
  {
    "id": "eu-write-2",
    "q": "La font renovable",
    "qu": "Відновлюване джерело",
    "answer": "És una font que es renova de manera natural.",
    "answerUk": "Це джерело, яке відновлюється природним шляхом.",
    "accept": [
      "És una font que es renova de manera natural.",
      "Una font que es renova de manera natural."
    ]
  },
  {
    "id": "eu-write-3",
    "q": "La font no renovable",
    "qu": "Невідновлюване джерело",
    "answer": "És una font limitada que es pot esgotar.",
    "answerUk": "Це обмежене джерело, яке може вичерпатися.",
    "accept": [
      "És una font limitada que es pot esgotar.",
      "Una font que es pot esgotar."
    ]
  },
  {
    "id": "eu-write-4",
    "q": "L’exhauriment",
    "qu": "Виснаження запасів",
    "answer": "És quan s’acaben els recursos.",
    "answerUk": "Це коли ресурси закінчуються.",
    "accept": [
      "És quan s’acaben els recursos.",
      "Els recursos s’acaben."
    ]
  },
  {
    "id": "eu-write-5",
    "q": "El residu radioactiu",
    "qu": "Радіоактивний відхід",
    "answer": "És un residu que emet radiació.",
    "answerUk": "Це відхід, який випромінює радіацію.",
    "accept": [
      "És un residu que emet radiació.",
      "Un residu que emet radiació."
    ]
  },
  {
    "id": "eu-write-6",
    "q": "El vessament",
    "qu": "Розлив",
    "answer": "És una fuita de líquid al medi ambient.",
    "answerUk": "Це витік рідини в довкілля.",
    "accept": [
      "És una fuita de líquid al medi ambient.",
      "Una fuita de líquid al medi ambient."
    ]
  },
  {
    "id": "eu-write-7",
    "q": "La pluja àcida",
    "qu": "Кислотний дощ",
    "answer": "És pluja més àcida per la contaminació.",
    "answerUk": "Це дощ, який став кислотнішим через забруднення.",
    "accept": [
      "És pluja més àcida per la contaminació.",
      "Pluja més àcida per la contaminació."
    ]
  },
  {
    "id": "eu-write-8",
    "q": "L’efecte d’hivernacle",
    "qu": "Парниковий ефект",
    "answer": "És quan alguns gasos retenen calor a l’atmosfera.",
    "answerUk": "Це коли деякі гази затримують тепло в атмосфері.",
    "accept": [
      "És quan alguns gasos retenen calor a l’atmosfera.",
      "Alguns gasos retenen calor a l’atmosfera."
    ]
  },
  {
    "id": "eu-write-9",
    "q": "L’escalfament global",
    "qu": "Глобальне потепління",
    "answer": "És l’augment de la temperatura mitjana de la Terra.",
    "answerUk": "Це підвищення середньої температури Землі.",
    "accept": [
      "És l’augment de la temperatura mitjana de la Terra.",
      "L’augment de la temperatura mitjana de la Terra."
    ]
  },
  {
    "id": "eu-write-10",
    "q": "El canvi climàtic",
    "qu": "Зміна клімату",
    "answer": "És un canvi del clima a llarg termini.",
    "answerUk": "Це довготривала зміна клімату.",
    "accept": [
      "És un canvi del clima a llarg termini.",
      "Un canvi del clima a llarg termini."
    ]
  },
  {
    "id": "eu-write-11",
    "q": "L’estalvi d’energia",
    "qu": "Енергозбереження",
    "answer": "És utilitzar menys energia.",
    "answerUk": "Це використання меншої кількості енергії.",
    "accept": [
      "És utilitzar menys energia.",
      "Utilitzar menys energia."
    ]
  },
  {
    "id": "eu-write-12",
    "q": "L’eficiència energètica",
    "qu": "Енергоефективність",
    "answer": "És fer el mateix amb menys energia.",
    "answerUk": "Це виконання тієї самої роботи з меншою кількістю енергії.",
    "accept": [
      "És fer el mateix amb menys energia.",
      "Fer el mateix amb menys energia."
    ]
  }
];
const ENERGY_DEFINITIONS = [];
const ENERGY_OPTION_UK = {
  "Dels aliments": "З їжі",
  "Del color dels ulls": "З кольору очей",
  "Del soroll": "Із шуму",
  "El vent": "Вітер",
  "El petroli": "Нафта",
  "L’urani": "Уран",
  "El carbó": "Вугілля",
  "El Sol": "Сонце",
  "No, és limitat": "Ні, його запаси обмежені",
  "Sí, es renova cada dia": "Так, відновлюється щодня",
  "Sí, perquè no és petroli": "Так, бо це не нафта",
  "Gasos de sofre i de nitrogen": "Гази сірки й азоту",
  "Només llum solar": "Лише сонячне світло",
  "Només vent": "Лише вітер",
  "El diòxid de carboni": "Вуглекислий газ",
  "La pluja": "Дощ",
  "El petroli líquid": "Рідка нафта",
  "No, ajuda a mantenir la Terra calenta": "Ні, допомагає зберігати Землю теплою",
  "Sí, cal eliminar-lo tot": "Так, треба усунути його повністю",
  "No existeix": "Його не існує",
  "Fer la mateixa feina amb menys energia": "Виконувати ту саму роботу з меншою кількістю енергії",
  "Gastar més energia per fer el mateix": "Витрачати більше енергії на те саме",
  "Deixar de fer la feina": "Перестати виконувати роботу",
  "Apagar un llum innecessari": "Вимкнути непотрібне світло",
  "Deixar tots els llums encesos": "Залишити все світло увімкненим",
  "Obrir la nevera molta estona": "Довго тримати холодильник відкритим",
  "Per reduir el consum de recursos i la contaminació": "Щоб зменшувати витрату ресурсів і забруднення",
  "Perquè l’energia desapareix": "Бо енергія зникає",
  "Perquè les renovables mai tenen impactes": "Бо відновлювані джерела ніколи не мають впливу",
  "L’eficiència energètica": "Енергоефективність",
  "La contaminació": "Забруднення",
  "L’exhauriment": "Виснаження",
  "La pluja àcida i l’escalfament global són problemes diferents": "Кислотний дощ і глобальне потепління — різні проблеми",
  "La pluja àcida és el mateix que l’escalfament global": "Кислотний дощ — це те саме, що глобальне потепління",
  "El petroli és renovable": "Нафта відновлювана"
};
const ENERGY_UK = [
  [
    "Енергія допомагає нам жити",
    "Наш організм отримує енергію з їжі, а машини використовують її, щоб готувати, перевозити нас і виконувати роботу."
  ],
  [
    "Джерела бувають різними",
    "Сонце й вітер — відновлювані джерела. Нафта, вугілля, природний газ і уран мають обмежені запаси."
  ],
  [
    "П’ять ризиків",
    "Запаси можуть вичерпатися; атомні станції утворюють радіоактивні відходи; розливи нафти забруднюють воду й ґрунт; деякі гази спричиняють кислотні дощі; парникові гази посилюють потепління."
  ],
  [
    "Не плутай дві проблеми",
    "Кислотний дощ — це дощ із підвищеною кислотністю через забруднення. Глобальне потепління — це підвищення середньої температури Землі через посилення парникового ефекту."
  ],
  [
    "Три рішення",
    "Використовувати лише потрібну енергію, обирати відновлювані джерела та користуватися ефективними машинами. Ефективна машина дає той самий результат із меншою витратою енергії."
  ],
  [
    "Зв’язок із попереднім уроком",
    "Енергія не зникає, але стає менш придатною для використання. Економити потрібно також тому, що запаси деяких джерел обмежені, а їх використання може забруднювати довкілля."
  ]
];