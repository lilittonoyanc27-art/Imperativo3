export interface ExampleItem {
  spanish: string;
  armenian: string;
  breakdown?: {
    verb: string;
    indirect: string;
    direct: string;
    meaning?: string;
  };
}

export interface TheoryChapter {
  id: number;
  title: string;
  description: string;
  content: string;
  examples?: ExampleItem[];
  keyRules?: { rule: string; explanation: string }[];
  comparisonTable?: {
    positive: string;
    posArmenian: string;
    negative: string;
    negArmenian: string;
  }[];
  pronounTable?: {
    pronoun: string;
    armenian: string;
    type: "indirect" | "direct";
    question: string;
  }[];
}

export const theoryChapters: TheoryChapter[] = [
  {
    id: 1,
    title: "1. Ինչ են նշանակում դերանունները",
    description: "Իսպաներենում ունենք երկու տեսակի դերանուն՝ Անուղղակի (ում) և Ուղիղ (ինչ/ում):",
    content: "Իսպաներենում երբեմն մեկ նախադասության մեջ ունենք երկու դերանուն։\nՕրինակ՝ **Dámelo** (Տուր դա ինձ)։\n\nԱյստեղ՝\n* **da** — տուր\n* **me** — ինձ\n* **lo** — դա\n\nԱյսինքն՝ **da + me + lo = dámelo**",
    pronounTable: [
      // Indirect
      { pronoun: "me", armenian: "ինձ", type: "indirect", question: "ո՞ւմ / ում համար" },
      { pronoun: "te", armenian: "քեզ", type: "indirect", question: "ո՞ւմ / ում համար" },
      { pronoun: "le", armenian: "նրան / Ձեզ", type: "indirect", question: "ո՞ւմ / ում համար" },
      { pronoun: "nos", armenian: "մեզ", type: "indirect", question: "ո՞ւմ / ում համար" },
      { pronoun: "os", armenian: "ձեզ", type: "indirect", question: "ո՞ւմ / ում համար" },
      { pronoun: "les", armenian: "նրանց / Ձեզ", type: "indirect", question: "ո՞ւմ / ում համար" },
      // Direct
      { pronoun: "lo", armenian: "դա / նրան (արական)", type: "direct", question: "ի՞նչ / ո՞ւմ" },
      { pronoun: "la", armenian: "դա / նրան (իգական)", type: "direct", question: "ի՞նչ / ո՞ւմ" },
      { pronoun: "los", armenian: "դրանք / նրանց (արական կամ խառը)", type: "direct", question: "ի՞նչ / ո՞ւմ" },
      { pronoun: "las", armenian: "դրանք / նրանց (իգական)", type: "direct", question: "ի՞նչ / ո՞ւմ" },
    ],
    examples: [
      {
        spanish: "Me das el libro.",
        armenian: "Դու ինձ տալիս ես գիրքը: Այստեղ me = ինձ:",
      },
      {
        spanish: "Dame el libro.",
        armenian: "Տուր ինձ գիրքը:",
      },
      {
        spanish: "Dámelo.",
        armenian: "Տուր դա ինձ: Այստեղ lo = el libro (գիրքը):",
        breakdown: {
          verb: "da",
          indirect: "me",
          direct: "lo",
          meaning: "Տուր դա ինձ",
        },
      },
    ],
  },
  {
    id: 2,
    title: "2. Դերանունների հերթականությունը",
    description: "Դերանունների դասավորության հստակ հերթականությունը երկուսի դեպքում՝ ՈՒՄ + ԻՆՉ:",
    content: "Երբ նախադասության մեջ կա երկու դերանուն, դրանց հերթականությունը միշտ հետևյալն է՝\n\n**ՈՒՄ (Անուղղակի) + ԻՆՉ (Ուղիղ)**\n\nԱյսինքն՝\n* **me / te / se / nos / os** + **lo / la / los / las**",
    examples: [
      { spanish: "me + lo", armenian: "ինձ դա" },
      { spanish: "te + la", armenian: "քեզ դա" },
      { spanish: "nos + los", armenian: "մեզ դրանք" },
      { spanish: "se + las", armenian: "նրան / նրանց դրանք" },
    ],
  },
  {
    id: 3,
    title: "3. Ինչու է le/les դառնում se",
    description: "Շատ կարևոր կանոն իսպաներենի հնչյունաբանության մեջ՝ կանխել երկու 'L' հնչյունների բախումը։",
    content: "Երբ **le** կամ **les** անուղղակի դերանունը նախորդում է **lo / la / los / las** ուղիղ դերանուններին, այն դառնում է **se**:\n\n**Ինչո՞ւ:**\nՈրովհետև իսպաներենում տհաճ է հնչում և չեն ասում `le lo` ❌ կամ `les la` ❌:\n\nԱրտասանությունը հեշտացնելու համար փոխարինում ենք `se`-ով.",
    keyRules: [
      { rule: "le + lo → se lo", explanation: "օրինակ՝ dáselo (տուր դա նրան)" },
      { rule: "le + la → se la", explanation: "օրինակ՝ dásela (տուր դա նրան)" },
      { rule: "le + los → se los", explanation: "օրինակ՝ dáselos (տուր դրանք նրան)" },
      { rule: "le + las → se las", explanation: "օրինակ՝ dáselas (տուր դրանք նրան)" },
      { rule: "les + lo → se lo", explanation: "օրինակ՝ dáselo (տուր դա նրանց)" },
      { rule: "les + la → se la", explanation: "օրինակ՝ dásela (տուր դա նրանց)" },
      { rule: "les + los → se los", explanation: "օրինակ՝ dáselos (տուր դրանք նրանց)" },
      { rule: "les + las → se las", explanation: "օրինակ՝ dáselas (տուր դրանք նրանց)" },
    ],
  },
  {
    id: 4,
    title: "4. Օրինակ՝ “Dáselo”",
    description: "Դիտարկենք “Dáselo” բառի կազմությունը քայլ առ քայլ:",
    content: "Եթե ուզում ենք ասել. **Da el libro a Carlos.** (Տուր գիրքը Կառլոսին)։\n\nԿատարենք փոխարինումներ՝\n1. Ինչը՞: **el libro** (գիրքը) → դառնում է **lo**\n2. Ում՞: **a Carlos** (Կառլոսին) → դառնում է **le**\n3. Քանի որ ունենք `le + lo`, կանոնի համաձայն այն դառնում է **se lo**:\n\nԱրդյունքում՝\n**Da + se + lo = Dáselo.** (Տուր դա նրան)։",
    examples: [
      {
        spanish: "Dáselo.",
        armenian: "Տուր դա նրան:",
        breakdown: { verb: "da", indirect: "se (le-ից)", direct: "lo", meaning: "Տուր դա նրան (Կառլոսին)" },
      },
    ],
  },
  {
    id: 5,
    title: "5. Դրական Imperativo-ում դերանունները կպչում են վերջում",
    description: "Դրական հրամանների ժամանակ դերանունները դառնում են բայական ձևի անբաժանելի մասը, և ավելանում է գրավոր շեշտ:",
    content: "Դրական հրամանի դեպքում դերանունները միանում են բայի վերջում որպես մեկ ամբողջական բառ։\n\n**Ուշադրություն.**\nԵրբ երկու դերանունները կպչում են բային, բառն երկարում է, և նախնական շեշտը պահպանելու համար հաճախ ավելանում է գրավոր շեշտ (tilde)՝\n* **dámelo**\n* **dáselo**\n* **tráemela**\n* **cómpramelos**",
    examples: [
      { spanish: "Da + me + lo = dámelo", armenian: "Տուր դա ինձ:" },
      { spanish: "Da + se + lo = dáselo", armenian: "Տուր դա նրան:" },
      { spanish: "Trae + me + la = tráemela", armenian: "Բեր դա ինձ:" },
      { spanish: "Compra + me + los = cómpramelos", armenian: "Գնիր դրանք ինձ համար:" },
    ],
  },
  {
    id: 6,
    title: "6. Բացասական Imperativo-ում դերանունները գալիս են բայից առաջ",
    description: "Բացասական հրամանի դեպքում դերանունները գրվում են առանձին բայից առաջ և չեն կպչում նրան:",
    content: "Բացասական հրամանի դեպքում (No-ով սկսվող) դերանունները չեն միանում բային։ Դրանք դրվում են բայից առաջ՝ նույն հերթականությամբ (ՈՒՄ + ԻՆՉ)։\n\n* **No + me + lo + des** → No me lo des. (Մի տուր դա ինձ։)",
    examples: [
      { spanish: "No me lo des.", armenian: "Մի տուր դա ինձ:" },
      { spanish: "No se lo des.", armenian: "Մի տուր դա նրան:" },
      { spanish: "No me la traigas.", armenian: "Մի բեր դա ինձ:" },
      { spanish: "No se los compres.", armenian: "Մի գնիր դրանք նրա / նրանց համար:" },
    ],
  },
  {
    id: 7,
    title: "7. Դրական և բացասական համեմատություն",
    description: "Դիտենք կողք կողքի, թե ինչպես է փոխվում դերանունների դիրքը և բայի ընդհանուր տեսքը:",
    content: "Համեմատենք դրական և բացասական հրամանները նույն նախադասությունների օրինակով:",
    comparisonTable: [
      {
        positive: "Dámelo.",
        posArmenian: "Տուր դա ինձ։",
        negative: "No me lo des.",
        negArmenian: "Մի տուր դա ինձ։",
      },
      {
        positive: "Dáselo.",
        posArmenian: "Տուր դա նրան։",
        negative: "No se lo des.",
        negArmenian: "Մի տուր դա նրան։",
      },
      {
        positive: "Tráemela.",
        posArmenian: "Բեր դա ինձ։",
        negative: "No me la traigas.",
        negArmenian: "Մի բեր դա ինձ։",
      },
      {
        positive: "Cómpramelo.",
        posArmenian: "Գնիր դա ինձ համար։",
        negative: "No me lo compres.",
        negArmenian: "Մի գնիր դա ինձ համար։",
      },
    ],
  },
  {
    id: 8,
    title: "8. Օրինակներ “dar” (տալ) բայով",
    description: "Դերանունների կիրառությունը 'dar' բայի տարբեր դեմքերով՝ Tú, Usted, Ustedes:",
    content: "**dar — տալ**\n\nՏարբեր հասցեատերերի դեպքում փոխվում է նաև հրամայական բայի ձևը, բայց դերանունների կանոնը մնում է նույնը։",
    examples: [
      // Tú
      { spanish: "Tú: Dame el libro.", armenian: "Տուր ինձ գիրքը:" },
      { spanish: "Tú: Dámelo.", armenian: "Տուր դա ինձ:" },
      { spanish: "Tú: No me lo des.", armenian: "Մի տուր դա ինձ:" },
      // Usted
      { spanish: "Usted: Deme el libro.", armenian: "Տվե՛ք ինձ գիրքը:" },
      { spanish: "Usted: Démelo.", armenian: "Տվե՛ք դա ինձ:" },
      { spanish: "Usted: No me lo dé.", armenian: "Մի տվեք դա ինձ:" },
      // Ustedes
      { spanish: "Ustedes: Denme el libro.", armenian: "Տվե՛ք ինձ գիրքը:" },
      { spanish: "Ustedes: Dénmelo.", armenian: "Տվե՛ք դա ինձ:" },
      { spanish: "Ustedes: No me lo den.", armenian: "Մի տվեք դա ինձ:" },
    ],
  },
  {
    id: 9,
    title: "9. Օրինակներ “decir” (ասել) բայով",
    description: "Դերանունների կիրառությունը 'decir' անկանոն բայի հետ:",
    content: "**decir — ասել**\n\nԱսա ճշմարտությունը ինձ:\nԻսպաներեն ավելի բնական է ասել դերանուններով՝ **Dímela** (di + me + la = dímela):\n\nԻսկ Carlos-ին ասելու դեպքում (le + lo → se lo)` **Díselo** (di + se + lo = díselo):",
    examples: [
      { spanish: "Di la verdad a mí.", armenian: "Ասա ճշմարտությունը ինձ (բառացի):" },
      { spanish: "Dímela.", armenian: "Ասա դա ինձ: (di + me + la)" },
      { spanish: "No me la digas.", armenian: "Մի ասա դա ինձ:" },
      { spanish: "Di el secreto a Carlos.", armenian: "Ասա գաղտնիքը Կառլոսին (բառացի):" },
      { spanish: "Díselo.", armenian: "Ասա դա նրան: (di + se + lo)" },
      { spanish: "No se lo digas.", armenian: "Մի ասա դա նրան:" },
    ],
  },
  {
    id: 10,
    title: "10. Ինչպես հասկանալ “se lo”",
    description: "Քանի որ 'se'-ն փոխարինում է և՛ le-ին, և՛ les-ին, այն կարող է ունենալ մի քանի նշանակություն:",
    content: "**Se lo** կարող է նշանակել՝\n* նրան դա\n* նրանց դա\n* Ձեզ դա\n\nՕրինակ՝ **Se lo doy.** — Ես դա տալիս եմ նրան / նրանց / Ձեզ։\n\nԻմաստը պարզ է դառնում նախադասությունից կամ կոնտեքստից։",
    examples: [
      {
        spanish: "Dale el libro a Carlos. → Dáselo.",
        armenian: "Տուր գիրքը Կառլոսին։ → Տուր դա նրան։",
      },
      {
        spanish: "Da los libros a los niños. → Dáselos.",
        armenian: "Տուր գրքերը երեխաներին։ → Տուր դրանք նրանց։",
      },
    ],
  },
  {
    id: 11,
    title: "11. Ամենակարևոր կանոնը",
    description: "Կարճ ամփոփում, որը միշտ պետք է հիշել իսպաներեն կիրառելիս:",
    content: "Երբ կա երկու դերանուն, հերթականությունը միշտ հետևյալն է՝\n\n**ՈՒՄ + ԻՆՉ**\n\n* **me + lo**\n* **te + la**\n* **se + los**\n* **nos + las**\n\n**Տեղակայումը.**\n1. Դրական հրամանում կպչում են բային՝ **Dámelo.** (Տուր դա ինձ։)\n2. Բացասական հրամանում բայից առաջ են՝ **No me lo des.** (Մի տուր դա ինձ։)",
  },
  {
    id: 12,
    title: "12. Կարճ հիշելու ձև",
    description: "Ամենահաճախ օգտագործվող արտահայտությունները արագ անգիր անելու համար:",
    content: "Ահա այն արտահայտությունները, որոնք առավել հաճախ են հանդիպում առօրյա կյանքում։ Փորձեք հիշել դրանց կառուցվածքը.",
    keyRules: [
      { rule: "Dámelo", explanation: "da + me + lo (Տուր դա ինձ։)" },
      { rule: "Dáselo", explanation: "da + se + lo (Տուր դա նրան։)" },
      { rule: "Dímelo", explanation: "di + me + lo (Ասա դա ինձ։)" },
      { rule: "Díselo", explanation: "di + se + lo (Ասա դա նրան։)" },
      { rule: "No me lo des", explanation: "մի տուր դա ինձ։" },
      { rule: "No se lo digas", explanation: "մի ասա դա նրան։" },
    ],
  },
];
