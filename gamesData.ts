export interface WordBlock {
  id: string;
  word: string;
}

export interface Game1Item {
  id: number;
  armenian: string;
  correctSequence: string[]; // e.g. ["Da", "me", "lo"] to compare lowercase/trimmed
  displaySequence: string; // "Dámelo."
  blocks: string[]; // Options to choose from, e.g. ["da", "me", "lo", "te", "la", "No"]
  tip: string;
}

export interface Game2Item {
  id: number;
  input: string; // "le + lo"
  options: string[]; // ["se lo", "le lo", "se la"]
  correctAnswer: string; // "se lo"
  explanation: string;
}

export interface Game3Item {
  id: number;
  positiveForm: string; // "Dámelo"
  armenian: string; // "Տուր դա ինձ"
  options: string[]; // ["No me lo des", "No lo me des", "No se lo des", "No dámelo"]
  correctAnswer: string; // "No me lo des"
  explanation: string;
}

export interface Game4Item {
  id: number;
  armenian: string; // "Տուր դա ինձ"
  options: string[]; // ["damelo", "dámelo", "damélo"]
  correctAnswer: string; // "dámelo"
  explanation: string;
}

export interface Game5Item {
  id: number;
  context: string; // "Dale el libro a Carlos → Dáselo."
  question: string; // "Այս նախադասության մեջ ի՞նչ է նշանակում կամ ում է փոխարինում «se»-ն:"
  options: string[]; // ["Carlos-ին", "գրքին", "ինձ", "նրանց"]
  correctAnswer: string; // "Carlos-ին"
  explanation: string;
}

