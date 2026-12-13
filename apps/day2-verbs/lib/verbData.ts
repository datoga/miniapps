export interface Verb {
  present: string;
  past: string;
  participle: string;
  meaning: string;
}

export interface VerbGroup {
  id: string;
  label: string;
  verbs: Verb[];
}

export const verbData: VerbGroup[] = [
  {
    id: "v_vowel",
    label: "verbs with similar vowel pattern",
    verbs: [
      { present: "begin", past: "began", participle: "begun", meaning: "Empezar" },
      { present: "drink", past: "drank", participle: "drunk", meaning: "Beber" },
      { present: "draw", past: "drew", participle: "drawn", meaning: "Dibujar" },
    ],
  },
  {
    id: "v_same",
    label: "verbs with all three forms the same",
    verbs: [
      { present: "cost", past: "cost", participle: "cost", meaning: "Costar" },
      { present: "cut", past: "cut", participle: "cut", meaning: "Cortar" },
      { present: "hit", past: "hit", participle: "hit", meaning: "Golpear" },
      { present: "hurt", past: "hurt", participle: "hurt", meaning: "Doler" },
    ],
  },
  {
    id: "v_3rd",
    label: "verbs with similar 3rd form",
    verbs: [
      { present: "beat", past: "beat", participle: "beaten", meaning: "Golpear" },
      { present: "bite", past: "bit", participle: "bitten", meaning: "Morder" },
      { present: "blow", past: "blew", participle: "blown", meaning: "Soplar" },
      { present: "break", past: "broke", participle: "broken", meaning: "Romper" },
      { present: "choose", past: "chose", participle: "chosen", meaning: "Elegir" },
      { present: "drive", past: "drove", participle: "driven", meaning: "Conducir" },
      { present: "eat", past: "ate", participle: "eaten", meaning: "Comer" },
      { present: "fall", past: "fell", participle: "fallen", meaning: "Caer" },
      { present: "forget", past: "forgot", participle: "forgotten", meaning: "Olvidar" },
      { present: "forgive", past: "forgave", participle: "forgiven", meaning: "Perdonar" },
      { present: "freeze", past: "froze", participle: "frozen", meaning: "Congelar" },
      { present: "give", past: "gave", participle: "given", meaning: "Dar" },
      { present: "hide", past: "hid", participle: "hidden", meaning: "Esconder" },
      { present: "know", past: "knew", participle: "known", meaning: "Saber" },
    ],
  },
  {
    id: "v_other",
    label: "other irregular verbs",
    verbs: [
      { present: "be", past: "was/were", participle: "been", meaning: "Ser/Estar" },
      { present: "become", past: "became", participle: "become", meaning: "Convertirse" },
      { present: "come", past: "came", participle: "come", meaning: "Venir" },
      { present: "do", past: "did", participle: "done", meaning: "Hacer" },
      { present: "fly", past: "flew", participle: "flown", meaning: "Volar" },
      { present: "go", past: "went", participle: "gone", meaning: "Ir" },
      { present: "grow", past: "grew", participle: "grown", meaning: "Crecer" },
    ],
  },
  {
    id: "v_d_end",
    label: "verbs with 2nd and 3rd forms ending in d",
    verbs: [
      { present: "bleed", past: "bled", participle: "bled", meaning: "Sangrar" },
      { present: "feed", past: "fed", participle: "fed", meaning: "Alimentar" },
    ],
  },
  {
    id: "v_t_end",
    label: "verbs with 2nd and 3rd forms ending in t",
    verbs: [
      { present: "bend", past: "bent", participle: "bent", meaning: "Doblar" },
      { present: "build", past: "built", participle: "built", meaning: "Construir" },
      { present: "burn", past: "burnt", participle: "burnt", meaning: "Quemar" },
      { present: "dream", past: "dreamt", participle: "dreamt", meaning: "Soñar" },
      { present: "feel", past: "felt", participle: "felt", meaning: "Sentir" },
      { present: "keep", past: "kept", participle: "kept", meaning: "Guardar" },
    ],
  },
  {
    id: "v_same_23",
    label: "verbs with 2nd and 3rd forms the same",
    verbs: [
      { present: "bring", past: "brought", participle: "brought", meaning: "Traer" },
      { present: "buy", past: "bought", participle: "bought", meaning: "Comprar" },
      { present: "catch", past: "caught", participle: "caught", meaning: "Coger" },
      { present: "dig", past: "dug", participle: "dug", meaning: "Cavar" },
      { present: "fight", past: "fought", participle: "fought", meaning: "Luchar" },
      { present: "find", past: "found", participle: "found", meaning: "Encontrar" },
      { present: "get", past: "got", participle: "got", meaning: "Conseguir" },
      { present: "hang", past: "hung", participle: "hung", meaning: "Colgar" },
      { present: "have", past: "had", participle: "had", meaning: "Tener" },
      { present: "hear", past: "heard", participle: "heard", meaning: "Oír" },
      { present: "hold", past: "held", participle: "held", meaning: "Sujetar" },
      { present: "lay", past: "laid", participle: "laid", meaning: "Poner" },
      { present: "lead", past: "led", participle: "led", meaning: "Guiar" },
      { present: "learn", past: "learnt", participle: "learnt", meaning: "Aprender" },
    ],
  },
];

export const allVerbs = verbData.flatMap((g) => g.verbs);