export interface Game6Item {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

// GAME 1 DATA
export const game1Items: Game1Item[] = [
  {
    id: 1,
    armenian: "Տուր դա ինձ (Tú)",
    correctSequence: ["da", "me", "lo"],
    displaySequence: "Dámelo",
    blocks: ["da", "me", "lo", "te", "la", "No", "des"],
    tip: "Դրական հրամանում դերանունները կպչում են վերջում՝ ՈՒՄ (me) + ԻՆՉ (lo):",
  },
  {
    id: 2,
    armenian: "Մի տուր դա ինձ (Tú)",
    correctSequence: ["No", "me", "lo", "des"],
    displaySequence: "No me lo des",
    blocks: ["No", "me", "lo", "des", "da", "se", "la"],
    tip: "Բացասական հրամանում դերանունները գալիս են բայից առաջ՝ No + ՈՒՄ (me) + ԻՆՉ (lo) + բայ:",
  },
  {
    id: 3,
    armenian: "Ասա դա նրան (Tú)",
    correctSequence: ["di", "se", "lo"],
    displaySequence: "Díselo",
    blocks: ["di", "se", "lo", "le", "me", "la", "No"],
    tip: "Անուղղակին (le) դառնում է se, երբ նրան հաջորդում է lo: Ասա (di) + նրան (se) + դա (lo).",
  },
  {
    id: 4,
    armenian: "Մի ասա դա նրան (Tú)",
    correctSequence: ["No", "se", "lo", "digas"],
    displaySequence: "No se lo digas",
    blocks: ["No", "se", "lo", "digas", "di", "le", "la"],
    tip: "Բացասական հրաման + 'le'-ի փոխարեն 'se' + 'lo' + բայ:",
  },
  {
    id: 5,
    armenian: "Բեր դա ինձ (Tú / la-ն իգական է, օրինակ՝ նամակը)",
    correctSequence: ["trae", "me", "la"],
    displaySequence: "Tráemela",
    blocks: ["trae", "me", "la", "lo", "nos", "No", "traigas"],
    tip: "Դրական հրաման: Բեր (trae) + ինձ (me) + դա (la):",
  },
  {
    id: 6,
    armenian: "Գնիր դրանք ինձ համար (Tú / los-ը արական է)",
    correctSequence: ["compra", "me", "los"],
    displaySequence: "Cómpramelos",
    blocks: ["compra", "me", "los", "las", "se", "No", "compres"],
    tip: "Գնիր (compra) + ինձ համար (me) + դրանք (los):",
  },
];

// GAME 2 DATA
export const game2Items: Game2Item[] = [
  {
    id: 1,
    input: "le + lo",
    options: ["le lo", "se lo", "se la"],
    correctAnswer: "se lo",
    explanation: "le-ն դառնում է se, երբ նրան հաջորդում է lo: Իսպաներենում չենք ասում «le lo»:",
  },
  {
    id: 2,
    input: "les + la",
    options: ["les la", "se la", "se lo"],
    correctAnswer: "se la",
    explanation: "les-ը դառնում է se, երբ նախորդում է la-ին, կանխելով 'L' տառերի կրկնությունը։",
  },
  {
    id: 3,
    input: "me + lo",
    options: ["me lo", "se lo", "me la"],
    correctAnswer: "me lo",
    explanation: "me-ն չի փոխվում, փոխվում են միայն le և les դերանունները։",
  },
  {
    id: 4,
    input: "le + los",
    options: ["le los", "se los", "les los"],
    correctAnswer: "se los",
    explanation: "le + los → se los: Անուղղակին (ում) դառնում է se:",
  },
  {
    id: 5,
    input: "nos + las",
    options: ["nos las", "se las", "nos los"],
    correctAnswer: "nos las",
    explanation: "nos-ը մնում է նույնը (մեզ), լրացուցիչ փոփոխություն պետք չէ։",
  },
  {
    id: 6,
    input: "les + las",
    options: ["les las", "se las", "se lo"],
    correctAnswer: "se las",
    explanation: "les-ը դառնում է se, իսկ las-ը պահպանում է իր տեսքը (նրանց դրանք-իգական)։",
  },
];

// GAME 3 DATA
export const game3Items: Game3Item[] = [
  {
    id: 1,
    positiveForm: "Dámelo.",
    armenian: "Տուր դա ինձ",
    options: ["No dámelo", "No me lo des", "No lo me des", "No me lo des-չի փոխվում"],
    correctAnswer: "No me lo des",
    explanation: "Դրական 'Dámelo' (da + me + lo) դառնում է բացասական 'No me lo des': Բայը դառնում է Subjuntivo-ի ձև (des), իսկ դերանունները թռչում են բայից առաջ:",
  },
  {
    id: 2,
    positiveForm: "Dáselo.",
    armenian: "Տուր դա նրան",
    options: ["No dáselo", "No se lo des", "No se lo das", "No le lo des"],
    correctAnswer: "No se lo des",
    explanation: "Դրական 'Dáselo' (da + se + lo) դառնում է 'No se lo des' (չենք ասում «le lo»):",
  },
  {
    id: 3,
    positiveForm: "Tráemela.",
    armenian: "Բեր դա ինձ (իգական)",
    options: ["No me la traigas", "No me la trae", "No me la traer", "No tráemela"],
    correctAnswer: "No me la traigas",
    explanation: "Traer բայի հրամայականի բացասական ձևը 'traigas' է, իսկ դերանունները 'me la' դրվում են բայից առաջ:",
  },
  {
    id: 4,
    positiveForm: "Cómpramelo.",
    armenian: "Գնիր դա ինձ համար",
    options: ["No me lo compra", "No cómpramelo", "No me lo compres", "No me lo compramos"],
    correctAnswer: "No me lo compres",
    explanation: "Comprar բայի բացասական հրամայականը 'compres' է, դերանունները գալիս են բայից առաջ՝ 'me lo':",
  },
  {
    id: 5,
    positiveForm: "Dímela.",
    armenian: "Ասա դա ինձ (ճշմարտությունը)",
    options: ["No dímela", "No me la digas", "No me la di", "No me la digas más"],
    correctAnswer: "No me la digas",
    explanation: "Decir բայի բացասական հրամայականը 'digas' է, դերանունները՝ 'me la':",
  },
];

// GAME 4 DATA
export const game4Items: Game4Item[] = [
  {
    id: 1,
    armenian: "Տուր դա ինձ",
    options: ["damelo", "dámelo", "damélo"],
    correctAnswer: "dámelo",
    explanation: "Շեշտը ընկնում է 'da'-ի վրա (ա-ն շեշտված ձայնավորն է)։ Գրվում է 'dámelo':",
  },
  {
    id: 2,
    armenian: "Տուր դա նրան",
    options: ["daselo", "dáselo", "dasélo"],
    correctAnswer: "dáselo",
    explanation: "Dáselo բառում շեշտը պետք է դրվի առաջին վանկի վրա ('á'):",
  },
  {
    id: 3,
    armenian: "Բեր դա ինձ (իգական)",
    options: ["traemela", "tráemela", "traémela"],
    correctAnswer: "tráemela",
    explanation: "Tráemela բառում շեշտը դրվում է 'á'-ի վրա, քանի որ 'trae'-ն սկզբում էր շեշտված:",
  },
  {
    id: 4,
    armenian: "Ասա դա ինձ",
    options: ["dimelo", "dímelo", "dimélo"],
    correctAnswer: "dímelo",
    explanation: "Dímelo բառում tilde-ն դրվում է 'í' տառի վրա, որպեսզի պահպանվի 'di' բայի սկզբնական արտասանական շեշտը:",
  },
  {
    id: 5,
    armenian: "Գնիր դրանք ինձ համար",
    options: ["compramelos", "cómpramelos", "comprámelos"],
    correctAnswer: "cómpramelos",
    explanation: "Cómpramelos բառում ավելանում է 'ó' շեշտակիր նշանը, քանի որ բառը դառնում է բազմավանկ:",
  },
];

// GAME 5 DATA
export const game5Items: Game5Item[] = [
  {
    id: 1,
    context: "Dale el libro a Carlos → Dáselo.",
    question: "Այս նախադասության մեջ ի՞նչ է փոխարինում «se»-ն:",
    options: ["Carlos-ին (a Carlos)", "գրքին (el libro)", "ինձ (a mí)", "երեխաներին (a los niños)"],
    correctAnswer: "Carlos-ին (a Carlos)",
    explanation: "se-ն փոխարինում է le-ին, որն էլ Carlos-ն է (ում)։",
  },
  {
    id: 2,
    context: "Dale el libro a Carlos → Dáselo.",
    question: "Այս նախադասության մեջ ի՞նչ է փոխարինում «lo»-ն:",
    options: ["գրքին (el libro)", "Carlos-ին", "նամակին", "ինձ"],
    correctAnswer: "գրքին (el libro)",
    explanation: "lo-ն ուղիղ դերանունն է և փոխարինում է արական եզակի գոյականին՝ el libro (գիրքը)։",
  },
  {
    id: 3,
    context: "Da los libros a los niños → Dáselos.",
    question: "Այս նախադասության մեջ ի՞նչ է փոխարինում «se»-ն:",
    options: ["երեխաներին (a los niños)", "գրքերին (los libros)", "Կառլոսին", "նրանց համար"],
    correctAnswer: "երեխաներին (a los niños)",
    explanation: "se-ն փոխարինում է les-ին (նրանց), այսինքն՝ երեխաներին:",
  },
  {
    id: 4,
    context: "Da los libros a los niños → Dáselos.",
    question: "Այս նախադասության մեջ ի՞նչ է փոխարինում «los»-ը:",
    options: ["գրքերին (los libros)", "երեխաներին", "նամակներին", "մեզ"],
    correctAnswer: "գրքերին (los libros)",
    explanation: "los-ը փոխարինում է արական հոգնակի 'los libros' գոյականին (ինչերը)։",
  },
  {
    id: 5,
    context: "Decir la verdad a mí → Dímela.",
    question: "Այս նախադասության մեջ ի՞նչ է փոխարինում «la»-ն:",
    options: ["ճշմարտությանը (la verdad)", "ինձ (a mí)", "գաղտնիքին", "Կառլոսին"],
    correctAnswer: "ճշմարտությանը (la verdad)",
    explanation: "la-ն ուղիղ դերանունն է և փոխարինում է իգական եզակի 'la verdad' գոյականին (ինչը)։",
  },
];

// GAME 6 DATA (Mixed Arena Quiz)
export const game6Items: Game6Item[] = [
  {
    id: 1,
    question: "Ո՞րն է դերանունների ճիշտ հերթականությունը իսպաներենում, երբ նրանք երկուսն են:",
    options: ["Ինչ + Ում (ուղիղ + անուղղակի)", "Ում + Ինչ (անուղղակի + ուղիղ)", "Կապ չունի հերթականությունը", "Բայ + Ում + Ինչ + Բայ"],
    correctAnswer: "Ում + Ինչ (անուղղակի + ուղիղ)",
    explanation: "Հերթականությունը միշտ հետևյալն է՝ ում (indirect) + ինչ (direct), օրինակ՝ me (ում) + lo (ինչ) = me lo:",
  },
  {
    id: 2,
    question: "Ե՞րբ է 'le' կամ 'les' դերանունը դառնում 'se':",
    options: [
      "Երբ այն գալիս է lo / la / los / las-ից առաջ",
      "Միայն բացասական նախադասություններում",
      "Երբ այն գտնվում է նախադասության վերջում",
      "Երբ դիմում ենք Usted-ին",
    ],
    correctAnswer: "Երբ այն գալիս է lo / la / los / las-ից առաջ",
    explanation: "le + lo/la/los/las կապակցությունները անհնչյուն են (le lo ❌), ուստի le-ն դառնում է se lo ✅",
  },
  {
    id: 3,
    question: "Ո՞րն է 'Dáselo' բառի ճիշտ բացասական ձևը:",
    options: ["No dáselo", "No se lo des", "No le lo des", "No se lo das"],
    correctAnswer: "No se lo des",
    explanation: "Բացասական հրամանների դեպքում դերանունները գալիս են բայից առաջ (No se lo des):",
  },
  {
    id: 4,
    question: "Ո՞րն է 'compramelos' բառի ճիշտ շեշտադրված տարբերակը դրական Imperativo-ում:",
    options: ["comprámelos", "cómpramelos", "compramelós", "compramelos"],
    correctAnswer: "cómpramelos",
    explanation: "Շեշտը ընկնում է 'o' տառի վրա, քանի որ 'compra'-ն սկզբնական շեշտակիր վանկն է: Գրվում է cómpramelos:",
  },
  {
    id: 5,
    question: "Ի՞նչ է նշանակում 'Dímela':",
    options: ["Ասա դա ինձ", "Մի ասա դա նրան", "Ասա դա նրան", "Տուր դա ինձ"],
    correctAnswer: "Ասա դա ինձ",
    explanation: "di (ասա) + me (ինձ) + la (դա - իգական):",
  },
  {
    id: 6,
    question: "Ustedes-ի (հարգական հոգնակի) համար 'Denme el libro' (Տվեք ինձ գիրքը) դրական հրամանի դերանուններով տարբերակը ո՞րն է:",
    options: ["Dénmelo", "Denmelo", "No me lo den", "Démelo"],
    correctAnswer: "Dénmelo",
    explanation: "Ustedes-ի համար 'den' + 'me' + 'lo' = Dénmelo (գրավոր շեշտով):",
  },
  {
    id: 7,
    question: "Ի՞նչ նշանակություն կարող է ունենալ 'se lo' դերանունների զույգը context-ից կախված:",
    options: [
      "նրան դա, նրանց դա, Ձեզ դա",
      "միայն ինձ դա",
      "միայն քեզ դրանք",
      "ես դա տալիս եմ ինձ",
    ],
    correctAnswer: "նրան դա, նրանց դա, Ձեզ դա",
    explanation: "se-ն փոխարինում է և՛ le-ին (նրան), և՛ les-ին (նրանց), և՛ Usted-ի դեպքում (Ձեզ):",
  },
  {
    id: 8,
    question: "Ի՞նչ է նշանակում 'No se los compres':",
    options: [
      "Մի գնիր դրանք նրա/նրանց համար",
      "Գնիր դրանք նրանց համար",
      "Մի գնիր դա ինձ համար",
      "Մի տուր դրաք նրան",
    ],
    correctAnswer: "Մի գնիր դրանք նրա/նրանց համար",
    explanation: "No (բացասական) + se (նրանց/նրան) + los (դրանք) + compres (գնիր):",
  },
];
